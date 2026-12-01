#!/usr/bin/env node

import { appendFile, readFile, readdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { parseArgs } from 'node:util'

type Kind = 'interaction' | 'load' | 'navigation'
type Profile = 'desktop' | 'mobile'
type Status = 'crossed' | 'miss' | 'ok' | 'regressed' | 'unchecked'

interface Result {
  devMode?: boolean
  from?: string
  id: string
  kind: Kind
  metrics: Record<string, number>
  name?: string
  path?: string
  profile: Profile
  role: string
  runs: number
  samples?: Record<string, number[]>
  to?: string
}

interface ByteBudget {
  app: number
  pages?: Record<string, number>
  public: number
}

interface PerfConfig {
  budgets: Record<ByteMetric, ByteBudget>
  publicPaths: string[]
  regression: { floor: { cls: number; kb: number; ms: number }; ratio: number }
  targets: Record<Kind, Record<Profile, Record<string, number>>>
}

interface Cell {
  baseline?: number
  metric: string
  status: Status
  target?: number
  value: number
}

const KINDS: Kind[] = ['load', 'navigation', 'interaction']
const PROFILES: Profile[] = ['desktop', 'mobile']

const TITLES: Record<Kind, string> = {
  interaction: 'Interactions',
  load: 'Page loads',
  navigation: 'Client navigations',
}

const COLUMNS: Record<Kind, string[]> = {
  interaction: ['latency', 'blocking'],
  load: ['ttfb', 'fcp', 'lcp', 'cls', 'tbt', 'hydration', 'scriptKb', 'prefetchKb'],
  navigation: ['shell', 'complete', 'shift'],
}

const LABELS: Record<string, string> = {
  blocking: 'Blocking ms',
  cls: 'CLS',
  complete: 'Complete ms',
  fcp: 'FCP ms',
  hydration: 'Hydration ms',
  latency: 'Latency ms',
  lcp: 'LCP ms',
  prefetchKb: 'Prefetch KB',
  scriptKb: 'JS KB',
  shell: 'Shell (active) ms',
  shift: 'Shift',
  tbt: 'TBT ms',
  ttfb: 'TTFB ms',
}

type ByteMetric = 'prefetchKb' | 'scriptKb'

const BYTE_METRICS: string[] = ['scriptKb', 'prefetchKb']

const MARKS: Record<Status, string> = { crossed: ' ▲', miss: ' ✗', ok: ' ✓', regressed: ' ▲', unchecked: '' }

const { values: args } = parseArgs({
  options: {
    baseline: { type: 'string' },
    bytes: { default: false, type: 'boolean' },
    confirm: { type: 'string' },
    flagged: { default: false, type: 'boolean' },
    results: { default: join('.playwright', 'perf', 'results'), type: 'string' },
    strict: { default: false, type: 'boolean' },
  },
})

const config = JSON.parse(await readFile(join('config', 'performance.json'), 'utf8')) as PerfConfig

const listFiles = async (dir: string) => {
  try {
    return await readdir(dir)
  } catch {
    return []
  }
}

const readResults = async (dir: string) => {
  const files = (await listFiles(dir)).filter(file => file.endsWith('.json'))
  const results = await Promise.all(
    files.map(async file => JSON.parse(await readFile(join(dir, file), 'utf8')) as Result)
  )
  return new Map(results.map(result => [result.id, result]))
}

const escapeRegExp = (text: string) => text.replaceAll(/[.*+?^${}()|[\]\\/]/gu, String.raw`\$&`)

const current = await readResults(args.results)
const baseline = args.baseline ? await readResults(args.baseline) : new Map<string, Result>()
const devMode = [...current.values(), ...baseline.values()].some(result => result.devMode)

const isByte = (metric: string): metric is ByteMetric => BYTE_METRICS.includes(metric)

const floorFor = (metric: string) => {
  if (metric === 'cls' || metric === 'shift') return config.regression.floor.cls
  if (isByte(metric)) return config.regression.floor.kb
  return config.regression.floor.ms
}

const targetFor = (result: Result, metric: string) => {
  if (!isByte(metric)) return config.targets[result.kind][result.profile][metric]
  const budget = config.budgets[metric]
  const page = budget.pages?.[result.path ?? '']
  if (page) return page
  if (config.publicPaths.includes(result.path ?? '')) return budget.public
  return budget.app
}

const isNumber = (value: number | undefined): value is number => value !== undefined && Number.isFinite(value)

const fastest = (result: Result, metric: string) => Math.min(...(result.samples?.[metric] ?? [Number.NaN]))

const regressed = (result: Result, value: number, base: number | undefined, metric: string) => {
  if (!isNumber(base)) return false
  if (value - base <= floorFor(metric)) return false
  if (!isByte(metric) && value <= base * (1 + config.regression.ratio)) return false
  const best = fastest(result, metric)
  return !isNumber(best) || best > base + floorFor(metric)
}

const confirmation = args.confirm ? await readResults(join(args.confirm, 'results')) : undefined
const confirmationBase = args.confirm ? await readResults(join(args.confirm, 'baseline')) : undefined

const confirmed = (result: Result, metric: string) => {
  const rerun = confirmation?.get(result.id)
  if (!rerun) return true
  const base = confirmationBase?.get(result.id)?.metrics[metric]
  return regressed(rerun, rerun.metrics[metric] ?? Number.NaN, base, metric)
}

const crossed = (result: Result, value: number, base: number | undefined, metric: string) => {
  const target = targetFor(result, metric)
  if (!isNumber(base) || !isNumber(target)) return false
  return value > target
}

const confirmedCrossing = (result: Result, metric: string) => {
  const rerun = confirmation?.get(result.id)
  if (!rerun) return true
  const base = confirmationBase?.get(result.id)?.metrics[metric]
  return crossed(rerun, rerun.metrics[metric] ?? Number.NaN, base, metric)
}

const evaluate = (result: Result, metric: string): Cell => {
  const value = result.metrics[metric] ?? Number.NaN
  const cell = { baseline: baseline.get(result.id)?.metrics[metric], metric, target: targetFor(result, metric), value }
  if (devMode || !isNumber(value)) return { ...cell, status: 'unchecked' }
  if (regressed(result, value, cell.baseline, metric) && confirmed(result, metric)) {
    return { ...cell, status: 'regressed' }
  }
  if (isByte(metric) && crossed(result, value, cell.baseline, metric) && confirmedCrossing(result, metric)) {
    return { ...cell, status: 'crossed' }
  }
  if (isNumber(cell.target) && value > cell.target) return { ...cell, status: 'miss' }
  return { ...cell, status: 'ok' }
}

const format = (metric: string, value: number | undefined) => {
  if (!isNumber(value)) return 'n/a'
  if (metric === 'cls' || metric === 'shift') return value.toFixed(3)
  return String(Math.round(value))
}

const deltaText = (cell: Cell) => {
  if (!isNumber(cell.baseline) || cell.baseline <= 0 || !isNumber(cell.value)) return ''
  const percent = Math.round(((cell.value - cell.baseline) / cell.baseline) * 100)
  if (percent === 0) return ''
  return ` (${percent > 0 ? '+' : ''}${percent}%)`
}

const caseLabel = (result: Result) => {
  if (result.kind === 'navigation') return `${result.profile} ${result.role} ${result.from} to ${result.to}`
  if (result.kind === 'interaction') return `${result.profile} ${result.role} ${result.name}`
  return `${result.profile} ${result.role} ${result.path}`
}

const targetCell = (kind: Kind, profile: Profile, metric: string) => {
  if (metric === 'scriptKb' || metric === 'prefetchKb') {
    const budget = config.budgets[metric]
    if (budget.pages) return 'per page'
    return `${budget.public} / ${budget.app}`
  }
  return format(metric, config.targets[kind][profile][metric])
}

const columnsFor = (kind: Kind) => (args.bytes ? COLUMNS[kind].filter(isByte) : COLUMNS[kind])

const evaluated = [...current.values()]
  .toSorted((left, right) => left.id.localeCompare(right.id))
  .filter(result => !args.bytes || result.kind === 'load')
  .map(result => ({ cells: columnsFor(result.kind).map(metric => evaluate(result, metric)), result }))

const collect = (status: Status) =>
  evaluated.flatMap(({ cells, result }) =>
    cells.filter(cell => cell.status === status).map(cell => `${caseLabel(result)}: ${LABELS[cell.metric]}`)
  )

const regressions = collect('regressed')
const crossings = collect('crossed')
const misses = collect('miss')
const missing = [...baseline.keys()].filter(id => !current.has(id))
const unmatched = baseline.size ? [...current.keys()].filter(id => !baseline.has(id)) : []

const renderTable = (kind: Kind) => {
  const rows = evaluated.filter(({ result }) => result.kind === kind)
  if (!rows.length) return []
  const columns = columnsFor(kind)
  if (!columns.length) return []
  return [
    `### ${TITLES[kind]}`,
    '',
    `| Case | ${columns.map(column => LABELS[column]).join(' | ')} |`,
    `| --- | ${columns.map(() => '---:').join(' | ')} |`,
    ...PROFILES.map(
      profile => `| _Target ${profile}_ | ${columns.map(column => targetCell(kind, profile, column)).join(' | ')} |`
    ),
    ...rows.map(
      ({ cells, result }) =>
        `| ${caseLabel(result)} | ${cells.map(cell => `${format(cell.metric, cell.value)}${MARKS[cell.status]}${deltaText(cell)}`).join(' | ')} |`
    ),
    '',
  ]
}

const notes = [
  ...(devMode
    ? [
        'The results come from a dev server, so the report checks no target or baseline. Run `next start` for comparable numbers.',
      ]
    : []),
  ...(args.baseline && !baseline.size
    ? ['No baseline results were found, so the report checks the targets only.']
    : []),
  ...(regressions.length ? [`Regressions against the baseline: ${regressions.join(', ')}.`] : []),
  ...(crossings.length ? [`Cases pushed over their budget: ${crossings.join(', ')}.`] : []),
  ...(misses.length ? [`Budget misses that already exist on the base or have no base: ${misses.length}.`] : []),
  ...(missing.length ? [`Cases in the baseline but not in this run: ${missing.join(', ')}.`] : []),
  ...(unmatched.length ? [`Cases without a baseline: ${unmatched.join(', ')}.`] : []),
]

const runCount = Math.max(...evaluated.map(({ result }) => result.runs), 0)

const description = args.bytes
  ? `Byte gate on ${runCount} run per case. A byte metric is deterministic, so any case fails when it grows by more than ${config.regression.floor.kb} KB against the base, or when it goes over its budget while the base is within it. A budget the base already misses fails nothing. ▲ marks a failure, a ✗ a budget miss, and a ▲ stands only when the same case flags again in a confirmation pass.`
  : `Medians of ${runCount} runs per case. ✓ meets the target and ✗ misses it. ▲ is a regression: the median grew by more than ${config.regression.ratio * 100}% and the noise floor, and even the fastest run is slower than the baseline median plus the noise floor. A ▲ stands only when the same case flags again in a confirmation pass of 10 interleaved runs. Timing never fails CI. The \`Perf bytes\` check gates the byte columns.`

const report = [
  args.bytes ? '## Performance bytes' : '## Performance',
  '',
  description,
  '',
  ...notes.flatMap(note => [`- ${note}`]),
  ...(notes.length ? [''] : []),
  ...KINDS.flatMap(renderTable),
].join('\n')

const gated = (cell: Cell) => args.bytes || !isByte(cell.metric)

if (args.flagged) {
  const ids = evaluated
    .filter(({ cells }) =>
      cells.some(cell => gated(cell) && (cell.status === 'regressed' || cell.status === 'crossed'))
    )
    .map(({ result }) => result.id)
  console.info(ids.length ? `(${ids.map(escapeRegExp).join('|')})$` : '')
  process.exit(0)
}

if (!current.size) {
  console.error(`No performance results found in ${args.results}.`)
  process.exit(1)
}

await writeFile(join(dirname(args.results), args.bytes ? 'report-bytes.md' : 'report.md'), report)
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, `${report}\n`)
console.info(report)

const noBase = args.bytes && Boolean(args.baseline) && !baseline.size
if (noBase) console.error('The base commit produced no byte results, so the gate cannot compare.')
const gateFailed = args.bytes && !devMode && (regressions.length > 0 || crossings.length > 0)
const failed = noBase || gateFailed || (args.strict && !devMode && misses.length > 0)
process.exitCode = failed ? 1 : 0
