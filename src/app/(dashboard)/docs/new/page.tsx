import { notFound } from 'next/navigation'

import { getAuthUser } from '@/actions/auth'
import { isEditorUser } from '@/actions/guards'
import { ArticleEditorView } from '@/components/features/docs/article-editor/view'
import { generateIntlMetadata } from '@/lib/metadata'

export const generateMetadata = generateIntlMetadata({
  namespace: 'Docs.editor',
  title: 'newArticle',
})

const NewArticlePage = async ({ searchParams }: PageProps<'/docs/new'>) => {
  const [{ category }, user] = await Promise.all([searchParams, getAuthUser()])
  if (!isEditorUser(user)) return notFound()
  const categoryId = Number(Array.isArray(category) ? category[0] : category)
  return (
    <ArticleEditorView defaultCategoryId={Number.isInteger(categoryId) && categoryId > 0 ? categoryId : undefined} />
  )
}

export default NewArticlePage
