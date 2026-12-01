# Changelog

## [0.9.0](https://github.com/glorecertificate/glore/compare/v0.8.1...v0.9.0) (2026-12-01)

### Features

- Keep current page until next page loads (#323) ([5dd8c86](https://github.com/glorecertificate/glore/commit/5dd8c8636b580e106703650aa452dc1572951d65)), references [#323](https://github.com/glorecertificate/glore/issues/323)

### Fixes

- Keep cached popover out of state initializer (#319) ([fbdaf8b](https://github.com/glorecertificate/glore/commit/fbdaf8beb57ea3cb915947c8b96f9fb2b1d80d40)), references [#319](https://github.com/glorecertificate/glore/issues/319)
- Show user and organization names in phone drawer (#325) ([300041d](https://github.com/glorecertificate/glore/commit/300041d12b08ae1f64d17e4f17f77c92c4f80a9b)), references [#325](https://github.com/glorecertificate/glore/issues/325)

### Performance

- Defer dialogs, toasts, and motion features until idle (#313) ([bca09b9](https://github.com/glorecertificate/glore/commit/bca09b9ad84a26181d0bb0e9d24c4ce6363366ee)), references [#313](https://github.com/glorecertificate/glore/issues/313)
- Send admin messages only to admins and editors (#314) ([55eae37](https://github.com/glorecertificate/glore/commit/55eae3787990234b97ab93f060ad94104e4761f7)), references [#314](https://github.com/glorecertificate/glore/issues/314)
- Set byte budgets per page (#322) ([1e491ba](https://github.com/glorecertificate/glore/commit/1e491baf916cd21b12e8adeec03b37cbf62defd5)), references [#322](https://github.com/glorecertificate/glore/issues/322)

### Build

- **deps-dev:** Bump the deps-dev group with 18 updates (#317) ([1b1acdd](https://github.com/glorecertificate/glore/commit/1b1acdd6fdca14a04287b05d4e83b2ddc29d5bed)), references [#317](https://github.com/glorecertificate/glore/issues/317)
- **deps:** Bump glob from 13.0.6 to 13.0.7 in the security group across 1 directory (#321) ([aefa1b5](https://github.com/glorecertificate/glore/commit/aefa1b5db8c0307650551d396b0c1cae8519f601)), references [#321](https://github.com/glorecertificate/glore/issues/321)
- **deps:** Bump the deps group across 1 directory with 20 updates (#316) ([bd5ae27](https://github.com/glorecertificate/glore/commit/bd5ae274853b3be0ba3c7f29267e069842c2766f)), references [#316](https://github.com/glorecertificate/glore/issues/316)

### CI

- Bump the actions group across 1 directory with 4 updates (#315) ([9b971a0](https://github.com/glorecertificate/glore/commit/9b971a021f5a12039bf06555d6dc948f0e875935)), references [#315](https://github.com/glorecertificate/glore/issues/315)
- Count insights submissions across month boundary (#320) ([0856060](https://github.com/glorecertificate/glore/commit/08560602cb592f00c44653c3737bd711f736746c)), references [#320](https://github.com/glorecertificate/glore/issues/320)
- Gate byte budgets and keep perf timing advisory (#312) ([5d08680](https://github.com/glorecertificate/glore/commit/5d086807390fa4b6071fad4b0dfb84e8b2e70d21)), references [#312](https://github.com/glorecertificate/glore/issues/312)
- Select perf byte cases by file (#318) ([3db4c84](https://github.com/glorecertificate/glore/commit/3db4c84f684c8f1b669ebf6a3f4a2092931e125b)), references [#318](https://github.com/glorecertificate/glore/issues/318)

### Docs

- Note perf bytes is required (#324) ([943095e](https://github.com/glorecertificate/glore/commit/943095eef0c893e14d218ec72d1c7e2ca8b6f072)), references [#324](https://github.com/glorecertificate/glore/issues/324)

## [0.8.1](https://github.com/glorecertificate/glore/compare/v0.8.0...v0.8.1) (2026-11-30)

### Fixes

- Accept empty vercel url in env schema (#310) ([fa74cbb](https://github.com/glorecertificate/glore/commit/fa74cbb3f6da56d48e1d843807f11b6ccbb0bcf7)), references [#310](https://github.com/glorecertificate/glore/issues/310)
- **security:** Confirm email change and account deletion (#308) ([0f2be1e](https://github.com/glorecertificate/glore/commit/0f2be1e605c22cfb534cb5070894be5f4c325145)), references [#308](https://github.com/glorecertificate/glore/issues/308)
- **security:** Harden csp, auth limits, and upload checks (#306) ([0570b87](https://github.com/glorecertificate/glore/commit/0570b879e3d77c3f3be8881b129b0fcc6a75ffe7)), references [#306](https://github.com/glorecertificate/glore/issues/306)
- **security:** Patch vulnerable dev tool dependencies (#303) ([a8e767c](https://github.com/glorecertificate/glore/commit/a8e767c91542dce7f3054023e87e1a20aedece57)), references [#303](https://github.com/glorecertificate/glore/issues/303)
- **security:** Validate course editor writes (#309) ([354415c](https://github.com/glorecertificate/glore/commit/354415c71b17ecb5a4cc1c3d29faa1cffa731035)), references [#309](https://github.com/glorecertificate/glore/issues/309)

### Performance

- Import fixed icons directly from icon registry (#302) ([90b92ce](https://github.com/glorecertificate/glore/commit/90b92ce6bf55868499ff87fa7a0e37bbe367c6c0)), closes [#302](https://github.com/glorecertificate/glore/issues/302)
- Keep zod out of shared client bundle (#301) ([e750c1e](https://github.com/glorecertificate/glore/commit/e750c1ee91cfbfd6cde6017ddf9d7e9b6d2719e8)), references [#301](https://github.com/glorecertificate/glore/issues/301)
- Render course icons on server (#305) ([eb029e1](https://github.com/glorecertificate/glore/commit/eb029e18328819990f818c35038617e382b5febd)), references [#305](https://github.com/glorecertificate/glore/issues/305)

### Other

- Tag sentry events with user id and qa deploys (#307) ([4bcd2c5](https://github.com/glorecertificate/glore/commit/4bcd2c5ef72c22c341ce5cd30d31f4d4f67d200d)), references [#307](https://github.com/glorecertificate/glore/issues/307)
- Track issue status without org project (#304) ([78183c1](https://github.com/glorecertificate/glore/commit/78183c1a29024c0a63e5ff1263b28e62504422d7)), references [#304](https://github.com/glorecertificate/glore/issues/304)

## [0.8.0](https://github.com/glorecertificate/glore/compare/v0.7.9...v0.8.0) (2026-11-30)

### Features

- Correct an issued certificate from its detail page (#294) ([20d68a1](https://github.com/glorecertificate/glore/commit/20d68a17a72b7fe6585c1e94a85e87c7e2ff5ece)), references [#294](https://github.com/glorecertificate/glore/issues/294)
- Correct an issued certificate with a new version (#293) ([63f5c79](https://github.com/glorecertificate/glore/commit/63f5c79de1533621d583f02571c0d3a71178efce)), references [#293](https://github.com/glorecertificate/glore/issues/293)

### Fixes

- Add meta descriptions to the public pages (#291) ([d1deff0](https://github.com/glorecertificate/glore/commit/d1deff03f70ffedfe4d3956938f8b58f03da5190)), references [#291](https://github.com/glorecertificate/glore/issues/291)
- Ignore malformed cookie values in useCookies (#298) ([42dea12](https://github.com/glorecertificate/glore/commit/42dea122da4c6ae07b9d739e3213a9b37683b0dc)), references [#298](https://github.com/glorecertificate/glore/issues/298)
- Scrub emails and constraint values from sentry events (#299) ([cbffcac](https://github.com/glorecertificate/glore/commit/cbffcaccd99846886f78d94b2d927ad556741e8b)), references [#299](https://github.com/glorecertificate/glore/issues/299)
- Seed skill level descriptions with the demo data (#286) ([88241b8](https://github.com/glorecertificate/glore/commit/88241b8ffe445f39e21b432a7a28442e761a6a94)), references [#286](https://github.com/glorecertificate/glore/issues/286)

### Performance

- Send the invite and join pages only the messages they use (#292) ([119708b](https://github.com/glorecertificate/glore/commit/119708b6dc1727786178e44e5b000c9a1da71e15)), references [#292](https://github.com/glorecertificate/glore/issues/292)

### CI

- Mark the mocked certificate approved in the pdf rate limit test (#295) ([9bb5666](https://github.com/glorecertificate/glore/commit/9bb5666eaedbca59c56804753d186a3355b698e7)), references [#295](https://github.com/glorecertificate/glore/issues/295)

### Other

- Report server and browser errors to Sentry (#296) ([5614609](https://github.com/glorecertificate/glore/commit/561460912b7c6d0e7993e7e129243e168993209e)), references [#296](https://github.com/glorecertificate/glore/issues/296)

## [0.7.9](https://github.com/glorecertificate/glore/compare/v0.7.8...v0.7.9) (2026-11-29)

### Features

- Measure usage with cloudflare web analytics (#283) ([09d680e](https://github.com/glorecertificate/glore/commit/09d680ed7a6524ad9ec889e36d0651b74decdf7d)), references [#283](https://github.com/glorecertificate/glore/issues/283)

### Fixes

- Address the pre-release review findings (#281) ([f8d51ef](https://github.com/glorecertificate/glore/commit/f8d51ef038bdf9e3546fe8ec0f3bbe85410548d4)), references [#281](https://github.com/glorecertificate/glore/issues/281)
- Drop stale-while-revalidate from the courses shell so the learn page settles on desktop (#278) ([3a62be1](https://github.com/glorecertificate/glore/commit/3a62be1c49d7fe43d68a2da0b96ec5524d764d2f)), references [#278](https://github.com/glorecertificate/glore/issues/278)
- Show a spinner for tables and lists whose row count is unknown (#279) ([8eaee48](https://github.com/glorecertificate/glore/commit/8eaee48790eb9ed565149ce52ff246675570951e)), references [#279](https://github.com/glorecertificate/glore/issues/279)

### Other

- Remove unused kit code and link orphan references from the specs (#280) ([0f5fa70](https://github.com/glorecertificate/glore/commit/0f5fa7077888e32aade3077a0e8bdeb4667d3ce4)), references [#280](https://github.com/glorecertificate/glore/issues/280)
- Remove vercel speed insights (#284) ([f4a3b42](https://github.com/glorecertificate/glore/commit/f4a3b420692c022fc467ded8904c722bb91e5823)), references [#284](https://github.com/glorecertificate/glore/issues/284)
- Track work on the project board and remove the unused labels (#282) ([5c93161](https://github.com/glorecertificate/glore/commit/5c931614f1c49535e20ccb15056843a957953f35)), references [#282](https://github.com/glorecertificate/glore/issues/282)

## [0.7.8](https://github.com/glorecertificate/glore/compare/v0.7.7...v0.7.8) (2026-11-28)

### Performance

- Read root layout settings and message overrides from the shared runtime cache (#273) ([c9beb57](https://github.com/glorecertificate/glore/commit/c9beb57df8c14617216e27638c752b8cc3a1425e)), references [#273](https://github.com/glorecertificate/glore/issues/273)

### Other

- Remove the temporary cold start timing logs (#274) ([d2aa46f](https://github.com/glorecertificate/glore/commit/d2aa46ffb784a880127e0403eb130955a4896d75)), references [#274](https://github.com/glorecertificate/glore/issues/274)

## [0.7.7](https://github.com/glorecertificate/glore/compare/v0.7.6...v0.7.7) (2026-11-28)

### Features

- Redesign the about page with a facts hero, a step timeline, and contact actions (#270) ([b279e8d](https://github.com/glorecertificate/glore/commit/b279e8d530ba945df354cd2bbd051fbc6447c3fd)), references [#270](https://github.com/glorecertificate/glore/issues/270)

### Fixes

- Keep editor ai insert commands running while their menu hides (#271) ([3d47660](https://github.com/glorecertificate/glore/commit/3d476600c85e04ccf540e027f39d9ee6ed8eb492)), references [#271](https://github.com/glorecertificate/glore/issues/271)
- Show untitled courses, capitalize preview languages, and link the preview back to the editor (#268) ([439f691](https://github.com/glorecertificate/glore/commit/439f691e4bc7bc3af3b33e5966963c4c5ed036bc)), references [#268](https://github.com/glorecertificate/glore/issues/268)

### Docs

- Remove the extra space under the readme badges (#269) ([fbef8f1](https://github.com/glorecertificate/glore/commit/fbef8f15f2df887f7bb6bda3546f602388e8d75a)), references [#269](https://github.com/glorecertificate/glore/issues/269)

## [0.7.6](https://github.com/glorecertificate/glore/compare/v0.7.5...v0.7.6) (2026-11-28)

### Features

- Show a top progress bar for page loads instead of the route spinner (#265) ([3b949c7](https://github.com/glorecertificate/glore/commit/3b949c7f6bd21a5800297a5be72d80a51324d148)), references [#265](https://github.com/glorecertificate/glore/issues/265)

### Fixes

- Reset left pages, restore touch block drag, and tighten phone stat cards (#264) ([e006bb4](https://github.com/glorecertificate/glore/commit/e006bb46f39ddd3a9fa134abd9ff6d89b9ecb967)), references [#264](https://github.com/glorecertificate/glore/issues/264)

### Other

- Log cold start timings on qa for one measurement (#266) ([a05da2b](https://github.com/glorecertificate/glore/commit/a05da2b50736200fdda635df9bbe5e74a0f2276f)), references [#266](https://github.com/glorecertificate/glore/issues/266)

## [0.7.5](https://github.com/glorecertificate/glore/compare/v0.7.4...v0.7.5) (2026-11-28)

### Features

- Align page bands with their content and polish shared controls (#258) ([e06c81e](https://github.com/glorecertificate/glore/commit/e06c81e9251e88ad6c9ef6abff06bb164f9ba0ca)), references [#258](https://github.com/glorecertificate/glore/issues/258)
- Polish attention rows, organization tab bar, tutor workload and registration stepper (#260) ([f82b0eb](https://github.com/glorecertificate/glore/commit/f82b0eb2a32f57cf723f27fc71443402665a5154)), references [#260](https://github.com/glorecertificate/glore/issues/260)
- Polish certificate detail cards, phone toolbars and public pages (#259) ([6892399](https://github.com/glorecertificate/glore/commit/6892399ae133b8dfed288d6be6476caa0215376b)), references [#259](https://github.com/glorecertificate/glore/issues/259)
- Polish phone form fields, row menus, course meta and notifications toolbar (#261) ([fb5bdf1](https://github.com/glorecertificate/glore/commit/fb5bdf1a57421e14d2e5c9806721d4b575e4a4ee)), references [#261](https://github.com/glorecertificate/glore/issues/261)
- Show social icons and an unlinked address in the email footer (#257) ([2db8ea6](https://github.com/glorecertificate/glore/commit/2db8ea6ffc7d67dc7a58ed48604a2a00584588fe)), references [#257](https://github.com/glorecertificate/glore/issues/257)

### Fixes

- Keep the current session when the password changes (#255) ([22a4d2a](https://github.com/glorecertificate/glore/commit/22a4d2aebf795b4fab65ae4f0659ab2a4bbf1c36)), references [#255](https://github.com/glorecertificate/glore/issues/255)
- Lift toasts above the save bar and open invitations in their language (#248) ([e6cd13f](https://github.com/glorecertificate/glore/commit/e6cd13fd83d865f9cef092bfedccb5d8dc536911)), references [#248](https://github.com/glorecertificate/glore/issues/248)
- Load the vercel analytics for guests and drop the homepage canonical from every page (#250) ([4efc871](https://github.com/glorecertificate/glore/commit/4efc87150754a93a7a57fe1df3174343c0f52858)), references [#250](https://github.com/glorecertificate/glore/issues/250)
- Match the insights and notification loading states to their content (#249) ([a8eabc3](https://github.com/glorecertificate/glore/commit/a8eabc39e13782cf94518252a96f7bb391db7bd6)), references [#249](https://github.com/glorecertificate/glore/issues/249)
- Name the course player progress bar and fix the course card heading level (#251) ([d5f9460](https://github.com/glorecertificate/glore/commit/d5f9460f514268f5420306fa668c2bd53041d90a)), closes [#251](https://github.com/glorecertificate/glore/issues/251)
- Resolve the mobile review findings in editors, sheets, lists and charts (#262) ([4b1a621](https://github.com/glorecertificate/glore/commit/4b1a621585fa55b4d295b462f48f5af8c22e89b3)), closes [#262](https://github.com/glorecertificate/glore/issues/262)

### Performance

- Render the lesson body on the server (#253) ([f57f25c](https://github.com/glorecertificate/glore/commit/f57f25c8cc0bed8d42a7aa8ddab2175c17837681)), references [#253](https://github.com/glorecertificate/glore/issues/253)
- Scope client messages by route group (#247) ([aea746e](https://github.com/glorecertificate/glore/commit/aea746e83c42643be1ff3830bb8d880da95b7316)), references [#247](https://github.com/glorecertificate/glore/issues/247)

### CI

- Check production every 15 minutes (#245) ([0e6bf75](https://github.com/glorecertificate/glore/commit/0e6bf75a16991f12b12ada17e7c98352ffb55da7)), references [#245](https://github.com/glorecertificate/glore/issues/245)

### Docs

- Add the restore drill to the runbook (#246) ([8ba39ae](https://github.com/glorecertificate/glore/commit/8ba39aec104c921b401bce642b4999025f48069a)), references [#246](https://github.com/glorecertificate/glore/issues/246)
- Note the dev instant check log on role-gated 404 pages (#254) ([ab26e00](https://github.com/glorecertificate/glore/commit/ab26e0066d2746c64ae33720b69f65e8307952af)), references [#254](https://github.com/glorecertificate/glore/issues/254)

## [0.7.4](https://github.com/glorecertificate/glore/compare/v0.7.3...v0.7.4) (2026-11-25)

### Fixes

- Make the five journeys work with the keyboard only (#242) ([ad0ca37](https://github.com/glorecertificate/glore/commit/ad0ca3707819eaef071c141e4fea0e8ad3f884ba)), references [#242](https://github.com/glorecertificate/glore/issues/242)

### Docs

- Add a screen reader checklist to the manual tests (#243) ([cd897f7](https://github.com/glorecertificate/glore/commit/cd897f7740c1bb14b85faf8470a3515f0196924f)), references [#243](https://github.com/glorecertificate/glore/issues/243)

## [0.7.3](https://github.com/glorecertificate/glore/compare/v0.7.2...v0.7.3) (2026-11-25)

### CI

- Record promotions in preview environment (#240) ([a528d2d](https://github.com/glorecertificate/glore/commit/a528d2d2478400ba1d196df03d152f3e1a990a32)), references [#240](https://github.com/glorecertificate/glore/issues/240)

### Docs

- Rewrite readme and add contributing and security guides (#239) ([3731ee6](https://github.com/glorecertificate/glore/commit/3731ee6e17fa130b41d16449eb7d014128cb1eee)), references [#239](https://github.com/glorecertificate/glore/issues/239)

## [0.7.2](https://github.com/glorecertificate/glore/compare/v0.7.1...v0.7.2) (2026-11-25)

### Fixes

- Red sidebar dots, danger style for blocked deletion, sign-up text (#236) ([e511e72](https://github.com/glorecertificate/glore/commit/e511e720ac7aff9a041117a6aa3fb18a15e49fe2)), references [#236](https://github.com/glorecertificate/glore/issues/236)

### CI

- Deploy main to qa and promote the preview by hand (#230) ([79454f6](https://github.com/glorecertificate/glore/commit/79454f67a8354630fb7cd38372f65e2c04d2fb14)), references [#230](https://github.com/glorecertificate/glore/issues/230)
- Fail the deploy job when vercel deploy fails (#237) ([228a0c5](https://github.com/glorecertificate/glore/commit/228a0c5441213152639e7f35b65a56b99cd53487)), references [#237](https://github.com/glorecertificate/glore/issues/237)

## [0.7.1](https://github.com/glorecertificate/glore/compare/v0.7.0...v0.7.1) (2026-11-24)

### Features

- Add a reply-to address and a file url rehost script (#218) ([2167777](https://github.com/glorecertificate/glore/commit/21677778ff0e4038a8e9eeb9a674c03cde12a817)), references [#218](https://github.com/glorecertificate/glore/issues/218)
- Name the glore linkedin page as the certificate issuer (#219) ([300e972](https://github.com/glorecertificate/glore/commit/300e972a92af452cf8b33d1c25c0954b4bb12136)), references [#219](https://github.com/glorecertificate/glore/issues/219)

### Fixes

- Delay and center the page loading spinner (#220) ([9b8ebc1](https://github.com/glorecertificate/glore/commit/9b8ebc10644824147b6197a4ceba7634b309babe)), references [#220](https://github.com/glorecertificate/glore/issues/220)
- Limit ai commands to 150 an hour per editor (#226) ([ded6c56](https://github.com/glorecertificate/glore/commit/ded6c56970bc20dd870754d09cee9eedef46e535)), references [#226](https://github.com/glorecertificate/glore/issues/226)
- Make the browsers workflow pass on mobile webkit and firefox (#231) ([7c97127](https://github.com/glorecertificate/glore/commit/7c97127504d0f02e96f10f7b000fbc194402715c)), references [#231](https://github.com/glorecertificate/glore/issues/231)
- Print the nationality as a demonym and fit long partner names (#224) ([25a62af](https://github.com/glorecertificate/glore/commit/25a62af73a7ac8c8468ec89a6fc5481df338d795)), references [#224](https://github.com/glorecertificate/glore/issues/224)
- Remove the service worker in development (#234) ([bade983](https://github.com/glorecertificate/glore/commit/bade98393ced9b322add9aaf06718f1dcc472c63)), references [#234](https://github.com/glorecertificate/glore/issues/234)
- Save the organization settings and close the save bar gap (#232) ([f3c57d6](https://github.com/glorecertificate/glore/commit/f3c57d61abdf73afb9370e6f8e08833729733196)), closes [#232](https://github.com/glorecertificate/glore/issues/232)
- Settings, admin organization, and password email review items (#222) ([c8aa761](https://github.com/glorecertificate/glore/commit/c8aa761a550ec00afd633d13eee2d6fb20648f64)), references [#222](https://github.com/glorecertificate/glore/issues/222)

### CI

- Check the keyboard focus on the main pages (#229) ([6c4e609](https://github.com/glorecertificate/glore/commit/6c4e609687cc9bbbc893b92195c6bb76d2f79a35)), references [#229](https://github.com/glorecertificate/glore/issues/229)
- Compare the certificate qr code with its verification link (#233) ([3ef96a7](https://github.com/glorecertificate/glore/commit/3ef96a7f6962257205ef8ae7cee678d3c958b224)), references [#233](https://github.com/glorecertificate/glore/issues/233)
- Delete the resent invitation user after the invitation tests (#225) ([7350b41](https://github.com/glorecertificate/glore/commit/7350b4146aa7a59c90e08c7a91bb311c4b81f67d)), references [#225](https://github.com/glorecertificate/glore/issues/225)
- Run axe on the main pages of each role in the e2e suite (#227) ([c10d509](https://github.com/glorecertificate/glore/commit/c10d5095cf60c937a83337477785a345e3d2ca51)), references [#227](https://github.com/glorecertificate/glore/issues/227)
- Run the smoke specs on mobile webkit and firefox every night (#228) ([30c0992](https://github.com/glorecertificate/glore/commit/30c09920c816a0d9b845796c9b9b32bcf3ffad2f)), references [#228](https://github.com/glorecertificate/glore/issues/228)

### Docs

- Bring every spec under its token budget (#215) ([ceff6d7](https://github.com/glorecertificate/glore/commit/ceff6d77582b2df7807a7f9541f849c5c59130d3)), references [#215](https://github.com/glorecertificate/glore/issues/215)
- Rebuild through the deploy job when the file url changes (#221) ([afc17b6](https://github.com/glorecertificate/glore/commit/afc17b6897c9a36c22f87caa51eea42312801997)), references [#221](https://github.com/glorecertificate/glore/issues/221)
- Rewrite the readmes and pr template for new contributors (#223) ([84c6350](https://github.com/glorecertificate/glore/commit/84c6350c520a77b60855d00a541c3bd8b4138718)), references [#223](https://github.com/glorecertificate/glore/issues/223)
- Update release runbook state after v0.7.0 (#217) ([8c06054](https://github.com/glorecertificate/glore/commit/8c060542384967b5fe5b136e28e8c78b056e6074)), references [#217](https://github.com/glorecertificate/glore/issues/217)

## [0.7.0](https://github.com/glorecertificate/glore/compare/15b7d6da...v0.7.0) (2026-11-21)

### Features

- Add a design-system lint ratchet (#115) ([9e39daa](https://github.com/glorecertificate/glore/commit/9e39daad9a9d37b567099f61c5017d05c1b40b06)), references [#115](https://github.com/glorecertificate/glore/issues/115)
- Add a filter bar and one toast entry point (#118) ([cd60552](https://github.com/glorecertificate/glore/commit/cd60552047a94714e29906eb973328823b067533)), references [#118](https://github.com/glorecertificate/glore/issues/118)
- Add a page header and one title pattern (#125) ([8540c2d](https://github.com/glorecertificate/glore/commit/8540c2d65512e57d98ed195db60c6f89a9fa304d)), references [#125](https://github.com/glorecertificate/glore/issues/125)
- Add a sort select to data table cards ([0e0a07c](https://github.com/glorecertificate/glore/commit/0e0a07cd2c21b7fcdf1edf360a4970304e3f4ba2))
- Add a ui kit catalog at /dev/ui (#127) ([58bb081](https://github.com/glorecertificate/glore/commit/58bb081ffc32d11028be5ec0fe6fc0b05ef2d478)), references [#127](https://github.com/glorecertificate/glore/issues/127)
- Add admin email previews ([e975943](https://github.com/glorecertificate/glore/commit/e9759430c15b060bc6618d4aa5e7a9769158a8d2))
- Add admin overview page with stats, charts, pipeline, and shortcuts ([14390b0](https://github.com/glorecertificate/glore/commit/14390b0022985bb9ecc7c997e10eaacdeb9000ad))
- Add admin settings editor with cached reader ([0547c09](https://github.com/glorecertificate/glore/commit/0547c09bb7e4d7c7db2deaa428e204d8e8d588ac))
- Add admin users, team resend, certificates, audit, and overview data ([98e4b16](https://github.com/glorecertificate/glore/commit/98e4b160bab348528105db30ae2fa07957026603))
- Add animated list and improve removable lists ([ff3146b](https://github.com/glorecertificate/glore/commit/ff3146b16eab05a2ada0cf2b40986cc2796889bd))
- Add app settings table ([a62f378](https://github.com/glorecertificate/glore/commit/a62f378b4160289b867384239d7fca9bd4d295f4))
- Add approve and reject controls to the admin organization detail ([46ffbc6](https://github.com/glorecertificate/glore/commit/46ffbc6e18dc65866b68da1a7a4df1c1a5744e37))
- Add data table selection, page intro, and dialog focus to the ui kit (#149) ([4c5fb86](https://github.com/glorecertificate/glore/commit/4c5fb86b73ad4b39b5a30d5f9bb3de7dde7763d4)), references [#149](https://github.com/glorecertificate/glore/issues/149)
- Add legal document editor ([9c6e456](https://github.com/glorecertificate/glore/commit/9c6e4565b8b0058165be303ce4987dec63285648))
- Add message overrides with a validated cached loader ([dbea0fd](https://github.com/glorecertificate/glore/commit/dbea0fda8583b5e752ea89c4a7cb2cf602442095))
- Add notifications, email, cron, onboarding, settings, and legal pages ([15652e1](https://github.com/glorecertificate/glore/commit/15652e153dbc09af8937eee10e56c1cd47b4e784))
- Add organization avatar menu with remove confirmation ([c4f92f8](https://github.com/glorecertificate/glore/commit/c4f92f87c368cdf75a6cfb49a0412c37e73c9e1b))
- Add organization invitations and consent ([2154ca9](https://github.com/glorecertificate/glore/commit/2154ca9555a8fc8bcf4195495ffd72c3ed517cbf))
- Add organization members, settings, overview, and applications ([542bb4f](https://github.com/glorecertificate/glore/commit/542bb4ff1e0458408c8222d7b596eb8ccf6dbbe2))
- Add pending request badges to admin sidebar ([6d81ac4](https://github.com/glorecertificate/glore/commit/6d81ac4b9ec90a1cd54b09791ab1c09fc2dc01eb))
- Add per-locale content translation status, AI translate, and per-locale doc publishing ([a5ac6f1](https://github.com/glorecertificate/glore/commit/a5ac6f1023b503859c73b3bb68553c9d6fbac4bc))
- Add publish switch component ([587c84a](https://github.com/glorecertificate/glore/commit/587c84a40da74b80b82a79238b385b44c5f11175))
- Add role-aware sidebar, organization switcher, and command palette ([8e98ed8](https://github.com/glorecertificate/glore/commit/8e98ed897033b432e7e20d2e4dc5f93f0361c30c))
- Add scripts to report, pull, and rename message overrides ([3e7a2a0](https://github.com/glorecertificate/glore/commit/3e7a2a0e0b82a49e2ca4981cd71ec4fa77402775))
- Add slugs to skill groups ([4fec16f](https://github.com/glorecertificate/glore/commit/4fec16f4e73d7f07a012a11e7e10d65c742c56fb))
- Add status, key hint, and description list primitives (#117) ([0fcb5b8](https://github.com/glorecertificate/glore/commit/0fcb5b8d2fd704b569554558b10692bae003265c)), references [#117](https://github.com/glorecertificate/glore/issues/117)
- Add the certificate lifecycle ([91aad41](https://github.com/glorecertificate/glore/commit/91aad41c26c3812a6bd290ca7da9a572e50dc15f))
- Add the communication skill courses ([71056d3](https://github.com/glorecertificate/glore/commit/71056d3fda347498a77b8f1e6fa70694eb8441cd))
- Add the content format and importer ([6b75e5d](https://github.com/glorecertificate/glore/commit/6b75e5d1815d9017e3098d8028d7a13d6a82197c))
- Add the creativity, learning, confidence, awareness and flexibility courses ([4efab14](https://github.com/glorecertificate/glore/commit/4efab1407ddda483f3769c93c542adefc8d89901))
- Add the docs and faq content with its importer ([8551f17](https://github.com/glorecertificate/glore/commit/8551f17f6d41e10448dcd132b2559e94cc16c92c))
- Add the personal skill courses, batch 2 ([5887732](https://github.com/glorecertificate/glore/commit/588773286fdedae12d6e4acb5bb643e3b3c48050))
- Add the platform courses and the legal texts ([7ae07d2](https://github.com/glorecertificate/glore/commit/7ae07d233687b0a7cedd5e8da10325357329ce84))
- Add the v0.7 data model ([982aab0](https://github.com/glorecertificate/glore/commit/982aab00b3617a30ce6b99573343dd0e68411b18))
- Add the v0.7 ui kit ([97887ff](https://github.com/glorecertificate/glore/commit/97887ff5e1c4964bc9912f234389bd6c7fd6c9bc))
- Add the work and social skill courses of batch 5 ([208ca5b](https://github.com/glorecertificate/glore/commit/208ca5ba6facc44b16b31f6b618243ec7c19623c))
- Add the work skill courses ([6b10c7e](https://github.com/glorecertificate/glore/commit/6b10c7eac1aa2f8261cab81d827c468f495534e6))
- Add translations page for message overrides ([27f9478](https://github.com/glorecertificate/glore/commit/27f9478636dfeaed84dcf2c9a77632c73e16b775))
- Add v0.7 config keys, skill levels, and a full name helper ([885c0c0](https://github.com/glorecertificate/glore/commit/885c0c0a0296d7bd2ad6e0900525eab391cba604))
- Add versioned legal documents ([6628a14](https://github.com/glorecertificate/glore/commit/6628a142505574766a17439f846c0b4caea15ec7))
- Adopt a minimal design system built on the logo palette ([b18ed1e](https://github.com/glorecertificate/glore/commit/b18ed1ee9c24fa73e0a7312e02d13b0942d4dfe6))
- Align the page header and content on one gutter (#124) ([302a0c4](https://github.com/glorecertificate/glore/commit/302a0c419c1388d789c5b61925f6aaea2a0199d1)), references [#124](https://github.com/glorecertificate/glore/issues/124)
- Anonymize issued certificates when an account is deleted ([eea0259](https://github.com/glorecertificate/glore/commit/eea0259147c66bbba306020cf9fbde508bb1670e))
- Bring the admin area onto the ui kit with shared action dialogs (#155) ([d2b7148](https://github.com/glorecertificate/glore/commit/d2b71485cb6a94b784d9522f27b45eb6f1b3cc77)), references [#155](https://github.com/glorecertificate/glore/issues/155)
- Build role dashboards on real data with first-run checklists ([26babcf](https://github.com/glorecertificate/glore/commit/26babcf30821715c756eec96a7af77c5dc383e94))
- Build the certificate experience ([1090c0f](https://github.com/glorecertificate/glore/commit/1090c0fe82f48bcd523963d89f15be57d1a646a0))
- Build the learning experience ([19dddb4](https://github.com/glorecertificate/glore/commit/19dddb49bbd2bfbbe60041c5e994845c6b5e3c6a))
- Certify skills by a blind choice among three descriptions (#142) ([cd13201](https://github.com/glorecertificate/glore/commit/cd13201524d36770268d1ab9fb1e03975e011263)), references [#142](https://github.com/glorecertificate/glore/issues/142)
- Cycle the login globe through the brand colors and ease between auth steps ([4fd8497](https://github.com/glorecertificate/glore/commit/4fd84976543e697a498bf043cb281e429d277be4))
- Freeze certificate pdf labels in the approval snapshot ([dcc291a](https://github.com/glorecertificate/glore/commit/dcc291a5af0cd91c2390aade966b716b1ff92e6e))
- Generate contrast-checked color tokens and type roles (#114) ([bad9f7a](https://github.com/glorecertificate/glore/commit/bad9f7a74ca6fce6fb7ab972254260d705a22ef7)), references [#114](https://github.com/glorecertificate/glore/issues/114)
- Give docs, help, about, and legal a reading layout and restyle the emails (#150) ([f4cafc7](https://github.com/glorecertificate/glore/commit/f4cafc797f096d0bdbc4932d6139549f5645ea1b)), references [#150](https://github.com/glorecertificate/glore/issues/150)
- Give the ui a display font, brand-tinted states, and a brand-led palette for data ([94035a3](https://github.com/glorecertificate/glore/commit/94035a3866883f9cd2f7b681d1c934293e729592))
- Improve course search, filtering and creation ([0904bad](https://github.com/glorecertificate/glore/commit/0904bad9d0b427a7853aa4967bbfd763e35f3f7a))
- Keep the page header on screen while a page loads or fails (#126) ([a5ef1bc](https://github.com/glorecertificate/glore/commit/a5ef1bc9a6065790136417ee44c843eff6ac209f)), references [#126](https://github.com/glorecertificate/glore/issues/126)
- Let editors write level descriptions for skill courses (#141) ([0c72dc8](https://github.com/glorecertificate/glore/commit/0c72dc82c20a1298f85b74f93eb9ab5ff7fd330c)), references [#141](https://github.com/glorecertificate/glore/issues/141)
- List rejected organizations in admin panel ([cf5eeda](https://github.com/glorecertificate/glore/commit/cf5eeda24fd52c3dfc5c856992c162ef74216c3f))
- Owner label, legal banner removal, and certificates kept after account deletion ([2d64e13](https://github.com/glorecertificate/glore/commit/2d64e138b91db4b717f0f49f9b0c7d6b9532bc9c))
- Polish every certificate screen for volunteers, tutors, and owners (#154) ([0abc047](https://github.com/glorecertificate/glore/commit/0abc047b10dc1f1d1fb67e15e0480b0d2e6eedfd)), references [#154](https://github.com/glorecertificate/glore/issues/154)
- Polish sign-in, onboarding, invitations, join links, and account settings (#152) ([8e895c2](https://github.com/glorecertificate/glore/commit/8e895c20af140b0d9cdfea97390333d1d27711a7)), references [#152](https://github.com/glorecertificate/glore/issues/152)
- Polish the app, the review and dashboard screens, and fix the pdf preview (#211) ([c39a774](https://github.com/glorecertificate/glore/commit/c39a77441d42e00d53d736dc4137a4cad67aa9ac)), closes [#211](https://github.com/glorecertificate/glore/issues/211)
- Polish the course catalog, overview, player, and editor for every role (#153) ([3391e46](https://github.com/glorecertificate/glore/commit/3391e4655288659b31da05680d2552d016507f78)), references [#153](https://github.com/glorecertificate/glore/issues/153)
- Polish the dashboards, sidebar, notifications, and offline page for every role (#151) ([b1fdbcd](https://github.com/glorecertificate/glore/commit/b1fdbcdf4787ecec79b4bce8d93898f7973bc3f2)), references [#151](https://github.com/glorecertificate/glore/issues/151)
- Polish the organization console tabs, dialogs, and application form (#156) ([9569989](https://github.com/glorecertificate/glore/commit/956998996387f2cafd1983c5a1ce1ef9a4e9e7ee)), references [#156](https://github.com/glorecertificate/glore/issues/156)
- Polish the ui kit primitives in every state (#148) ([f703aa7](https://github.com/glorecertificate/glore/commit/f703aa7823a5bacabf471afea1be3d3ee0395efc)), references [#148](https://github.com/glorecertificate/glore/issues/148)
- Prune rate limits and orphan avatars with a daily cron ([c20b6eb](https://github.com/glorecertificate/glore/commit/c20b6eb61e92894f303235ce08c9261d233386dc))
- Read contact details from app settings ([a47089f](https://github.com/glorecertificate/glore/commit/a47089fa2e2343f8a7d5f50be09e50db244647d5))
- Rebuild about and help pages with role-aware content ([52ffdb9](https://github.com/glorecertificate/glore/commit/52ffdb9f9cc8be2552438d8e50976e9a8773fb27))
- Record activity events and fan out notifications ([ece449d](https://github.com/glorecertificate/glore/commit/ece449dae2356bb88782c549e891038be2fd106b))
- Register every keyboard shortcut in one table (#128) ([576254c](https://github.com/glorecertificate/glore/commit/576254c33ed9565806fef849fcb220cba2529248)), references [#128](https://github.com/glorecertificate/glore/issues/128)
- Render the certificate pdf from the template ([a60e656](https://github.com/glorecertificate/glore/commit/a60e65613c8384c5708bce4526de1a7160234a51))
- Require acceptance of the terms ([ae479ec](https://github.com/glorecertificate/glore/commit/ae479ec16b11c8afd7bde57363ad63a0ba979d4c))
- Restore the dashboard welcome card with the globe (#165) ([a77f280](https://github.com/glorecertificate/glore/commit/a77f2804623ec2d10b22b1aab9694cc653ea7673)), references [#165](https://github.com/glorecertificate/glore/issues/165)
- Restore the login globe and remove the arrows motif from auth (#160) ([6dbdc5c](https://github.com/glorecertificate/glore/commit/6dbdc5c9d36b7316214316b1c8ab3414796e51d0)), references [#160](https://github.com/glorecertificate/glore/issues/160)
- Restyle the ui kit and shell for the brand-forward design (#167) ([5ae7d7f](https://github.com/glorecertificate/glore/commit/5ae7d7f26fbebf9b5baa9aa372e8ae75743e3d09)), references [#167](https://github.com/glorecertificate/glore/issues/167)
- Roll out the brand design to every screen with instant navigation (#178) ([0d2ff25](https://github.com/glorecertificate/glore/commit/0d2ff25ac72f5822ae6636595492fca099a6b62e)), references [#178](https://github.com/glorecertificate/glore/issues/178)
- Scaffold the demo seed with a staging guard ([5df7e3e](https://github.com/glorecertificate/glore/commit/5df7e3e513d43fdaaef8976423684ffdd12e4ab7))
- Seed the full demo dataset for manual testing ([e30af56](https://github.com/glorecertificate/glore/commit/e30af5636e04b9534c468d0c34faa6d3b3cb3610))
- Share one control size scale and one focus ring (#116) ([26c9da2](https://github.com/glorecertificate/glore/commit/26c9da2bdb7864d5d4d13683ff4f0f2f72ea83dd)), references [#116](https://github.com/glorecertificate/glore/issues/116)
- Ship the first owner review round (#208) ([a93bf61](https://github.com/glorecertificate/glore/commit/a93bf614d7cb58f11a58c714a15000273e12ebc6)), references [#208](https://github.com/glorecertificate/glore/issues/208)
- Ship the ui review picks, touch support and route preloading (#206) ([238548c](https://github.com/glorecertificate/glore/commit/238548c6d1f47a6c21d56be09e05da18ac639093)), references [#206](https://github.com/glorecertificate/glore/issues/206)
- Show the locale flags in the legal language switch ([368a276](https://github.com/glorecertificate/glore/commit/368a276f1f371b7e8e67d7dd627531ffcd1ecaef))
- Show volunteer dashboard as journey rail with stage panel (#135) ([644ca10](https://github.com/glorecertificate/glore/commit/644ca105bb35db33f38faac847fa8f98e64e87d2)), references [#135](https://github.com/glorecertificate/glore/issues/135)
- Start reviews on open, preview the certificate without the pdf viewer, fix the phone header (#212) ([43247d8](https://github.com/glorecertificate/glore/commit/43247d895e0378c609171c9462dcd69f08a47016)), closes [#212](https://github.com/glorecertificate/glore/issues/212)
- Store invitation tokens as a hash and a sealed copy ([efe6d98](https://github.com/glorecertificate/glore/commit/efe6d98903b9efe5d157e29d82d1db27225d9f14))
- Sync organization avatar across session on admin update ([7e43c84](https://github.com/glorecertificate/glore/commit/7e43c84d4deae233275609ef0b49f9121ddd1558))
- Tell tutors that leaving unassigns their open reviews ([67efc51](https://github.com/glorecertificate/glore/commit/67efc51cd1b81949664d8b53fd86a0d4c94420a0))
- Use stock better auth impersonation with sessions.impersonated_by ([988a078](https://github.com/glorecertificate/glore/commit/988a0788791c7d5ccc050f230bfdb4df5c85c93b))

### Fixes

- Align certificate pdf text baselines and level spacing with the template ([deb1e19](https://github.com/glorecertificate/glore/commit/deb1e19c0736a44cd8e7a6a64e33058f8903d71a))
- Allow one default certificate per holder and index activity and proof lookups ([df13d17](https://github.com/glorecertificate/glore/commit/df13d174041a650d90c73e3235bbc578210fdd25))
- Allow the review pdf preview and lesson media under the csp ([326b1af](https://github.com/glorecertificate/glore/commit/326b1af04b14893d97f8dad67552689ea2e9b9b6))
- Apply the qa1 verification fixes ([f3f3852](https://github.com/glorecertificate/glore/commit/f3f385209b8f395c40018f39c6f341ee82da4711))
- Auth titles, heading order, control names, and admin org title ([a07bb8d](https://github.com/glorecertificate/glore/commit/a07bb8de06ecab7705ff8f5f739b9476936193ca))
- Await connection() before the impersonation session read (#112) ([2d0f08c](https://github.com/glorecertificate/glore/commit/2d0f08c5dd18f0f8a6b896b4b3be9726294e7329)), references [#112](https://github.com/glorecertificate/glore/issues/112)
- Cap skill course progress at the certificate requirement ([932c324](https://github.com/glorecertificate/glore/commit/932c32435cea165adde40e2c2898011df7dd3491))
- Center step list labels under their indicators ([053851c](https://github.com/glorecertificate/glore/commit/053851cdbc3a63e37214c0d4d390972c0edff1bb))
- Certificate date, accessibility, and mobile layout fixes ([cff7e10](https://github.com/glorecertificate/glore/commit/cff7e1062a6faffd272809c530867772f06d6db7))
- Clear a stale date error once a date is picked ([d9bb6e8](https://github.com/glorecertificate/glore/commit/d9bb6e89d51e1194a043b687698be7cb4720eac8))
- Clear the reason when the reason dialog closes ([7662943](https://github.com/glorecertificate/glore/commit/7662943adae245624c15895936d1a5a56cd22ec8))
- Close contrast and accessibility gaps found in the design review ([ead7934](https://github.com/glorecertificate/glore/commit/ead7934fcd58f2ada02bd483a407a645b3f78d94))
- Close the better auth admin endpoints and cap request bodies ([338347f](https://github.com/glorecertificate/glore/commit/338347fbf09808d553c3c6e9bbcfa80f7b61f5a5))
- Compact the sticky review action bar on mobile ([5b90908](https://github.com/glorecertificate/glore/commit/5b909084e4d7b899f7ade9cf218783427a7f0a8d))
- Contain audit badges and show full details on phones, soften the organizations badge ([270fae6](https://github.com/glorecertificate/glore/commit/270fae6d8f457af536f52923a4440d6b98d3fc39))
- Correct completion, waiting, profile not found, and italian date copy ([d2f99a2](https://github.com/glorecertificate/glore/commit/d2f99a212dd8a602c4756cc0f4054170e77b98d0))
- Defer rate limit clock reads to request time so public verify pages stop blocking prerender ([a4f2dcc](https://github.com/glorecertificate/glore/commit/a4f2dcc3b2a0376cf96b6c57eb4ec4a3601f01ac))
- Delete the pdf from r2 when a certificate is revoked ([76121b3](https://github.com/glorecertificate/glore/commit/76121b34bc7c65b7d884d98b11a6ec3b009d531d))
- Disable impersonation-locked controls in the ui ([df7dfee](https://github.com/glorecertificate/glore/commit/df7dfee217e47eb8e01a4185d2105ea202eb96f1))
- Docs, verify, course editor, and mobile fixes ([487bf9e](https://github.com/glorecertificate/glore/commit/487bf9e1ec2c6b3119137906e582c7726a2997e9))
- Draw checkboxes as squares and keep svg fills unique (#129) ([1180102](https://github.com/glorecertificate/glore/commit/118010228d403d4fb7a8145811450748b77954be)), references [#129](https://github.com/glorecertificate/glore/issues/129)
- Drop stale poll results and keep notification times live ([2144e9d](https://github.com/glorecertificate/glore/commit/2144e9da29c66badaec629d6dda8438bf8624f60))
- Enforce data integrity with unique indexes, transactions, and idempotent writes ([f284224](https://github.com/glorecertificate/glore/commit/f2842244da9e9b48703f5e3b9e620e9764cb6894))
- Expire certificate caches when an approval cannot be reverted ([a82318b](https://github.com/glorecertificate/glore/commit/a82318b964ff83f4c6c614c78bcf4750b5f6c654))
- Expire the admin queue and overview caches immediately ([fdd35bf](https://github.com/glorecertificate/glore/commit/fdd35bf08177f84dfaf3014e0fbbc92775a6dde2))
- Expire the user cache at once after profile, account, privacy, and notification saves ([36d5de5](https://github.com/glorecertificate/glore/commit/36d5de5713cc4abfea9e8fd71700b02cdf64e2e6))
- Fall back from a stalled ai model and keep text part ids in the command stream ([c6680b0](https://github.com/glorecertificate/glore/commit/c6680b017f4e1463389920b269bfad8994e472bc))
- Fall back to the first organization when the org cookie is stale ([94ab516](https://github.com/glorecertificate/glore/commit/94ab516f84bb000dedd87e0557e7a0838d884335))
- Fit the course editor language tabs and breadcrumb at 390 px ([846c8a0](https://github.com/glorecertificate/glore/commit/846c8a018ef2c9a8cc9c77f7fc44e83481a13ed5))
- Fix ToolbarToggleGroup recursion and add AvatarStack key fallback ([4a30536](https://github.com/glorecertificate/glore/commit/4a30536ae0e5989be4af3935244c3e598ccc5761))
- Flush pending lesson content when switching lessons in the course editor ([9c9bae0](https://github.com/glorecertificate/glore/commit/9c9bae09007aed36c983a92ab9b8bca241f151a5))
- Follow the server locale in the client i18n provider ([b6da2fb](https://github.com/glorecertificate/glore/commit/b6da2fb8db4a22f0620417c5d80661d73a92fdcf))
- Format dates in one app time zone ([306bdf3](https://github.com/glorecertificate/glore/commit/306bdf3c8b5a31917fb4a331f8ce1e0d05f2d51b))
- Format the review period with the shared period message ([e74559e](https://github.com/glorecertificate/glore/commit/e74559ed93f6043a23ea1d0103dc89825ba8e02a))
- Forward form control props to the country picker so its label and disabled state apply ([3443692](https://github.com/glorecertificate/glore/commit/3443692c8d6f163a877c69a0fd73644b0747697b))
- Gate email previews outside the admin layout ([853d08b](https://github.com/glorecertificate/glore/commit/853d08b3bf18a7c28e76c6cf8ad5640113e174f8))
- Generate types before the vercel build ([4ac6d80](https://github.com/glorecertificate/glore/commit/4ac6d80f987866e54dde0426f1248a545cffde74))
- Give every page one h1 and name unlabeled controls ([0fd3bd8](https://github.com/glorecertificate/glore/commit/0fd3bd81204b1ab754c45c91f5d24090bc200414))
- Give framework course rows room on narrow screens ([d3e561a](https://github.com/glorecertificate/glore/commit/d3e561ac931a316688f9e9120d48af835227198b))
- Give role-gated 404 pages a not found tab title ([4938a52](https://github.com/glorecertificate/glore/commit/4938a5278e655fcc3f5978993f7d7220c97b1fca))
- Give the course list type tabs their own row on phones ([0cecb5c](https://github.com/glorecertificate/glore/commit/0cecb5c0c1aabe97e67434fc67a8222df6ed77fa))
- Guard organization application decisions against simultaneous reviews ([0e8e0c6](https://github.com/glorecertificate/glore/commit/0e8e0c6f176b3997ded177444e39b8ccc123d119))
- Harden the password rule, the login redirect, and query errors (#189) ([8310807](https://github.com/glorecertificate/glore/commit/831080777c20a92ea02ffab7d047ee6fdd66c923)), references [#189](https://github.com/glorecertificate/glore/issues/189)
- Hide draft and off-track courses from the command palette ([c37124e](https://github.com/glorecertificate/glore/commit/c37124ea4858b4bc03ecee546a60be5188321f1d))
- Hide location, dates, and duration on revoked certificate pages ([99f548c](https://github.com/glorecertificate/glore/commit/99f548c58e6ba849ab5523377f005d069750c672))
- Hide organization notifications for users without memberships ([1f084ec](https://github.com/glorecertificate/glore/commit/1f084ec3fc2c5c9a50b4c41022f2e69591f2993b))
- Hide resend for team invitations that were already accepted ([5c96eb7](https://github.com/glorecertificate/glore/commit/5c96eb7ab919dc22e942e78d42c8807428677e2c))
- Hydrate the dashboard on narrow screens ([62828f2](https://github.com/glorecertificate/glore/commit/62828f2074b1b099da57aa8e4ae68b5dfb726cf1))
- Import team invitations from its own schema file so the proxy skips the schema barrel ([e109ed5](https://github.com/glorecertificate/glore/commit/e109ed5e30e42fa7297406c96d9a40a70a617479))
- Keep camel case input in camelize so learner course tabs resolve ([0826f38](https://github.com/glorecertificate/glore/commit/0826f3884bd8ac6203f2de2b71246ae69f8a685c))
- Keep certificate tasks above the representative line ([a8b857a](https://github.com/glorecertificate/glore/commit/a8b857a165200bf6b53d632ac94dcb4c9b246d4a))
- Keep dialogs usable when an action fails ([1b43c0e](https://github.com/glorecertificate/glore/commit/1b43c0e30b93703c65d68bd6acf58e2c745ebde5))
- Keep form save buttons in sync with form state under the react compiler ([7ad39df](https://github.com/glorecertificate/glore/commit/7ad39df3534ab4722b0cad0313088d91df90a27a))
- Keep learners out of the certificates area ([bb65f30](https://github.com/glorecertificate/glore/commit/bb65f308c4f7f5490461f15e6c5454590da235d8))
- Keep linkedin copy fields inside the card on mobile ([bfff9c3](https://github.com/glorecertificate/glore/commit/bfff9c310c89b7761572a860c6e8da6a84e15679))
- Keep linkedin copy fields inside the share card on small screens ([11c7634](https://github.com/glorecertificate/glore/commit/11c763438ee5ef1a9631b9f3b398e0e46a4a709f))
- Keep r2 logos and signatures that issued certificates still show ([6f6f561](https://github.com/glorecertificate/glore/commit/6f6f5619cf441b184578d24ecc193fd45739e49a))
- Keep renders pure and recover from stale sessions ([93ff4bb](https://github.com/glorecertificate/glore/commit/93ff4bbfa7310d6e4e99673166eb767548d04bc7))
- Keep the chart screen-reader table from widening the page on mobile ([a3f9d16](https://github.com/glorecertificate/glore/commit/a3f9d1633677b34862e66156f6cf99c111be2e7b))
- Keep the checked switch thumb inside the track ([7e5cff2](https://github.com/glorecertificate/glore/commit/7e5cff20c2c3f1fbe99b724ddd728d81ef000a46))
- Keep the clear filters button on the admin users filter row ([74b138e](https://github.com/glorecertificate/glore/commit/74b138e1f659778ddd82e650aa9f5905665698ed))
- Keep the globe loop alive on early frames and make exiting auth steps inert ([e1e26ed](https://github.com/glorecertificate/glore/commit/e1e26ed657e6861096035781097575574cf48e04))
- Keep the notification bell badge clear of the sidebar label ([a4e9fe0](https://github.com/glorecertificate/glore/commit/a4e9fe09ff72db4c83f47dcde7a6ed646071719b))
- Keep the skill group select controlled in the course dialog ([9b29c25](https://github.com/glorecertificate/glore/commit/9b29c25d92782c076767e5538b205b1d845d1005))
- Label every lesson type and unify assessment wording ([f01f1e8](https://github.com/glorecertificate/glore/commit/f01f1e88c24011488f3991192be00257a4364250))
- Label uncoded certificates by party and status in the palette ([1a90fdb](https://github.com/glorecertificate/glore/commit/1a90fdb3086c48da118fa0795b57707cffad4731))
- Legal pages layout on mobile ([6769892](https://github.com/glorecertificate/glore/commit/6769892088dec45cb60c7eb8d4d2f0fee93219d7))
- Let a local production build deliver mail to mailpit (#186) ([14134a0](https://github.com/glorecertificate/glore/commit/14134a0aa179af3a2976ccef362ecf142369f49e)), references [#186](https://github.com/glorecertificate/glore/issues/186)
- Let next.config.ts load without env so fresh installs pass ([d62bd8d](https://github.com/glorecertificate/glore/commit/d62bd8dd8413a4ad71d4375de3cb62d220a4636a))
- Link the editor admin section to the email previews ([848ad7a](https://github.com/glorecertificate/glore/commit/848ad7a857d9046ec822f9156c0861a02e211d8b))
- List nested public directories in typegen ([fd5c7fc](https://github.com/glorecertificate/glore/commit/fd5c7fce56c6a38b935da2008fd4b6eed0075d09))
- Load local env variables in every Next.js phase ([38ca283](https://github.com/glorecertificate/glore/commit/38ca283d8373b3dffb111b206169cd241dc4bfc2))
- Localize the legal entity country in email footers ([3aedb4b](https://github.com/glorecertificate/glore/commit/3aedb4b7643c9814999902122f7381bbd3c518f9))
- Make primary the brand color so actions and checked states stand out ([98494e8](https://github.com/glorecertificate/glore/commit/98494e8b4bf67f4e372f077269e6e46d60f83f93))
- Match each loading state to its content or show a spinner (#123) ([9b609ee](https://github.com/glorecertificate/glore/commit/9b609ee5f24c71f2e9624b0ea017bd5b6a5ed566)), references [#123](https://github.com/glorecertificate/glore/issues/123)
- Match the search placeholder to what the role can search ([7820e09](https://github.com/glorecertificate/glore/commit/7820e097ed9d6e073265f1e141d54c9399818bc0))
- Name calendar months in the app language ([c803292](https://github.com/glorecertificate/glore/commit/c8032924b6c896224c28b8568baabbc2e52aa361))
- Name languages in audit log events ([a2452fe](https://github.com/glorecertificate/glore/commit/a2452fe5e4ba62fb6708604ce8d34840023d065c))
- Name the inviter in the team invitation email ([1befd5f](https://github.com/glorecertificate/glore/commit/1befd5f8323c25c3c1421d3794621643f42ab1bc))
- Name the lesson in course editor quiz validation errors ([87cbb2c](https://github.com/glorecertificate/glore/commit/87cbb2cb424554c26c6d1623ed26c70eebb31af4))
- Offer signed-in users a way home from a missing profile ([4512071](https://github.com/glorecertificate/glore/commit/451207173308bc8d4a785607b0d8d5c750ee3675))
- Open the interface in the language stored on the account at sign-in ([57fc9c1](https://github.com/glorecertificate/glore/commit/57fc9c1a4898b163d340ef49ba6956b6ff6f8d06))
- Order the admin audit log by event time so imported or back-dated events sort correctly ([8aa2955](https://github.com/glorecertificate/glore/commit/8aa2955173b132ebeedf93afdafaffa6adbb8243))
- Pass the email category as a prop instead of react context ([2a261c9](https://github.com/glorecertificate/glore/commit/2a261c9f672ea1af487c9b76cbcbd105548b528b))
- Persist lesson updates without id overflow ([f67d562](https://github.com/glorecertificate/glore/commit/f67d562516fd3ec6c5c9c95be1e20412866582b1))
- Place toasts below the sticky page header ([0cd6999](https://github.com/glorecertificate/glore/commit/0cd699924c5915c0fd9303392d74ca7309ce2793))
- Pluralize counts and clarify the ratings stat copy ([6e579cf](https://github.com/glorecertificate/glore/commit/6e579cf279c704171949aed14eedee6139a14c32))
- Raise focus ring and badge contrast and fix stepper semantics ([27ef9ba](https://github.com/glorecertificate/glore/commit/27ef9ba04a15eeeb0992b2ee4b8dede27065159a))
- Raise text contrast and tighten copy ([e037eb1](https://github.com/glorecertificate/glore/commit/e037eb1c334be6184e20e518f009f2b467b2959e))
- Read certificate queues uncached after reviewer changes ([dedd180](https://github.com/glorecertificate/glore/commit/dedd1800776df32e7ac2199bc4eb41277866238e))
- Read react hook form errors outside the react compiler cache ([0fec140](https://github.com/glorecertificate/glore/commit/0fec140cd6e96daa9f625855dbe5de4b211f5341))
- Read the scroll position through an external store so hydration matches ([c083b19](https://github.com/glorecertificate/glore/commit/c083b1931aa045591e313de76303910ea924828e))
- Read the session without the cookie cache in actions ([76b2079](https://github.com/glorecertificate/glore/commit/76b2079a5e24de4af9e3ee410023f372679b7d0d))
- Redirect the unsubscribe link to the app host ([a9fe4c7](https://github.com/glorecertificate/glore/commit/a9fe4c743a3cf912d4995e8be47e5a25b8ffce8a))
- Release tutor reviews and expire caches when an account is deleted ([9b05a6e](https://github.com/glorecertificate/glore/commit/9b05a6e8e13f506a815246daf1df0f96cb895b5c))
- Reload organization certificates after a reassign or revoke ([42f3dfa](https://github.com/glorecertificate/glore/commit/42f3dfaab94c6442d6e13dfc50bd5c6bc06bcd92))
- Render markdown as a client component ([3f956f9](https://github.com/glorecertificate/glore/commit/3f956f9c1868b7264df9f867ad96a086cce65ff9))
- Replace password reset emails with invitation links ([9937304](https://github.com/glorecertificate/glore/commit/9937304e4c389a79f64654e7887f5038cff1cad0))
- Report a failed course update when saving in the editor ([3cd3e2d](https://github.com/glorecertificate/glore/commit/3cd3e2d14531d31e3d8dc1131cf9d06785a544fe))
- Require the organization name before deleting it ([1495c43](https://github.com/glorecertificate/glore/commit/1495c437ea3faf2288890b1dcbcdf05ebc047d21))
- Reserve bottom space while the impersonation banner is shown ([4f7a12d](https://github.com/glorecertificate/glore/commit/4f7a12d0bdccb1b426f427c1a78313c94815cd85))
- Restore instant navigation across app routes ([f6d8e99](https://github.com/glorecertificate/glore/commit/f6d8e99ad8e05d68d951bf1624932084687f498b))
- Restore the editor AI menu on the free Gemini tier with a model fallback chain ([3a32239](https://github.com/glorecertificate/glore/commit/3a32239cd45f5f9b2863a7b038f411bd5ba135ba))
- Restore the erasmus+ emblem soft mask in the certificate pdf ([86bcfa0](https://github.com/glorecertificate/glore/commit/86bcfa099d4d3bc2f88454d52a72343fd1256632))
- Restore white text on primary buttons and pause the globe palette while dragging ([bd46c65](https://github.com/glorecertificate/glore/commit/bd46c6535311ef85304169c50fae7a147848a97e))
- Resume a certificate draft on its first incomplete step ([8c5e334](https://github.com/glorecertificate/glore/commit/8c5e3347b9b11abd845285bec87ee1db1ebb740f))
- Return a tutor to the certificate list after releasing a review ([e91cd8b](https://github.com/glorecertificate/glore/commit/e91cd8b1ea7774a26b4c9e84942e0c57fae910c3))
- Return to the page a signed-out visitor asked for after sign-in ([4a435e6](https://github.com/glorecertificate/glore/commit/4a435e643499d15b455c713335474500e42a34a3))
- Return username conflicts as error codes so production shows them ([66a9e18](https://github.com/glorecertificate/glore/commit/66a9e18cf984ec7289d5ee207e7467d83e5c9c7d))
- Reuse the account erase path when an admin deletes a team member ([237de6e](https://github.com/glorecertificate/glore/commit/237de6e88a82662b7717c377000b5ce7ea6cdd7b))
- Revalidate org member caches on profile changes ([3871160](https://github.com/glorecertificate/glore/commit/3871160dcfc4e45b67fcd5e5e5e45a1a9899018d))
- Right-align the certificate level line so long level words stay inside the column ([708e6fd](https://github.com/glorecertificate/glore/commit/708e6fd418613d1829e8c24ceaebefa903f08c99))
- **security:** Accept only http and https website addresses ([a7b4c6f](https://github.com/glorecertificate/glore/commit/a7b4c6fd160ecb4229a40bee6b34d194ff51e3a8))
- **security:** Apply auth rate limit rules and close http sign-in ([b84f1c1](https://github.com/glorecertificate/glore/commit/b84f1c15f60e42d55f16b84c75db967997ac1c27))
- **security:** Classify database errors by sqlstate and hide the statement ([0b14bec](https://github.com/glorecertificate/glore/commit/0b14bec31cde244839a073654f278bbc9ed2605e))
- **security:** Email the owner after a password reset through the link ([972236d](https://github.com/glorecertificate/glore/commit/972236ddbbe9dd579243026b9a9de21be29bb27c))
- **security:** Equalize work for unknown users on login and password reset ([f38a05e](https://github.com/glorecertificate/glore/commit/f38a05ed88c60c395bc31727cf2c74521a4b65af))
- **security:** Escape json-ld so a holder name cannot close the script tag ([f6f3209](https://github.com/glorecertificate/glore/commit/f6f3209f4eeecbc79a94f9bee675594e777fd02d))
- **security:** Gate admin organization actions on the live admin session ([9443f3d](https://github.com/glorecertificate/glore/commit/9443f3d1263de626f14f643e1bb7dccd4e1b989a))
- **security:** Harden authorization, rate limiting, and input validation ([2304c60](https://github.com/glorecertificate/glore/commit/2304c608b633791721cac678a11305b682ad81a9))
- **security:** Key invitation rate limits on the token hash ([697d599](https://github.com/glorecertificate/glore/commit/697d59968eea1b12d21a6cd494dd61244d62cbdf))
- **security:** Lock more account and ownership actions while impersonating ([944e8d6](https://github.com/glorecertificate/glore/commit/944e8d624af3e2601b7a2a0ff1ecc0945530cb42))
- **security:** Lock more actions while impersonating and validate org website urls ([0665057](https://github.com/glorecertificate/glore/commit/06650576c1a4cd2e5cee37f51ee8433411c6146b))
- **security:** Map password errors to app codes and drop library text ([284ca07](https://github.com/glorecertificate/glore/commit/284ca07bd964c20de2056b4dd6a4cc305d67e3a1))
- **security:** Move user and holder level reads out of server action modules (#157) ([a465163](https://github.com/glorecertificate/glore/commit/a46516303d642e83bd86583d8dfa2bd4b1deafc9)), references [#157](https://github.com/glorecertificate/glore/issues/157)
- **security:** Rate limit member invites, email changes, and password changes per user ([46a1910](https://github.com/glorecertificate/glore/commit/46a1910d2651cc94dd97db4d2a82b0a93bcb347a))
- **security:** Rate limit public og images, profile lookups, and the pdf route ([10a980e](https://github.com/glorecertificate/glore/commit/10a980e6c183f4344f2c82cd94e3ade0eae5f99a))
- **security:** Refresh the cached user when the library updates it ([ae05571](https://github.com/glorecertificate/glore/commit/ae05571d1ed91a2d534a445a67bc6569722008f2))
- **security:** Revoke sessions on password reset and change ([6105939](https://github.com/glorecertificate/glore/commit/6105939413037962a017c051cbb02138d900770a))
- Send typed ai menu instructions and clear the input after submit ([dffa09c](https://github.com/glorecertificate/glore/commit/dffa09c95cad17068f207a57f7f3a70719b7f89e))
- Set the login title through appTitle so the app name suffix stays ([7621fa1](https://github.com/glorecertificate/glore/commit/7621fa151c7bef5b990f69dec47f7ac80ec02079))
- Set the onboarding password inside the onboarding transaction ([940358d](https://github.com/glorecertificate/glore/commit/940358daa1a971c2b805e4da4351bed0079ddf65))
- Shorten the logout loading message ([6b02fbe](https://github.com/glorecertificate/glore/commit/6b02fbee5a71588a1f7c7297cb9be080e1cf2b12))
- Show country names for mixed-case codes in admin and organization views ([5a5d313](https://github.com/glorecertificate/glore/commit/5a5d313a44efff4f9e6928f0960ef02f17c03130))
- Show country names for upper-case country codes ([54d0294](https://github.com/glorecertificate/glore/commit/54d029450cdba1878ca64db37032aa4f3b999d2e))
- Show IPv6 addresses in compact form in the active sessions list ([0162790](https://github.com/glorecertificate/glore/commit/0162790458ae4b424d43d5b09db0032c878c83c2))
- Show not found to editors on the organization page ([4982491](https://github.com/glorecertificate/glore/commit/4982491ae6bd468e00a8358f3ade80ebbd0d5c1a))
- Show organization notification settings only to organization managers ([1560b69](https://github.com/glorecertificate/glore/commit/1560b69ec15a2ea6236ae3de4f6210119d786fa5))
- Show the former holder badge on the certificate detail ([36774a5](https://github.com/glorecertificate/glore/commit/36774a5b94cf03768365fc88adc37877338ce9db))
- Show the public certificate period and skills with shared copy ([59e28de](https://github.com/glorecertificate/glore/commit/59e28def079f13847d81982305bd46496cb161b2))
- Show the username right after the welcome mail intro ([4790e24](https://github.com/glorecertificate/glore/commit/4790e24c70120641164284584e9a46f6fd360267))
- Silence course title hydration warnings and key ai menu groups by first item ([47ea152](https://github.com/glorecertificate/glore/commit/47ea1528ab1c569dc0251ae3a77c93ff33b28651))
- Size level picker labels to the container so they never overlap ([8712fcc](https://github.com/glorecertificate/glore/commit/8712fcc5a8c3407336c713b9518d4e0d2f7318a5))
- Stop dev server memory growth and upgrade next to 16.4 ([7d0a808](https://github.com/glorecertificate/glore/commit/7d0a808b3ddd89857fb434ef0af9f4e695c8d5b6))
- Stop docs article and admin tables overflowing ([ffe4189](https://github.com/glorecertificate/glore/commit/ffe4189d12d3bac352b0747f2cdc849c39fdfe28))
- Stop multi-step forms from submitting on their last next button ([10ce47b](https://github.com/glorecertificate/glore/commit/10ce47b4add656f11436d72331b8a6c28eda302c))
- Stop relative notification times from breaking hydration ([6116a35](https://github.com/glorecertificate/glore/commit/6116a35bab09acd60f59273110dc0fd3e8417161))
- Stop session reads in actions from rewriting the session cookie (#137) ([0b1fccb](https://github.com/glorecertificate/glore/commit/0b1fccb394c382dd6332088ed60b0cef8149cf3c)), references [#137](https://github.com/glorecertificate/glore/issues/137)
- Stop the certificate stepper from splitting words at 390 px ([b94060c](https://github.com/glorecertificate/glore/commit/b94060c74d6fe824abc44af1d2abce0f431dbce5))
- Stop the course preview quiz hint from promising a gate it does not apply ([7e75560](https://github.com/glorecertificate/glore/commit/7e755607555d95786a68f42bb0b06d92ab77f03f))
- Stop the lesson editor from stealing focus when it loads ([7322ebc](https://github.com/glorecertificate/glore/commit/7322ebcaf3d86e539d21efe55450084ecfb74f51))
- Stop the organization certificates table clipping at 1280px ([daa1110](https://github.com/glorecertificate/glore/commit/daa1110e4879b732854019aad03b3b1815bb434e))
- Stream the whole ai suggestion into the editor preview ([39c7b13](https://github.com/glorecertificate/glore/commit/39c7b1398feccc86f06e4767ff585a661c739fe3))
- Submit typed ai input, mark the cursor block, and keep the loading bar visible ([6e5e2ab](https://github.com/glorecertificate/glore/commit/6e5e2abaaf2ea95a88eea7974ae2a96b282fe585))
- Title unknown routes as not found ([83323de](https://github.com/glorecertificate/glore/commit/83323de00a559a1fdd7ea10276ca20fd0db64ef8))
- Translate the dialog close label and the italian sign-up dialog title ([d70d8f7](https://github.com/glorecertificate/glore/commit/d70d8f76340feb33074cf3fbad12a1becf1dabab))
- Translate the remaining hard-coded labels ([aa94b8f](https://github.com/glorecertificate/glore/commit/aa94b8f7e54856980e806183a081cd3c113272ce))
- Upgrade an existing member who accepts a higher role invitation ([ed0f4d0](https://github.com/glorecertificate/glore/commit/ed0f4d00a6cdbc70ac52fae96dabb06d541559f7))
- Use a neutral header title on the certificate request page ([db0125c](https://github.com/glorecertificate/glore/commit/db0125c9aff6c59df5a1738cce7e9820453ea74d))
- Use APP_URL for email links instead of hardcoded domains ([ab2143e](https://github.com/glorecertificate/glore/commit/ab2143e5060ae36cac5c5e9cc341ad0afb03a4ac))
- Use natural Italian for unread labels and "ed" before e ([5cafece](https://github.com/glorecertificate/glore/commit/5cafecea054bddbee993c0f5591a64c3dea054c7))
- Use spanish infinitives and imperatives for editor, auth, and course labels ([d6626e7](https://github.com/glorecertificate/glore/commit/d6626e76217be6e85421686e5f65ad3839cdf87f))
- Use the logo blue for light-mode fills and a text-safe brand tone, soften button presses ([20d8bd9](https://github.com/glorecertificate/glore/commit/20d8bd9da7c1ced2a3e9f0a01f503d3c6eb58eb7))
- Wait for the request before reading the fresh admin session (#163) ([1ce1212](https://github.com/glorecertificate/glore/commit/1ce1212e2f3f7844c9b74b25b1aa05ad988e8963)), references [#163](https://github.com/glorecertificate/glore/issues/163)
- Word accepted-invitation notices for platform admin inviters ([63e48af](https://github.com/glorecertificate/glore/commit/63e48af0f3938b7f39fae3e1e4ef11356921adb6))
- Wrap the admin organization actions on narrow screens ([28d93ff](https://github.com/glorecertificate/glore/commit/28d93ff25c6a0e639a5ca6dc403ba76028c50ccc))

### Performance

- Add dynamic imports ([2a0eee5](https://github.com/glorecertificate/glore/commit/2a0eee585a2bee78886761da69f95b4b8f6c16e8))
- Delete orphan r2 objects in batches of 20 ([27c7b25](https://github.com/glorecertificate/glore/commit/27c7b2512fb6fc8eff9870656e18de94b24caff6))
- Draw the globe once without hardware webgl (#194) ([30cc77c](https://github.com/glorecertificate/glore/commit/30cc77cea31b0595de76747273b0f742473e5050)), references [#194](https://github.com/glorecertificate/glore/issues/194)
- Load only the active calendar locale ([6a88a32](https://github.com/glorecertificate/glore/commit/6a88a32c2d4e4f8a6f14b7493a5a1b615b2b5c29))
- Make dashboard navigations instant and run functions next to the database ([1ced627](https://github.com/glorecertificate/glore/commit/1ced62775e22ca387ee53173efed1a7591eb50af))
- Memoize course status to fix hmr and remove unused editor plugins ([4d89eef](https://github.com/glorecertificate/glore/commit/4d89eef7c11a080d06cb4606787f5204439be7c4))
- Render lucide icons from a static registry instead of dynamic imports ([61247f8](https://github.com/glorecertificate/glore/commit/61247f897f8cc04a9ea712101acaff36f6634b5f))
- Render the organization header once while the page loads (#182) ([6334280](https://github.com/glorecertificate/glore/commit/6334280e09cbac739b2fc02bf5ad4ffb00ae4180)), references [#182](https://github.com/glorecertificate/glore/issues/182)
- Send only course summaries to the catalog (#138) ([934b121](https://github.com/glorecertificate/glore/commit/934b1212802a4896c24061ab00732442459855c3)), references [#138](https://github.com/glorecertificate/glore/issues/138)
- Serve the admin pages from the cache and apply the copy audit (#180) ([6629422](https://github.com/glorecertificate/glore/commit/66294224a64c5aacbb18e70506255f4128c5cccf)), references [#180](https://github.com/glorecertificate/glore/issues/180)
- Shrink the logo raster to 256 px (#120) ([df1352a](https://github.com/glorecertificate/glore/commit/df1352ae400c67e974e8798d215a8dcebcc08a70)), references [#120](https://github.com/glorecertificate/glore/issues/120)

### Build

- Bump node, pnpm and dependencies ([83b906c](https://github.com/glorecertificate/glore/commit/83b906c6c204d18335cb2073edbd422a303751b6))
- **deps-dev:** Bump the deps-dev group across 1 directory with 17 updates (#78) ([6d813d7](https://github.com/glorecertificate/glore/commit/6d813d7bcd6a026b2ce48da2bf747391bd24ca32)), references [#78](https://github.com/glorecertificate/glore/issues/78)
- **deps-dev:** Update release-it to 21 and its plugins ([6caa5d7](https://github.com/glorecertificate/glore/commit/6caa5d7a9336ed9e43575278fdcacd45b8333fdd))
- **deps-dev:** Update the oxc lint toolchain and fix new findings ([b45aa59](https://github.com/glorecertificate/glore/commit/b45aa598b7cf06b097d574aedc43ae5e60551352))
- **deps-dev:** Update vercel cli to 65 ([e7d4ec8](https://github.com/glorecertificate/glore/commit/e7d4ec816197b6ee318573bb0551c4b3ef6e407d))
- **deps:** Bump @hookform/resolvers from 6.0.0 to 7.0.6 (#102) ([a2f6413](https://github.com/glorecertificate/glore/commit/a2f64130b1ddbea6d2fa7247b372583a9f34e22e)), references [#102](https://github.com/glorecertificate/glore/issues/102)
- **deps:** Bump the deps group across 1 directory with 16 updates (#143) ([5ffc224](https://github.com/glorecertificate/glore/commit/5ffc224d9ecad16300856e70fb69610801a6554c)), references [#143](https://github.com/glorecertificate/glore/issues/143)
- **deps:** Bump the deps group across 1 directory with 25 updates (#79) ([068ee15](https://github.com/glorecertificate/glore/commit/068ee15d85e93ac57d117598d342fd14ca3130e4)), references [#79](https://github.com/glorecertificate/glore/issues/79)
- **deps:** Move to node 24.22.1 and pnpm 12.15.0 ([69f76fa](https://github.com/glorecertificate/glore/commit/69f76fa880f11335bdc285600f7f6c2bb48ad22f))
- **deps:** Refresh transitive dependencies in the lockfile ([9a82f23](https://github.com/glorecertificate/glore/commit/9a82f234086ed7df802960905b63845d94080249))
- **deps:** Update @hookform/resolvers, nodemailer, and react-dropzone ([3c1fb8a](https://github.com/glorecertificate/glore/commit/3c1fb8ad40272e84b5cb459518c8849cd891205f))
- **deps:** Update better-auth to 1.7 ([5efc53d](https://github.com/glorecertificate/glore/commit/5efc53dc8a8ecb512ad23d33a209b07eee27de81))
- **deps:** Update cnfast, portless, and skills ([887e80f](https://github.com/glorecertificate/glore/commit/887e80f4b0624e024f3e3e85309afe972e541d87))
- **deps:** Update minor and patch dependencies ([bcf371f](https://github.com/glorecertificate/glore/commit/bcf371f6b324fa3122b362655d2d46f0acfdd2bc))
- **deps:** Update motion to 14 ([9e5b05b](https://github.com/glorecertificate/glore/commit/9e5b05b160fa9baa764437029dbc4a57a88f6d5c))
- **deps:** Update plate packages and hold @platejs/dnd at 53.1.0 ([7964a67](https://github.com/glorecertificate/glore/commit/7964a673f9deea75e21bc9e44f1eb0ec4ad0cdac))
- **deps:** Update the ai sdk to 7 and @platejs/ai to 53.3 ([eb1f282](https://github.com/glorecertificate/glore/commit/eb1f28273a47c05e268581a797c13b53daa4a375))
- Enforce domain-free shared layers and cnfast imports in lint config ([00b6702](https://github.com/glorecertificate/glore/commit/00b67024119e3530f3cda54474b47020b3a33131))
- Migrate to TypeScript 7 and Next.js 16.3 ([6cd89f9](https://github.com/glorecertificate/glore/commit/6cd89f956e1559fb51f4a6f6fa6f0016da8e7dc9))
- Replace custom git hooks with lefthook ([7f7a798](https://github.com/glorecertificate/glore/commit/7f7a798010f32f1de6bd269ba81202048402a0de))
- Replace vite-plus with standalone oxlint and oxfmt ([4a91f0e](https://github.com/glorecertificate/glore/commit/4a91f0e1636f067c2c3ed3dedd1c431766dab0ef))
- Upgrade dependencies and lint tooling ([e3220bf](https://github.com/glorecertificate/glore/commit/e3220bf24c72ea686c59db3ca6697185ebb9963a))

### CI

- Accept the current terms before checking the material acceptance rule ([a4071d4](https://github.com/glorecertificate/glore/commit/a4071d4e1e88ede91cf435aa2bb99c7b8b5c2fb7))
- Add e2e for overridden messages and email subjects ([68a6cf4](https://github.com/glorecertificate/glore/commit/68a6cf41cc8024786f4790323283a0278216e453))
- Add eslint-plugin-better-tailwindcss ([de16beb](https://github.com/glorecertificate/glore/commit/de16beba68dfaa34a294b2a85cc5f72549361b30))
- Add performance harness with targets and ci baseline (#107) ([1f8e185](https://github.com/glorecertificate/glore/commit/1f8e185826a318d4bca38d821ed68d64700f731b)), references [#107](https://github.com/glorecertificate/glore/issues/107)
- Add Vitest, Playwright e2e, and a local seed script ([637a31c](https://github.com/glorecertificate/glore/commit/637a31c80c1ca90d24f064f6aa1b03cbf1dc7c35))
- Align e2e specs with the default index, typed delete, and new copy ([66c995e](https://github.com/glorecertificate/glore/commit/66c995eebf7ea33a4479ef4e8388bb9dd8924461))
- Align e2e specs with the f3 heading, copy, table, and public profile changes ([7ed5ff7](https://github.com/glorecertificate/glore/commit/7ed5ff7f987b8b9c293a92af46a83d0822710cd4))
- Assert the stale notice rule when other tests change override counts ([ee0305a](https://github.com/glorecertificate/glore/commit/ee0305a505026569258085cbafe43c282bb36402))
- Bump the actions group across 2 directories with 5 updates (#27) ([4c3b41b](https://github.com/glorecertificate/glore/commit/4c3b41b0d11869ddb5992ee4a0e1e1057ec04466)), references [#27](https://github.com/glorecertificate/glore/issues/27)
- Check dependencies monthly and hold @types/node on node 24 (#80) ([860ffba](https://github.com/glorecertificate/glore/commit/860ffba3bfb25c0f79bc980ef33f709fad8e34a9)), references [#80](https://github.com/glorecertificate/glore/issues/80)
- Check overridden email subjects on a fresh production server ([9f1357f](https://github.com/glorecertificate/glore/commit/9f1357fc6b7a75ff8f526af1ecfff535fa479d12))
- Clear local rate limits before e2e and wait for hydration in the recovery spec ([82393c7](https://github.com/glorecertificate/glore/commit/82393c76513f84ca495a0f32b299137f155957ae))
- Cover legal publishing and re-acceptance ([7702aab](https://github.com/glorecertificate/glore/commit/7702aab104c8451b0fdf6184ac2d32fc395ac1f3))
- Cover the role and lifecycle matrix with playwright specs ([b86109e](https://github.com/glorecertificate/glore/commit/b86109e0f4508fd453823d1306a75bdbe445eef7))
- Deploy each commit once from ci ([69c842f](https://github.com/glorecertificate/glore/commit/69c842fca13e292ec9438e62b1474c69605c0af3))
- Deploy main to staging and production until launch (#209) ([a71b19b](https://github.com/glorecertificate/glore/commit/a71b19bffe9a6eabd0b36dc0913e104f938421b5)), references [#209](https://github.com/glorecertificate/glore/issues/209)
- Deploy pull request previews only with the preview label (#162) ([9a5c6e9](https://github.com/glorecertificate/glore/commit/9a5c6e9581be46a29909929d1ee54ff5fbe21c3b)), references [#162](https://github.com/glorecertificate/glore/issues/162)
- Fail an empty review result, keep the push deploy, and reject non-conventional titles ([88376df](https://github.com/glorecertificate/glore/commit/88376dfa9f0920c4dda4b5173c3bc7becab0a981)), references [#70](https://github.com/glorecertificate/glore/issues/70)
- Fix e2e specs for code alphabet, hydration timing, serial slugs, and session state ([1ddba56](https://github.com/glorecertificate/glore/commit/1ddba561cc18d14ef27113b97595e5edae2bf1d7))
- Fix production-server sessions and audit key false positives in e2e ([8b230d1](https://github.com/glorecertificate/glore/commit/8b230d11c19c61e77746a94999ea53085dcdd612))
- Gate agent runs on ready issues, triage new issues, and replace redundant labels ([eb2f21f](https://github.com/glorecertificate/glore/commit/eb2f21f6525843114859bc4312373c362647b64d)), references [#66](https://github.com/glorecertificate/glore/issues/66)
- Give the content and email template suites a 30 second timeout ([5506c1a](https://github.com/glorecertificate/glore/commit/5506c1a0eed644e31aea26214e3cd7d9929eb630))
- Give the perf baseline its own database and logins (#144) ([e7a430d](https://github.com/glorecertificate/glore/commit/e7a430dc2fc307ef854ecf2a85363ab95eb02712)), references [#144](https://github.com/glorecertificate/glore/issues/144)
- Import the course catalog for e2e and skip the r2 approval test ([8b4cbf2](https://github.com/glorecertificate/glore/commit/8b4cbf2a3abac1e22d21ed2bfe42a28b591dcc8a))
- Install runtime dependencies before the deploy migration (#210) ([215df0f](https://github.com/glorecertificate/glore/commit/215df0fef5deea394953d622b4ef1fe468c3c78f)), references [#210](https://github.com/glorecertificate/glore/issues/210)
- Keep the legal spec stable on a warm server ([c5efc43](https://github.com/glorecertificate/glore/commit/c5efc435124c037a0a9305bd92c1792fe997f4c6))
- Key credential fixtures by user id for better-auth 1.7 ([19895d5](https://github.com/glorecertificate/glore/commit/19895d5a5c8ea7fb846f1a6842f91d3872f05689))
- Label pull requests by area ([f959f1d](https://github.com/glorecertificate/glore/commit/f959f1db3d8ee6cec28af16801443d4cef390555))
- Measure the roster actions in one pass ([10f627e](https://github.com/glorecertificate/glore/commit/10f627edfaa2bd71bb103a56cb8dedd327736607))
- Merge pull requests by squash through a merge queue ([4f9b2c9](https://github.com/glorecertificate/glore/commit/4f9b2c9b167da5f11c6a1e20698cd901e65869ea)), references [#70](https://github.com/glorecertificate/glore/issues/70)
- Move reviewed issues to in review on the project ([e6823e0](https://github.com/glorecertificate/glore/commit/e6823e0ab38d1392baefc944d538182342b469eb))
- Quote the r2 dummy ids so yaml keeps them as hex strings ([8521136](https://github.com/glorecertificate/glore/commit/8521136e3befbc7dd628975a6826921869853494))
- Raise the vitest timeouts for shared worktrees (#188) ([920216d](https://github.com/glorecertificate/glore/commit/920216dda27c38e205404eec61629cd264301615)), references [#188](https://github.com/glorecertificate/glore/issues/188)
- Refactor ci workflows to use custom setup action ([411927d](https://github.com/glorecertificate/glore/commit/411927d2df17775e026a1656256fe5facf61781b))
- Refactor react compiler lint rules and dedupe engines ([25e39f0](https://github.com/glorecertificate/glore/commit/25e39f044c721122130c40377bc2113d57345da6))
- Reject merge commits and keep the history linear ([7be8543](https://github.com/glorecertificate/glore/commit/7be8543d6f69ccac3a18e521506b827bf17e1a3b))
- Review and gate pull requests with claude ([7f92d6c](https://github.com/glorecertificate/glore/commit/7f92d6ca60e8ffa9157ca560d1a88496545770e3))
- Run ci chromium without webgl and match palette options exactly ([1f3a770](https://github.com/glorecertificate/glore/commit/1f3a770f12c50c75afeb8bdb8074523bcc40d529))
- Run e2e on every push and deliver dev email to a local mailpit inbox ([c224885](https://github.com/glorecertificate/glore/commit/c2248854de0c283a005a6cd61c17c9eb01a93891))
- Run the pdf approval test against s3mock (#187) ([a1a2578](https://github.com/glorecertificate/glore/commit/a1a2578ec6a2a262835bbf84d30d3836f0bd9db6)), references [#187](https://github.com/glorecertificate/glore/issues/187)
- Run the perf job on four parallel runners (#159) ([3e3d0a0](https://github.com/glorecertificate/glore/commit/3e3d0a0c1f6b4d7e6eb80429aa54d1bb31141a63)), references [#159](https://github.com/glorecertificate/glore/issues/159)
- Stop the perf gate from flagging faster pages (#185) ([62dce6c](https://github.com/glorecertificate/glore/commit/62dce6c0ddc1cbd2a86954cf6a8ca1b6656b26ed)), references [#185](https://github.com/glorecertificate/glore/issues/185)
- Tolerate dev cold compiles in e2e and explain a missing mailpit email ([863ac79](https://github.com/glorecertificate/glore/commit/863ac7934dcab935d0d943744615bf48ff46d154))
- Treat settings events as platform only ([eaf17f7](https://github.com/glorecertificate/glore/commit/eaf17f700274d9b910e2e9b4f3eb82812c3afe11))
- Update dependabot config ([6941110](https://github.com/glorecertificate/glore/commit/6941110ba687c0662732bbd2f5cc3e86a5c50350))
- Upload the hidden playwright output on e2e failure ([9d82fc0](https://github.com/glorecertificate/glore/commit/9d82fc0c3777cbd6fb9829dae4d3d9c0c9a60066))
- Use default vercel install and build commands ([ab8f701](https://github.com/glorecertificate/glore/commit/ab8f701b3e9e1fffdca5c8b7da4c954293d2e010))
- Wait for hydration before clicking links after navigation ([d5a5d47](https://github.com/glorecertificate/glore/commit/d5a5d474dc46311c6880d80198117041943a34ff))
- Wait for hydration before filling forms and give ci more time ([d409498](https://github.com/glorecertificate/glore/commit/d409498d318056b0d46b464dea5bbb019076a908))

### Docs

- Add engineering guidelines for coding agents ([1bff245](https://github.com/glorecertificate/glore/commit/1bff245360f9742f4b842c0291da65a23fb3b320))
- Add GloRe domain context to agent specs ([f66f274](https://github.com/glorecertificate/glore/commit/f66f2744d959cf18c692a0a3549d442ec92f4050))
- Add product record for ui work (#108) ([3363954](https://github.com/glorecertificate/glore/commit/33639540b930d083af0632cabe8e1e5cc14eaa53)), references [#108](https://github.com/glorecertificate/glore/issues/108)
- Add the pull request format and the claude review ([ad5eedd](https://github.com/glorecertificate/glore/commit/ad5eedd4fedb9d4ce826635422494b4b3ab640cc))
- Add the skill level migrations to the release runbook (#145) ([a3de6b4](https://github.com/glorecertificate/glore/commit/a3de6b4ff5435afd5f305245848feb8f70f8329a)), references [#145](https://github.com/glorecertificate/glore/issues/145)
- Add the v0.7 production runbook ([2d676a3](https://github.com/glorecertificate/glore/commit/2d676a3526a9202f55506de60fb237176eaa18aa))
- Add the v0.7 release plan and manual testing flows ([c099edb](https://github.com/glorecertificate/glore/commit/c099edbe930d13067b576e6b2563c34715954180))
- Align agent docs with the code and document the gitignored plans folder ([a3bb56c](https://github.com/glorecertificate/glore/commit/a3bb56c233dbb6fab737ca8454d95584a6e06681))
- Align manual testing steps with the review claim, wizard gate, and public profile ([91c60fb](https://github.com/glorecertificate/glore/commit/91c60fbaf928b7220efb1e1ff93875d48ed539aa))
- Align the runbook with the preview and production domains ([6d0f4b0](https://github.com/glorecertificate/glore/commit/6d0f4b060bfc48f888e5ae1c9e64e1dd89e0aa73))
- Allow parallel agents preview ([1ae64af](https://github.com/glorecertificate/glore/commit/1ae64af13f2aa96ff1199bc1d7ff8b5dc413a444))
- Apply the sync-docs and sync-agents audit fixes ([9cdc433](https://github.com/glorecertificate/glore/commit/9cdc4331bc4f157e1db8f932f351aa01f23c7c9b))
- Close g8 with the w4 verification record ([54ebb16](https://github.com/glorecertificate/glore/commit/54ebb169af097ff342f9ef6c079f91fc5a341b7a))
- Compact agent instructions ([38b0dbb](https://github.com/glorecertificate/glore/commit/38b0dbb84d5156dd6788e36af7b52ca48d23e5fe))
- Convert issue templates to yaml forms ([37d2d35](https://github.com/glorecertificate/glore/commit/37d2d35df715cebe67a249876081e986da383dcb))
- Correct tracked agent paths and move workflow detail into a spec ([8384bd1](https://github.com/glorecertificate/glore/commit/8384bd1e382c8b22637efd4775e1e456dbc53984))
- Count the w4 migrations in the release runbook ([8aaf741](https://github.com/glorecertificate/glore/commit/8aaf7413e6b530edb41701a121e0cf89db83e93a))
- Describe main as the staging preview in the runbook ([9b91dad](https://github.com/glorecertificate/glore/commit/9b91dadc4b0e19bae481c9d6e9ee52398e84b727))
- Disable auto agent preview and document server lifecycle ([9385ce9](https://github.com/glorecertificate/glore/commit/9385ce9d28ebbc739527a267007594c0a50200f1))
- Document app settings and the override scripts ([7895def](https://github.com/glorecertificate/glore/commit/7895def863319767afd03e8652ab86a35381ee65))
- Document legal documents ([0aad363](https://github.com/glorecertificate/glore/commit/0aad363b905ea2e5a4a8479544f1495e5b12d125))
- Document prop-forwarding, composition, and React Compiler patterns ([d1b0ab7](https://github.com/glorecertificate/glore/commit/d1b0ab7a659b7af6fe62f4137a02af3e16fb9423))
- Document translations page and add its e2e ([420316d](https://github.com/glorecertificate/glore/commit/420316d1f13e41bac6729fcc8bc0cbcb30f4a4a9))
- Improve agentic docs ([ccff89d](https://github.com/glorecertificate/glore/commit/ccff89dd65c7c36d24c6015f11edc867b7eb141f))
- Keep the upgrade notes within the spec budgets ([9af1965](https://github.com/glorecertificate/glore/commit/9af19659b2acc02b8463c800668de6b88baedcd6))
- Let the project workflows keep the issue status ([91a7d73](https://github.com/glorecertificate/glore/commit/91a7d73cb18f093b2a6ca4e850c178f76ac33de6)), references [#29](https://github.com/glorecertificate/glore/issues/29)
- List the follow-ups the glore team owns for v0.7 ([9f87f65](https://github.com/glorecertificate/glore/commit/9f87f65f1ef0afe5e00af9eb2bb294f4349743cd))
- Log the qa1 browser verification results ([037545a](https://github.com/glorecertificate/glore/commit/037545ab7ae725db0fea0dddfaf8a03fde170543))
- Make the ui quality bar binding for every run (#164) ([d7b7e60](https://github.com/glorecertificate/glore/commit/d7b7e60e5c3950bd9c55d313f21b4ada59fd7601)), references [#164](https://github.com/glorecertificate/glore/issues/164)
- Merge the release pull request on github and keep build env readable ([fa92c2f](https://github.com/glorecertificate/glore/commit/fa92c2fe9a88234ac1fc96e7af8aa475f0a73c5a))
- Move agents.md detail into specs to fit its budget (#166) ([cf5c8fd](https://github.com/glorecertificate/glore/commit/cf5c8fdc3517c45cd76301fe5ab8ca4ca5c0f572)), references [#166](https://github.com/glorecertificate/glore/issues/166)
- Move certificate rules and testing guides to keep specs under budget ([040fed3](https://github.com/glorecertificate/glore/commit/040fed36bf7e498bc219025a963b041e8b2f8238))
- Move the v0.7 plan into issues, specs, and references ([50ce072](https://github.com/glorecertificate/glore/commit/50ce072564b9b12328931b91886b5b9e3c84a102)), references [#31](https://github.com/glorecertificate/glore/issues/31) [#52](https://github.com/glorecertificate/glore/issues/52) [#31](https://github.com/glorecertificate/glore/issues/31)
- Plan database-owned translations and team content for v0.7 ([dad2d1d](https://github.com/glorecertificate/glore/commit/dad2d1d1a5967db26849f6104be20b8b50ad8524))
- Plan the v0.7 platform upgrade and record the github merge settings ([b80e6c6](https://github.com/glorecertificate/glore/commit/b80e6c6a0860f845f9b7a4ccf8eb7d55f2fc0d7a))
- Point release notes at the rewritten commits and close g6 ([ea19748](https://github.com/glorecertificate/glore/commit/ea197488b04ed832f15166d5c75cda2a322a2bd9))
- Point the readme ui kit link at the ui spec ([1d2aba6](https://github.com/glorecertificate/glore/commit/1d2aba6d339d1732836d5fdd342be3de11d2a740))
- Prove fixes with temporary tests outside the repository (#133) ([10e9f37](https://github.com/glorecertificate/glore/commit/10e9f373a7b5f2fcc96521fd8957b32fc222d261)), closes [#133](https://github.com/glorecertificate/glore/issues/133)
- Recommend plain sentences to outside contributors ([7488f71](https://github.com/glorecertificate/glore/commit/7488f71fad1edd4393e8240688105d56ca6baa42))
- Record course visibility for non-editors in the app spec ([89606be](https://github.com/glorecertificate/glore/commit/89606be1cfede3f14c8bc365e2088ea79c15e57d))
- Record draft resume and tutor release behavior in the certificates spec ([d69ae25](https://github.com/glorecertificate/glore/commit/d69ae25ab1e084d163a1308fbc5ff8c9def845a9))
- Record g3c fixes and sync specs with the latest behavior ([7c81b26](https://github.com/glorecertificate/glore/commit/7c81b26200266324d4af593d726086f6c85a1644))
- Record open-point decisions and state the mit license ([6ffeba5](https://github.com/glorecertificate/glore/commit/6ffeba5681ce33cf4072d1f3ecf11afa2ee76f69))
- Record that the merge queue ruleset requires no deployment (#81) ([ac18d7c](https://github.com/glorecertificate/glore/commit/ac18d7ca0452322d3897fb26d0acc08c9e77033e)), references [#81](https://github.com/glorecertificate/glore/issues/81)
- Record the better-auth credential check on production and staging ([30b510e](https://github.com/glorecertificate/glore/commit/30b510e39b9d80e41443105198f6073477d74941))
- Record the fast-forward merge and the staging-only preview database ([89ddfbf](https://github.com/glorecertificate/glore/commit/89ddfbf95a0f99efa2a8103eac4fd2af15903556)), references [#20](https://github.com/glorecertificate/glore/issues/20)
- Record the g5 pdf fidelity fix in the release tasks ([3d7d58a](https://github.com/glorecertificate/glore/commit/3d7d58a1f46b0d58c394f76fd36ab4c4bcdb19af))
- Record the node 24, pnpm 12, and dependency upgrade ([946eb88](https://github.com/glorecertificate/glore/commit/946eb889b4d6f516ff27817cd219380ca0fbc0a1))
- Record the t3 and t4 commit hashes ([465b7af](https://github.com/glorecertificate/glore/commit/465b7af66cddfcbe11165e7323168fb8b39f739b))
- Record the w3 verification progress in the release tasks ([8947770](https://github.com/glorecertificate/glore/commit/8947770d6fe7a86e5e488e8f70b6b16008543f99))
- Remove agents preview stack ([1b98d7d](https://github.com/glorecertificate/glore/commit/1b98d7d2b4b478a0a5c6ca8ba80d5b1b27a618bd))
- Remove crowdin and describe in-app translation editing ([18685e5](https://github.com/glorecertificate/glore/commit/18685e509f5ade7375f35f2c59f200dc0af7ce4a))
- Rename the release from v1 to v0.7 ([c9e22d7](https://github.com/glorecertificate/glore/commit/c9e22d7dddd7ac7ae088a161fb7b21e806cfa9b6))
- Rename the release plan folder to v0.7 ([44a7fd3](https://github.com/glorecertificate/glore/commit/44a7fd3e893702ec0a4c91ee094573eafdb298bb))
- Replace the to-be-confirmed placeholders in the legal texts ([c5c9091](https://github.com/glorecertificate/glore/commit/c5c909143285d56a7fb8bdaff159ab578febb539))
- Require agents to test email flows end to end through mailpit ([1114613](https://github.com/glorecertificate/glore/commit/1114613e89f649f0374aa732aa66a00179d0f998))
- Require exact skeletons or a spinner for loading states (#109) ([f96dabd](https://github.com/glorecertificate/glore/commit/f96dabd460c622f3f457b8a98684f50854d2dc3d)), references [#109](https://github.com/glorecertificate/glore/issues/109)
- Scope the claude review line to prs the agent opens ([6495814](https://github.com/glorecertificate/glore/commit/64958140c01b06a9816605adcea4798509190092))
- State that the pr ask covers the review commits ([85d0225](https://github.com/glorecertificate/glore/commit/85d02258345dcf0a35e7ef1b4664ad606ab855f4))
- Symlink .claude to .agents and untrack skills ([103cdd9](https://github.com/glorecertificate/glore/commit/103cdd9a80fe6bcc38fa6044f235546987f98e03))
- Sync agent specs to isAdmin naming, layer boundaries, and slice conventions ([18ed438](https://github.com/glorecertificate/glore/commit/18ed438defe1740e5aa95f8f4e2021b3ebba03bd))
- Sync readme and contributor docs with the code ([d893709](https://github.com/glorecertificate/glore/commit/d893709ac10768d73915699195bb7970a06598b2))
- Track external skills ([4e195b7](https://github.com/glorecertificate/glore/commit/4e195b7c4be8b0e9aefc6a166988e014446067c2))

### Other

- Add crowdin config and translation consistency check ([90dd440](https://github.com/glorecertificate/glore/commit/90dd4403a442ab1ff042c15edaf861f97a28666a))
- Add route atlas with axe scans and vendor impeccable skill (#104) ([de7f941](https://github.com/glorecertificate/glore/commit/de7f941a6f0aa13ceafe71bbe418614c22e2c86a)), references [#104](https://github.com/glorecertificate/glore/issues/104)
- Add trustLockfile to pnpm workspace config ([0278685](https://github.com/glorecertificate/glore/commit/02786852d98a6add553c788950ad4274977c91f4))
- Assign every default export to a named const before exporting it ([02a8cd0](https://github.com/glorecertificate/glore/commit/02a8cd0b1c919dda399cf7313edc4fcae78abbce))
- Block else in lint (#158) ([b352f74](https://github.com/glorecertificate/glore/commit/b352f7422f9fb2c446ed89531c5024473748c97b)), references [#158](https://github.com/glorecertificate/glore/issues/158)
- Brighten header background and drop stray blank line ([007b5d1](https://github.com/glorecertificate/glore/commit/007b5d1f7a852e2a714f14d82ca9ccc8a678aba4))
- **deps:** Replace tailwind-merge with cnfast ([5122746](https://github.com/glorecertificate/glore/commit/512274633eb25f785586ede6c22e41c71e3a4998))
- Document the country name hook ([20ab3d4](https://github.com/glorecertificate/glore/commit/20ab3d4ca60e0775d8344a56ccc48d057772ec08))
- Drop auth background motif and soften sidebar control states ([985d41d](https://github.com/glorecertificate/glore/commit/985d41d371a81771802967fb5f94e8a0a4e150a0))
- Drop unused chart tokens and bump base radius ([73b9469](https://github.com/glorecertificate/glore/commit/73b94699286b03953fa85f174c7d2ffed7a244ac))
- Harden ci and the agent harness, add a local mail sink ([1dc87f4](https://github.com/glorecertificate/glore/commit/1dc87f439bb215c364acab7c5330a8a56bf1c77c))
- Icon registry, lean learner bundle, type-checked builds, and a stricter csp ([5d62af7](https://github.com/glorecertificate/glore/commit/5d62af731380fe98da6a8c18ca84bed70544d44b))
- Ignore the vercel cli folder ([8c09ee0](https://github.com/glorecertificate/glore/commit/8c09ee0896f20d3290259aa80b647f3c7c231452))
- Inline the borderless focus classes in the button variants ([fa1a87b](https://github.com/glorecertificate/glore/commit/fa1a87b2111342e72d461e8955f1a37e1f252f53))
- Keep the tailwind language server out of node_modules and worktrees ([d93a8f2](https://github.com/glorecertificate/glore/commit/d93a8f2d8dd6cd9192cf5d6c4c4c4eae340c456a))
- Lint the editor without react compiler rules and defer knip ([8e4fe67](https://github.com/glorecertificate/glore/commit/8e4fe67237ebe5dde5209db878bb1c56e797e7b1))
- List test_email in the env example ([3ce50c2](https://github.com/glorecertificate/glore/commit/3ce50c2738f89571212364dbd4530db742873c2c))
- Make the metadata url the source of the live domain ([b707706](https://github.com/glorecertificate/glore/commit/b707706f8de188164f1dc96e11fa5942ce90a999))
- Mark g2 done in the release plan ([29a1fb2](https://github.com/glorecertificate/glore/commit/29a1fb26ef0359d33c8f59a3fec61834ceedc66c))
- Mark staging with a database comment ([cea5307](https://github.com/glorecertificate/glore/commit/cea530783f0a97134986cfd25875329ea5892e59))
- Migrate tailwind linting to oxlint-tailwindcss plugin ([44c0ec4](https://github.com/glorecertificate/glore/commit/44c0ec4270fcc805c5002fd9763fe2953c549396))
- Move auth components into features and adopt index barrels ([2978133](https://github.com/glorecertificate/glore/commit/2978133f7567e08bf6c6891078bd4b3cddbe2526))
- Move rich text editor block to ui ([f9e82e1](https://github.com/glorecertificate/glore/commit/f9e82e1180f2b9d3329c03893a70e15896b92b66))
- Move seed fixture accounts to the glore.test domain ([e2cbef4](https://github.com/glorecertificate/glore/commit/e2cbef450b5b7ba2eb5280dd7dcb5acf94e98ce6))
- Move static icons to components ([e525250](https://github.com/glorecertificate/glore/commit/e5252502c480ec1b99371b31cb2f274a8836a9f7))
- Pin recovery and verification links to one hour ([3de0538](https://github.com/glorecertificate/glore/commit/3de05387747e44d73235e9196141b52baf2056f8))
- Prune tests, untrack impeccable briefs, and move perf into e2e/perf (#147) ([004333f](https://github.com/glorecertificate/glore/commit/004333f5aeb3a0e433052d296804195f3858591d)), references [#147](https://github.com/glorecertificate/glore/issues/147)
- Read the locale list from LOCALES (#195) ([184f618](https://github.com/glorecertificate/glore/commit/184f61840fc6cb55eab790f6568d111244dde4b6)), references [#195](https://github.com/glorecertificate/glore/issues/195)
- Record g3a fixes and the lane s merge in the release tasks ([95e1e54](https://github.com/glorecertificate/glore/commit/95e1e5420902177917cf20abc180d137fbe29687))
- Record g4 results and g6 decisions in the release plan ([0a5dd83](https://github.com/glorecertificate/glore/commit/0a5dd839ab653b186b59a6468b5a4b5273945374))
- Record the lane x merge and its residual gaps in the release tasks ([24077e0](https://github.com/glorecertificate/glore/commit/24077e05c28080fa653126d97b03a7ace9f7b9c8))
- Remove the impeccable skill and unused code, move root config files (#213) ([085fad2](https://github.com/glorecertificate/glore/commit/085fad25554c4ae8898b207de44ab31a75ae40c4)), references [#213](https://github.com/glorecertificate/glore/issues/213)
- Remove the unused ai copilot route (#191) ([8483594](https://github.com/glorecertificate/glore/commit/8483594fd6dfc2f2044f71d7d43f9c7767d848d1)), references [#191](https://github.com/glorecertificate/glore/issues/191)
- Reorder globals.css to canonical tailwind layer structure ([233b329](https://github.com/glorecertificate/glore/commit/233b3291454b99d9a6933bfc1b10096db92d7ffb))
- Reorganize context providers and shared app helpers ([8206ce0](https://github.com/glorecertificate/glore/commit/8206ce0bbbabf82e50dcce3a05ca0d2d307f32cd))
- Restore spec facts dropped in the budget sync ([cdffed9](https://github.com/glorecertificate/glore/commit/cdffed94c6d6b181a2fa8655b66f5a023258627d))
- Review translations natively and drop unused message keys ([40cb81e](https://github.com/glorecertificate/glore/commit/40cb81e68234c637f2ae3c98d5d0563bb462ff69))
- Route every catalog through one loader and lock production imports ([e8e1e8c](https://github.com/glorecertificate/glore/commit/e8e1e8c94fb49e6d7ee56bc80aeef57b4a820d9c))
- Run scripts as mts with node ([b69316b](https://github.com/glorecertificate/glore/commit/b69316b464ce484d3071e743fa9e612c9f1c2e23))
- Seed a demo holder and the tutor e2e role ([9bd8f84](https://github.com/glorecertificate/glore/commit/9bd8f84aa3d86de52699059aeeb828f37b7d1518))
- Simplify tabs variants and switch cn to cnfast ([354d5a2](https://github.com/glorecertificate/glore/commit/354d5a24a0748368ff45e5a8f333b0c68acdac70))
- Split the mixed i18n namespaces and send only client messages ([090b3ab](https://github.com/glorecertificate/glore/commit/090b3abb8087bc98c312631c3e8fbeba33f605f0))
- Sync agent docs with installed skills and MCP servers ([adf4dd4](https://github.com/glorecertificate/glore/commit/adf4dd4798d13ba79addf52f0ee6662e98c8c69c))
- Sync agent instructions and specs with budgets ([fcec0f2](https://github.com/glorecertificate/glore/commit/fcec0f23af13a6fa18ea3a653c39813693640348))
- Update github owners ([19de87b](https://github.com/glorecertificate/glore/commit/19de87b8822df37a173af130e89c77e49057c916))
- Upload avatars via presigned R2 URLs ([4b36b45](https://github.com/glorecertificate/glore/commit/4b36b4530c477c76e547e528dd3cb8a46f5b9423))
- Use double quotes in css files ([de1dda8](https://github.com/glorecertificate/glore/commit/de1dda876d28f0cd5b2460dd5c18ed531e2ad259))

## [0.6.14](https://github.com/glorecertificate/glore/compare/v0.6.13...v0.6.14) (2026-06-08)

### Features

- Add organization management, dashboard analytics and onboarding overhaul ([28db4ac](https://github.com/glorecertificate/glore/commit/28db4ac529eced57f3e59bd53fc5d038b163bb8f))

### Other

- Add transaction support for user and certificate operations ([8be360f](https://github.com/glorecertificate/glore/commit/8be360f1fef02b866906ff8a71f11513df14e1c8))

## [0.6.13](https://github.com/glorecertificate/glore/compare/v0.6.12...v0.6.13) (2026-06-07)

### Build

- Bump dependencies and resolve resulting lint issues ([1e187ee](https://github.com/glorecertificate/glore/commit/1e187ee3e0b05d94d79dd4e6bc1938f115457759))

### CI

- Add permissions for ci and release workflows ([ff01fd7](https://github.com/glorecertificate/glore/commit/ff01fd7a8e85f8cb34e77ae14077922c534cf95e))

### Docs

- Add version badge to README ([8a3050f](https://github.com/glorecertificate/glore/commit/8a3050f77d1b2d21a7648308fccede6f56236aa6))

## [0.6.12](https://github.com/glorecertificate/glore/compare/v0.6.11...v0.6.12) (2026-06-06)

### Fixes

- Fix auth catch blocks ([a92f7e9](https://github.com/glorecertificate/glore/commit/a92f7e93e9cb6dd43d2f0464af0a75ef449a3cb7))

### CI

- Run vercel deployments with github actions ([8707ccc](https://github.com/glorecertificate/glore/commit/8707ccced37e1f355325fba98715b5566cbc6dd1))

## [0.6.11](https://github.com/glorecertificate/glore/compare/v0.6.10...v0.6.11) (2026-06-04)

### CI

- Update deploy workflow ([ad9504c](https://github.com/glorecertificate/glore/commit/ad9504cd30f17a47687fb488a23ad6cbdf585e2b))

## [0.6.10](https://github.com/glorecertificate/glore/compare/v0.6.9...v0.6.10) (2026-06-04)

### Features

- Add lesson activities to all courses ([6e5e48f](https://github.com/glorecertificate/glore/commit/6e5e48f82fd43d9d6de74a1309cb1b039c8d15c3))

## [0.6.9](https://github.com/glorecertificate/glore/compare/v0.6.8...v0.6.9) (2026-06-03)

### Features

- Add course search functionality with highlight ([cd41c31](https://github.com/glorecertificate/glore/commit/cd41c31f1af947c19d9224ab62a3bfdd3c1e76b1))
- Improve auth flow, course management, and org registration ([a490ea8](https://github.com/glorecertificate/glore/commit/a490ea8133ba6eb8d9e777cdb477e5a4c873c8d6))
- Improve course components ([ca23543](https://github.com/glorecertificate/glore/commit/ca235436e0321aa1f0366c86eb1af5664f5a1404))
- Improve signup dialog and analytics components ([3b65993](https://github.com/glorecertificate/glore/commit/3b65993d907ba2a97018b14956f8efe6afc46558))
- Unify course save/publish into single button with toggle ([084e917](https://github.com/glorecertificate/glore/commit/084e917c173e87d21f3d2180596ac0f4f94be759))

### Fixes

- Scope course editor leave-page guard to cross-path navigation ([2ac029d](https://github.com/glorecertificate/glore/commit/2ac029d9c5666a66bfa4597f9bf9d2242f38dfe9))
- Unprefix i18n cookie ([cf95ef9](https://github.com/glorecertificate/glore/commit/cf95ef9b17fd124bc67cb7ecaa6b2d34766f7ce6))

### Performance

- Cache content stringify in course editor diff computation ([341b9b4](https://github.com/glorecertificate/glore/commit/341b9b43bd37bcc5bf6ae276b82a87b23f44a8e8))

### Build

- Bump all to latest version ([5c4a4c6](https://github.com/glorecertificate/glore/commit/5c4a4c688e88f5f1cd3bd77dff3d35baf9b44ae9))
- Install typescript 7 and upgrade dependencies ([63acb21](https://github.com/glorecertificate/glore/commit/63acb212aef266d3cccb8acd85bc838a96eab13c))

### CI

- Add React Doctor and refactor patterns for React Compiler ([035dc82](https://github.com/glorecertificate/glore/commit/035dc820c308c4d107cbdfc7b2e1d0051adee481))
- Migrate oxlint and oxfmt to vite+ ([54c2ca6](https://github.com/glorecertificate/glore/commit/54c2ca67abd934ecda131045180570c682e7653a))
- Use ts config for release-it and update changelog format ([7689552](https://github.com/glorecertificate/glore/commit/768955282e58e33264299d73010bd3b0f88dc319))

### Docs

- Add optimize-prompt skill ([001ed56](https://github.com/glorecertificate/glore/commit/001ed56682ab919a7496cead2478ae508ebad43d))
- Split AGENTS.md into specs to be loaded on demand ([933ad34](https://github.com/glorecertificate/glore/commit/933ad340414e946ca16efcbc097b070bec4c64c7))

### Other

- Add icon picker translations and review data import ([c68e98b](https://github.com/glorecertificate/glore/commit/c68e98b92a0dbd686077632c0c55c1012d07eab7))
- Move env guard to next.config.ts and fix hmr ([6f80c3a](https://github.com/glorecertificate/glore/commit/6f80c3a93682c23b24a40a07d6ce2560c9eb8563))
- Remove export from interface declarations ([d96c60e](https://github.com/glorecertificate/glore/commit/d96c60eb8f8dd2cce0408b9ad74b4a7aa4b7639e))
- Track global dts and refactor git hooks ([340087a](https://github.com/glorecertificate/glore/commit/340087a06528fdc1834629b31721a75c738b74da))
- Update type generation and declaration files organization ([5baf5c2](https://github.com/glorecertificate/glore/commit/5baf5c26f003687a7df018701ea35d87b2e7c55b))
- Use portless to manage development server URLs ([3f71c55](https://github.com/glorecertificate/glore/commit/3f71c55a1525cef9d59806fc8a7c511d62dc53f2))

## [0.6.8](https://github.com/glorecertificate/glore/compare/v0.6.7...v0.6.8) (2026-03-28)

### Features

- add course search url filters on courses page ([53176a7](https://github.com/glorecertificate/glore/commit/53176a73a620442fe64e53b41443d4f5d8882e50))
- add search to docs page ([e50288b](https://github.com/glorecertificate/glore/commit/e50288b681094e91665980788c0204e809338b71))

### Fixes

- allow course ratings after lesson completion ([10c951d](https://github.com/glorecertificate/glore/commit/10c951d4f909eacff625c94dd22172f7e40bad2b))
- use build id in service worker cache name ([8cfa042](https://github.com/glorecertificate/glore/commit/8cfa042176571f4a9a329b02c90c86bc8a5fd7e2))

### Docs

- remove ship skill and optimize agent configuration ([ec40987](https://github.com/glorecertificate/glore/commit/ec40987a41c49be3e4ed4c7617932b2d8f94adf3))

### Other

- split organization fields into profiles ([0ab6289](https://github.com/glorecertificate/glore/commit/0ab62897265c1796af25a57d2e017144aff8feb8))
- update mcp symlinks ([861fe34](https://github.com/glorecertificate/glore/commit/861fe344bed47e10fff1e42501c8a3dfe4927343))

## [0.6.7](https://github.com/glorecertificate/glore/compare/v0.6.6...v0.6.7) (2026-03-27)

### Fixes

- update deployment workflow ([12cbca2](https://github.com/glorecertificate/glore/commit/12cbca27f2ffb1acbb18e6549c8e64a64fda9914))

## [0.6.6](https://github.com/glorecertificate/glore/compare/v0.6.5...v0.6.6) (2026-03-26)

### Fixes

- remove synchronous exports from server-only files ([1a30a9d](https://github.com/glorecertificate/glore/commit/1a30a9d5aaf0132c4f82bbb5d2b71c1fa2903d4c))

## [0.6.5](https://github.com/glorecertificate/glore/compare/v0.6.4...v0.6.5) (2026-03-26)

### Features

- **security:** add rate limiting to auth and AI endpoints ([3ec2f90](https://github.com/glorecertificate/glore/commit/3ec2f90a68cb765af1ecdba0db4dc53852df8291))
- **security:** rate limit certificate create, review, and resubmit actions ([cda704b](https://github.com/glorecertificate/glore/commit/cda704b5ecbf9802f3c9a1e5a9bdb6aa9429348f))

### Fixes

- **security:** add optimistic concurrency to certificate review and org update ([ca0ea87](https://github.com/glorecertificate/glore/commit/ca0ea875f36eb5a8fccd4a123106abc2b0a899e9))
- **security:** reduce cookie cache TTL and enforce ban check in proxy ([0b656b4](https://github.com/glorecertificate/glore/commit/0b656b4a417577e2d30772edbb83fb24c79b1d1d))

### Performance

- narrow over-fetching columns in certificate and course queries ([128e418](https://github.com/glorecertificate/glore/commit/128e418f6bbe73b46587f78b97dc472d3fa7a24e))

### Build

- bump all packages to latest version ([4dba9a5](https://github.com/glorecertificate/glore/commit/4dba9a56bc4f1d80d9a9d0f93736c09bc6059b6e))
- bump pnpm to 10.33.0 ([c3cd55b](https://github.com/glorecertificate/glore/commit/c3cd55b61a45aa3cf47a32686e3bd74dd7a093c1))
- **deps:** bump kysely in the security group across 1 directory ([27de9f5](https://github.com/glorecertificate/glore/commit/27de9f5ce3dec55d4fa5679244f72bf192e9745d))

### CI

- deny warnings in oxlint ([2f82307](https://github.com/glorecertificate/glore/commit/2f82307ecc4eb243bbdc3d49ada6099e95649635))
- enable no-floating-promises and no-misused-promises type-aware lint rules ([8e69227](https://github.com/glorecertificate/glore/commit/8e692270cda660e4f6203abc9851d728d0264202))
- update CI workflows with improved dependency management ([346a37c](https://github.com/glorecertificate/glore/commit/346a37c56d0ec28faa96825242349d2336082d87))

### Docs

- improve commit message guidelines and push restrictions for agents ([51ae744](https://github.com/glorecertificate/glore/commit/51ae744b350ac29d4769c41001620a6a6e105b75))

### Other

- extract PDF generation from certificate action to server utility ([9e21922](https://github.com/glorecertificate/glore/commit/9e21922c834a5a7aca98a68d52f0370a18544854))
- split admin actions into team, organizations, and users modules ([a83e71b](https://github.com/glorecertificate/glore/commit/a83e71bcfddbafcd2aaf7e5f28a4827aa897debb))
- split certificate actions into queries and management modules ([05c2d02](https://github.com/glorecertificate/glore/commit/05c2d02e5d2cba95a7b8976197e163ae3c22c118))
- split course actions into queries, management, and progress modules ([4063a6b](https://github.com/glorecertificate/glore/commit/4063a6b45739669c70de326676ea2a6d331acc69))
- split organization actions into helpers, queries, and management modules ([3a7c20d](https://github.com/glorecertificate/glore/commit/3a7c20da25e146c7620a959efc1b5f6040f62290))
- split organization-management into members, requests, and settings modules ([703cb27](https://github.com/glorecertificate/glore/commit/703cb273133fce3e103688c734eca1a7f084794a))

## [0.6.4](https://github.com/glorecertificate/glore/compare/v0.6.3...v0.6.4) (2026-03-25)

### Features

- Add confirmation dialogs to session revoke buttons ([171407b](https://github.com/glorecertificate/glore/commit/171407b35ff3266c1fce2a0ea7d8715e97d36aa0))
- Add debounced slug availability check to course form ([cb46949](https://github.com/glorecertificate/glore/commit/cb469494d084bc2ff1e4fdf86ffb369185258422))
- Add empty state UI to org members and docs root ([a851414](https://github.com/glorecertificate/glore/commit/a8514140770f498005e2b01d3bbde18192e19d5a))
- Add join request rejection reason in notifications ([28e8766](https://github.com/glorecertificate/glore/commit/28e8766cd45056c9c37f7cb2a388a0443b989648))
- Add per-field error messages to certificate form schemas ([c9aaa39](https://github.com/glorecertificate/glore/commit/c9aaa392e91c48e76614b0db2ef923f234226f89))
- Add save as draft to certificate form ([19110c9](https://github.com/glorecertificate/glore/commit/19110c94b62cb2cf997fce52189bbb84fdc1016d))
- Show toast on session expiry redirect ([e9001a9](https://github.com/glorecertificate/glore/commit/e9001a99262f4539985293f3d0a65327ea43fd51))
- Wire article delete action in docs article sheet ([c861a8c](https://github.com/glorecertificate/glore/commit/c861a8cd1628d81dfaa9528cd97d67660a6bc3b8))

### Fixes

- Add health endpoint, fix ts-expect-error and drizzle config ([7c32464](https://github.com/glorecertificate/glore/commit/7c3246472bd46cb1ceddd2efc4646d59cf682e4a))
- Add typegen command to CI workflow ([eeb3955](https://github.com/glorecertificate/glore/commit/eeb395553ba7d4b26e2cf062b00c700ba5920f79))
- Harden infra and DX (robots.txt, env validation, lint rules, deploy script) ([3070d60](https://github.com/glorecertificate/glore/commit/3070d60302831791b415a05d142e68ee6e1a4417))
- Move org schema, bind invitation to session, replace console.error ([d2dcfd2](https://github.com/glorecertificate/glore/commit/d2dcfd26acd50e3aa42de01983e8f7fa65c578a6))
- Replace console.error with console.warn in client components ([934dbaa](https://github.com/glorecertificate/glore/commit/934dbaa090d09d7e2a31fd6b8d2cf897157b3d48))
- Surface invite email failures and convert function declaration ([dd2f98a](https://github.com/glorecertificate/glore/commit/dd2f98a2123ebbe5d26cb88b41f1816d6c5b525a))

### Performance

- Add indexes on status, slug, and category columns ([9a1df05](https://github.com/glorecertificate/glore/commit/9a1df05191d608ba8a7ecc0f1535f7ac803bb1ae))
- Add query result size limits to all list queries ([5465251](https://github.com/glorecertificate/glore/commit/54652513fba4903c7b919e0d9df4db1b3a519730))
- Lazy load fuse.js in search command and icon picker ([21d132f](https://github.com/glorecertificate/glore/commit/21d132f93e8dc2b10bdc7054f20befe30ca6c47d))
- Parallelize independent sequential awaits with Promise.all ([63609fc](https://github.com/glorecertificate/glore/commit/63609fc67b12c1b60689988165c76584fe3d7d30))
- Replace broad cache invalidation with per-record tags ([5ada6be](https://github.com/glorecertificate/glore/commit/5ada6be8a2579b1412e03d926e169ce0113bbc9c))

### Build

- **deps:** bump socket.io-parser ([db57461](https://github.com/glorecertificate/glore/commit/db5746132c756a5cb4ebe2fb940c604cd0170f8b))

### CI

- Use only errors in oxlint config ([238d74e](https://github.com/glorecertificate/glore/commit/238d74e19e903fa2c16e0a98192b93a41dbf0c04))

### Docs

- Add orchestrator and sub-agent execution model to ship skill ([899ea27](https://github.com/glorecertificate/glore/commit/899ea27f9b0226a3364a74cc70e9c3c0dfbad255))
- Update ship skill inputs and expected output ([b03e612](https://github.com/glorecertificate/glore/commit/b03e612f6553de7686ac1575110967fc67dead68))

### Other

- Add domain-specific error classification to safeQuery ([acb8827](https://github.com/glorecertificate/glore/commit/acb8827bcbee6b62f39ffda02cb1f4fc76066dff))
- Add Suspense boundaries, split providers, validate uploads and SSL ([f00e0eb](https://github.com/glorecertificate/glore/commit/f00e0eb4921bbfd277b0a25d0b939f9c9594dab3))
- Demote memo-only headers to server components ([ad48090](https://github.com/glorecertificate/glore/commit/ad480904673c90e45a78f3a437bec469efc4352c))
- Extract static data arrays to config JSON files ([e91a62d](https://github.com/glorecertificate/glore/commit/e91a62dd2de4bbfac3e620094414fb4837a98155))
- Split oversized UI components for readability ([fc3b7a6](https://github.com/glorecertificate/glore/commit/fc3b7a6f5c86e8f6564862538241d33afc3ba3f4))

## [0.6.3](https://github.com/glorecertificate/glore/compare/v0.6.2...v0.6.3) (2026-03-24)

### Fixes

- Invalidate certificates cache on course progress mutations ([a9381f9](https://github.com/glorecertificate/glore/commit/a9381f96c38daee38d07bbaeea33e3da6e003943))
- **security:** Add admin page role checks and FK indexes ([0668e39](https://github.com/glorecertificate/glore/commit/0668e392495fe237145c72c759cafb4fd14f71df))
- **security:** Add CSP header, fix manifest cache-control, and add pre-commit hook ([ebd29f4](https://github.com/glorecertificate/glore/commit/ebd29f449626c0c77ab0a9e6c77a07eb719d9674))

### Docs

- Add security feature notes to roadmap ([7a78863](https://github.com/glorecertificate/glore/commit/7a788630027515f253a832f1ed0a4d64bfe0dc76))
- Migrate agentic workflow to ship skill ([a129459](https://github.com/glorecertificate/glore/commit/a129459a93cb40e571c06cd62213527aebd19944))

## [0.6.2](https://github.com/glorecertificate/glore/compare/v0.6.1...v0.6.2) (2026-03-24)

### Bug Fixes

- **security:** Address P0/P1 critical vulnerabilities ([f19b440](https://github.com/glorecertificate/glore/commit/f19b440f2b5d20641b1414b51781585b743a1d0d))

### CI

- Skip CI validation on releases ([fb1babb](https://github.com/glorecertificate/glore/commit/fb1babb84ded444754902f097b3d028c240a146a))

### Docs

- Add implementation design specs ([dc0b2a6](https://github.com/glorecertificate/glore/commit/dc0b2a6cee7065294a65a9c1761c1cf17e68fd95))

## [0.6.1](https://github.com/glorecertificate/glore/compare/v0.6.0...v0.6.1) (2026-03-22)

### Features

- Add PWA support ([ae642d4](https://github.com/glorecertificate/glore/commit/ae642d40a4d11b815ec4ba6a64a31ed8e46cd4f2))
- Add session management to account settings ([6e439b5](https://github.com/glorecertificate/glore/commit/6e439b5223d8f087915067ce17481f0b1d7dc470))

### Docs

- Migrate from ship skill to superpowers workflow ([b6b153c](https://github.com/glorecertificate/glore/commit/b6b153c4774a2e20627687caa4e4854658b1927c))

## [0.6.0](https://github.com/glorecertificate/glore/compare/v0.5.1...v0.6.0) (2026-03-19)

### ⚠ BREAKING CHANGES

- Migrate Supabase to Neon and Drizzle, Biome to Oxlint and Oxfmt

### Features

- Add about page content ([c53620a](https://github.com/glorecertificate/glore/commit/c53620a869fb19f1648ca5e8e392d4c30bf6a190))
- Add account deletion ([c8e6584](https://github.com/glorecertificate/glore/commit/c8e6584a4c377c2b847ccb45727b2978c1054a5f))
- Add certificate approval and PDF generation ([3df5069](https://github.com/glorecertificate/glore/commit/3df5069f36c5f97fab7e8490c30823dca1b557be))
- Add certificate resubmission flow after changes requested ([97905fa](https://github.com/glorecertificate/glore/commit/97905fa852521bf5c6dead49fc1b997b2d2c079a))
- Add certificate view and sharing ([7e5e2f5](https://github.com/glorecertificate/glore/commit/7e5e2f59796ca7e204bc294b00f4f4ddbaf67c78))
- Add course analytics and reporting ([5341a04](https://github.com/glorecertificate/glore/commit/5341a04976aeb1e2c85a6987693c6f74c777ed1d))
- Add course editor ([a929687](https://github.com/glorecertificate/glore/commit/a929687ef9a557a817d32cf660a77cf589b45202))
- Add documentation CRUD and UI ([4937e87](https://github.com/glorecertificate/glore/commit/4937e87872ad94693d0829a65bb6366bcd704ae5))
- Add editable fields and validation to certificate review ([be94f93](https://github.com/glorecertificate/glore/commit/be94f93475628dac0e8f59cd36df2d818d06963d))
- Add global search command palette ([8801188](https://github.com/glorecertificate/glore/commit/880118890535b7317e63bfa213a6d9b0d46a413e))
- Add help page content ([2f06268](https://github.com/glorecertificate/glore/commit/2f06268cc98e649d7a20daf441f752f36eb02946))
- Add in-app notification system ([4234394](https://github.com/glorecertificate/glore/commit/423439480a1ba806d2bbc156c72c68abd55c3906))
- Add manual tutor re-assignment for certificates ([927c4a7](https://github.com/glorecertificate/glore/commit/927c4a7b74eca54ac65bdd0de95059d58b2edd75))
- Add new authentication skills and update password reset method ([a30bff0](https://github.com/glorecertificate/glore/commit/a30bff095bf9437731bd6714a2019730c8f7d45e))
- Add organization panel ([44bb8d4](https://github.com/glorecertificate/glore/commit/44bb8d4f25762dbddbaa59f4b92346288b1c7127))
- Add organization registration flow ([9ad9347](https://github.com/glorecertificate/glore/commit/9ad9347af2e2c83da66fa409f8836d0237a1c232))
- Add organization registration flow and admin panel ([b82c686](https://github.com/glorecertificate/glore/commit/b82c686d8e4bc2d13257659ae2f633d99116ada5))
- Add public certificate page ([2fe21e7](https://github.com/glorecertificate/glore/commit/2fe21e77eef977e48b5cce26c447bd9caee53335))
- Add QR code to public certificate page ([5a98940](https://github.com/glorecertificate/glore/commit/5a98940b0cede3941038191adbe2be1bc6978172))
- Add social sharing meta tags to public certificate page ([464b54f](https://github.com/glorecertificate/glore/commit/464b54ff856b94da861b73438a3560b1f130a655))
- Add status filter and date sort to certificate list ([79423af](https://github.com/glorecertificate/glore/commit/79423af7a573c4f2a8d21f42bb51eacc40d0b92f))
- Add team invitations ([1d06f0b](https://github.com/glorecertificate/glore/commit/1d06f0b25ee65f87a3cb339cda48e1b72877eb61))
- Add universal light/dark logo to email templates ([dc010d0](https://github.com/glorecertificate/glore/commit/dc010d089506947e4de90dac9bea13ae89172e1e))
- Add users panel to admin section ([513ee7e](https://github.com/glorecertificate/glore/commit/513ee7e3263739ffd2d22bf3b4d55b2a954742b2))
- Improve auth flow ([4aa4469](https://github.com/glorecertificate/glore/commit/4aa44694396bc7aadc8ae7c4f4f94803fb4d17ac))
- Remove progress bar ([ba632b2](https://github.com/glorecertificate/glore/commit/ba632b281c12ba81b1cdd26bc920d1169cb1b3f9))
- Render breadcrumbs statically and improve course header ([463b25e](https://github.com/glorecertificate/glore/commit/463b25eea260f5dd83a7d92f917af65f14e941d8))

### Bug Fixes

- Enforce single org admin (owner) pattern ([a2f538c](https://github.com/glorecertificate/glore/commit/a2f538c2a2310c99944831b4d2fb43cbb8f193da))
- Fix auth email hook ([4efef5d](https://github.com/glorecertificate/glore/commit/4efef5d43776cb43ce1a579621de60283c0ab02d))

### Chore

- Add `ai` commit type ([cc81655](https://github.com/glorecertificate/glore/commit/cc8165535cf0f922afb6f7e3574cd005ba1d9f69))
- Add default cookie options ([29d3e8f](https://github.com/glorecertificate/glore/commit/29d3e8f52a9fa7e97b87836fe3bf8f94d87d0b74))
- Enable oxlint auto-fix on save ([4f4c7c8](https://github.com/glorecertificate/glore/commit/4f4c7c8452788bffef957d63ea8440049c526ba5))
- Fix Outlook title in email actions footer ([fa33a23](https://github.com/glorecertificate/glore/commit/fa33a230798a561d386c745ef1e117f465c06b73))
- Migrate AI provider from OpenAI to Google Gemini ([17d6210](https://github.com/glorecertificate/glore/commit/17d62101af675e60b91c7e88ac763c7235e1077c))
- Migrate storage from Vercel Blob to Cloudflare R2 ([a17117c](https://github.com/glorecertificate/glore/commit/a17117c3ff8e1165341586628167bf8e4aeb5f80))
- Migrate Supabase to Neon and Drizzle, Biome to Oxlint and Oxfmt ([be16baa](https://github.com/glorecertificate/glore/commit/be16baad687183eae1ffeafcb5ea7f536bf31773))
- Update commit scopes and release types ([7edef54](https://github.com/glorecertificate/glore/commit/7edef548fbee20aed3b5b4768c0ec6f9cd2528f0))

### Performance

- Enable React Compiler and add Suspense boundaries ([6b9f305](https://github.com/glorecertificate/glore/commit/6b9f3057a8ed53550e616f8cf98b8281d8276000))
- Improve rendering performance by restructuring providers and data handling components ([4c56c7b](https://github.com/glorecertificate/glore/commit/4c56c7b9ed70dee4ff6bbcc68f3db96a31fdd094))
- Optimize bundle size and speed up Vercel builds ([4949a52](https://github.com/glorecertificate/glore/commit/4949a5244b4b7a721bf06c8eb19bbb20b86982fb))
- Optimize client bundle size ([9acc2d9](https://github.com/glorecertificate/glore/commit/9acc2d9bbfaa784cb4728d74db16c1323f41d94f))
- Remove tag revalidation from server action mutations ([fa725cb](https://github.com/glorecertificate/glore/commit/fa725cb9310c511913ad79b327cb217ba36b7afa))
- Speed up Vercel builds with webpack worker and output tracing ([b48d643](https://github.com/glorecertificate/glore/commit/b48d64308d571f560bbf3b29c998cda8f692cb51))

### Build

- Add environment variables validation ([b31a573](https://github.com/glorecertificate/glore/commit/b31a57374e9a741738afff329d18ce4a46c1bdda))

### CI

- Add CI workflow for code quality checks ([a11dca0](https://github.com/glorecertificate/glore/commit/a11dca09a7baf006dfa26c6f1bbcaf08df1cc086))
- Add Knip to detect unused files, exports, and dependencies ([cfab190](https://github.com/glorecertificate/glore/commit/cfab19023a95c2ea0547aab1576e7865adf37c36))
- Add preview deployment to `deployment` workflow ([d423b87](https://github.com/glorecertificate/glore/commit/d423b8706d5b1eae86d0232f49769f3b0bac6e67))
- **dev:** Replace lefthook with husky ([b78e0ec](https://github.com/glorecertificate/glore/commit/b78e0ec3cb9c111971263e20e15e35a9fed76f57))
- Run oxlint and knip on push only ([7a097be](https://github.com/glorecertificate/glore/commit/7a097bedc6d7bc8effeda4ed74199b4467554a27))

### Docs

- Add issue and pull request templates ([70bf164](https://github.com/glorecertificate/glore/commit/70bf16467e22c6d5b7ff189148e3084d8a402aaf))
- Update AGENTS file ([23ee76b](https://github.com/glorecertificate/glore/commit/23ee76bda1294d2afb7a774b985292f448b5ffcd))

### Other

- Add `commit` and `ship` skills ([2740dfe](https://github.com/glorecertificate/glore/commit/2740dfea660cf06069a0cc25cdd1dfb368d5d1d3))
- Add email best practices skills ([0869aad](https://github.com/glorecertificate/glore/commit/0869aadbb990fadd73d6784f59758e9d88d2d809))
- Add project roadmap, spec, and certificate template ([613c4b4](https://github.com/glorecertificate/glore/commit/613c4b4e05eca5cd344a44398313ec82c259563b))
- Clean up global styles and button variants ([4ba4180](https://github.com/glorecertificate/glore/commit/4ba4180133b44d3e3d105c875199dd415015dbea))
- Review release-it configuration and reorganize utilities and types ([a8a1ba5](https://github.com/glorecertificate/glore/commit/a8a1ba51b6b2a51fca6e8102167ca5fdc6f8b92d))
- Update `ship` skill and add spec and roadmap templates ([4a60a3b](https://github.com/glorecertificate/glore/commit/4a60a3b7ca46cb0850836bec8a4de2486793d641))

## [0.5.1](https://github.com/glorecertificate/glore/compare/v0.5.0...v0.5.1) (2026-01-18)

### Features ✨

- Add custom mailer adn review project structure ([6f1950f](https://github.com/glorecertificate/glore/commit/6f1950fa4fe88e32bfac39be4fdca883af2a3d4b))
- Allow editing courses information and settings ([08a28e5](https://github.com/glorecertificate/glore/commit/08a28e5d7e4519366d33073d14b9d272422b77e3))
- Enhance courses ([a320931](https://github.com/glorecertificate/glore/commit/a3209313aa8cc796c46feac981a377af7ae3a010))
- Enhance layout components ([ec7ec6d](https://github.com/glorecertificate/glore/commit/ec7ec6d70791439f043abad54dba620ebd74ce9c))
- Improve course list ([d1cc4c0](https://github.com/glorecertificate/glore/commit/d1cc4c02fb89130e55cd120b1a90e39b36406c73))

### CI 🤖

- Fix release changelog format ([7e08ae7](https://github.com/glorecertificate/glore/commit/7e08ae7c4dc068bdd9879c38aa5d949d634dc6dd))
- Limit deployments in GitHub Actions workflows ([71d650c](https://github.com/glorecertificate/glore/commit/71d650c2dd3d22d1bfb95fe7a4fae5a821b63036))

### Docs 📑

- Update references to repository ([b276e7d](https://github.com/glorecertificate/glore/commit/b276e7d3e65557be03e6a0070d37b69de1e22c4c))

### Other

- Turn monorepo into single-package workspace ([4d81196](https://github.com/glorecertificate/glore/commit/4d8119627d1b7388e33cdfdf3329c46ae6b25628))
- Use server actions ([a34cbcb](https://github.com/glorecertificate/glore/commit/a34cbcbfa7758c387ea99409ff204fd5d8a860b8))

## [0.5.0](https://github.com/glorecertificate/glore/compare/v0.4.14...v0.5.0) (2025-09-29)

### ⚠ BREAKING CHANGES

- env variable names and cookie keys have been updates, update the local `.env` file accordingly.

### Features ✨

- Add course info component and improve course UI ([9a31c69](https://github.com/glorecertificate/glore/commit/9a31c691389ab9025f1a97ebdd700d72cd1d1125))
- Enhance course management with improved UI ([859a2be](https://github.com/glorecertificate/glore/commit/859a2be7add96400072c58d043e27c5e62d9da38))
- Unify i18n and courses with new schema ([0875d62](https://github.com/glorecertificate/glore/commit/0875d62c6fed02dd59059a5f56a0aa7d9ef3e1b9))

### Fixes 🔧

- Update login validation to render inline errors ([5c745cd](https://github.com/glorecertificate/glore/commit/5c745cddc06994db71524228f4d51ae468ebb21a))

### CI 🤖

- **eslint-config:** Optimize ESLint typed rules and simplify restricted imports ([58d87d3](https://github.com/glorecertificate/glore/commit/58d87d317c2273c7165c4cc7aa7a5cfede8784ed))
- Optimize database deployment with conditional checks ([0b33e53](https://github.com/glorecertificate/glore/commit/0b33e53f52a068f53d9a795f3ac904f3f17fe7ad))
- Replace watch script with dev command ([35de654](https://github.com/glorecertificate/glore/commit/35de6543c3d3f1f096d712c4901de387e8961351))

### Other

- Fix deploy workflow ([ff3a0c4](https://github.com/glorecertificate/glore/commit/ff3a0c486c7e4bfac757a80a9151eb6b953d07ef))
- Manage per-course language preference with cookies ([1e9f4ab](https://github.com/glorecertificate/glore/commit/1e9f4aba9b8489c89da97818567841ee113e7be7))
- Refactor auth, env config and use shared UI ([47b4981](https://github.com/glorecertificate/glore/commit/47b4981a3a77f02b17c8dd80275e95de7c639146))
- Replace skills with courses in data model ([ec6a8e1](https://github.com/glorecertificate/glore/commit/ec6a8e1248b637d2d3f0adf368b70a6c217a1a8b))

## [0.4.14](https://github.com/glorecertificate/glore/compare/v0.4.13...v0.4.14) (2025-08-16)

### Build 📦

- **deps:** Bump dependencies to latest patch ([5c597fc](https://github.com/glorecertificate/glore/commit/5c597fcc744b82ecda419611bb5de988190ca723))

### Other

- Add health check API endpoint ([a8d038c](https://github.com/glorecertificate/glore/commit/a8d038c0d25d9be9ab05c907080c439b3b60a78c))
- Enhance course management with improved UI and new utilities ([b167890](https://github.com/glorecertificate/glore/commit/b1678902c208019bec31166cb4624422c5022fbf))
- Reorganize API modules ([c5949a2](https://github.com/glorecertificate/glore/commit/c5949a2ef3abd222a5a9817c13a2f111561e32c4))
- Replace `#rte` path alias with `[@rte](https://github.com/rte)` ([0ffc1db](https://github.com/glorecertificate/glore/commit/0ffc1db5f05b3df9da50738103aac8552e0acce5))

## [0.4.13](https://github.com/glorecertificate/glore/compare/v0.4.12...v0.4.13) (2025-08-09)

### CI 🤖

- Run type checks depending on the enviroment ([15f30a5](https://github.com/glorecertificate/glore/commit/15f30a5a6dd24d4a6ba8a04b8843c95d213c7fb8))

### Other

- Improve database configuration ([ac7f6bd](https://github.com/glorecertificate/glore/commit/ac7f6bd7be059d220edd43ee2890e6f079727ef5))
- Replace Snaplet seeding with custom implementation ([477c7a5](https://github.com/glorecertificate/glore/commit/477c7a5a0863979a528a3461962ad4a275d38dba))

## [0.4.12](https://github.com/glorecertificate/glore/compare/v0.4.11...v0.4.12) (2025-08-06)

### Features ✨

- Add rich text editor ([a5051c7](https://github.com/glorecertificate/glore/commit/a5051c76ef5e2e45cb34cdc6eae26195530acad3))
- Enhance rich text editor and improve AI integration ([d54c7f2](https://github.com/glorecertificate/glore/commit/d54c7f289390b8d156e90f11edc9beed9261ac78))

### CI 🤖

- Add custom editor chatmode ([b8fc9a0](https://github.com/glorecertificate/glore/commit/b8fc9a03e3d95f3dd6c31fd764b2d9d8847ad105))
- Refactor release configuration ([070beac](https://github.com/glorecertificate/glore/commit/070beac75d3adb4b3b8c13c3d8c381b101d3d650))

### Build 📦

- Bump Node.js version to 22.18.0 ([c141dad](https://github.com/glorecertificate/glore/commit/c141dade9d36e0d16c13d063760a9afa72c3680e))
- **deps:** Bump pnpm to 10.14.0 and all dependencies to latest version ([f9a2e2a](https://github.com/glorecertificate/glore/commit/f9a2e2a833f66addbab7e72ead58e0f27e4e1b44))

### Other

- **eslint-config:** Improve relative imports configuration ([bd95a56](https://github.com/glorecertificate/glore/commit/bd95a56d52a6eddd9549eb1df5ec9395b22090b2))
- Remove unused editor page ([0e70ea6](https://github.com/glorecertificate/glore/commit/0e70ea6dd208a214afb91b200b8043e8aecee03b))
- Restructure course components and improve localization ([512efe9](https://github.com/glorecertificate/glore/commit/512efe9413a030c3103094165c9cc08299aedcf3))
- Restructure translator types to allow raw strings ([bc21160](https://github.com/glorecertificate/glore/commit/bc2116092e89054b6c0b36c3f551d236c2065c36))
- Update UI component styling and type definitions ([6d4039a](https://github.com/glorecertificate/glore/commit/6d4039a5e38354d8ce5a9046f484aa31aecc4598))
- **utils:** Add debounce utility function ([dfeff2b](https://github.com/glorecertificate/glore/commit/dfeff2b8a430702655b846536b98714fca116592))

## [0.4.11](https://github.com/glorecertificate/glore/compare/v0.4.10...v0.4.11) (2025-07-17)

### Other

- Improve i18n system and course management ([258d596](https://github.com/glorecertificate/glore/commit/258d5962612711e65b20eb648f2da464a945d08a))
- Improve sidebar navigation and update translations ([a4022fe](https://github.com/glorecertificate/glore/commit/a4022fef2c3c692bbf4b959547e4874cc5c3170f))
- Remove Minimal Tiptap components and extensions ([f1dad16](https://github.com/glorecertificate/glore/commit/f1dad165523484dee77fed0192fee9715d210c21))
- Reorganize storage module and improve cookie handling ([45f7f96](https://github.com/glorecertificate/glore/commit/45f7f965f37f672edcf7abd68d35472c7ead8d0b))
- Standardize changelog format and update release configuration ([fcad2ce](https://github.com/glorecertificate/glore/commit/fcad2ce105133971693641dbd31451b4c830dba0))

## [0.4.10](https://github.com/glorecertificate/glore/compare/v0.4.9...v0.4.10) (2025-07-15)

### Features ✨

- Add multi-language course filtering and improved UI components ([efe0edb](https://github.com/glorecertificate/glore/commit/efe0edb20076b0eedc26ea9adf55e9811951a78a))

### CI 🤖

- Add commitlint fallback on failure ([a0b40aa](https://github.com/glorecertificate/glore/commit/a0b40aa23d6f5c9329a89ce2d5aeeb4a70b0616f))

### Build 📦

- Update pnpm and dependencies to latest versions ([5369192](https://github.com/glorecertificate/glore/commit/536919276276ed57058856e32dd91a79269eee34))

### Docs 📑

- Fix version number in changelog ([49f80db](https://github.com/glorecertificate/glore/commit/49f80db7b839c7b45cc39081fa879f981357f381))

### Other

- Replace next-intl with use-intl library ([8767627](https://github.com/glorecertificate/glore/commit/8767627dad4cdb644fd5bf7e0fe209c60d5967c6))

## [0.4.9](https://github.com/glorecertificate/glore/compare/v0.4.8...v0.4.9) (2025-07-11)

### Features ✨

- Improve auth forms UX and component styling ([b7375c0](https://github.com/glorecertificate/glore/commit/b7375c042f22ecc673003cf11808006a1e2154ee))

### Fixes 🔧

- Fix database user triggers ([2731ee0](https://github.com/glorecertificate/glore/commit/2731ee01a2eecb142b313e1034bdea8561a994dd))

### CI 🤖

- Add automated database migration workflow ([b42b936](https://github.com/glorecertificate/glore/commit/b42b93643b0fbc1ce400115814725f56bb66ab98))
- Add configurable issue tracking support to release config ([f2f83e1](https://github.com/glorecertificate/glore/commit/f2f83e16c086bb50e622ad7407914030e34df741))
- Add GitHub workflow for automated Notion releases ([409119f](https://github.com/glorecertificate/glore/commit/409119f5988462e72d4735d284ac79e4a11195c1))
- Add migration revert functionality and improve environment configuration ([e555c79](https://github.com/glorecertificate/glore/commit/e555c79416ba243123074ce01ec3f5a5089bb2a8))

### Build 📦

- Bump dependencies ([cd39342](https://github.com/glorecertificate/glore/commit/cd39342dabda16c77e78444061de8b836f0e3ddd))

### Other

- Add database and seed type generation to development script ([55be64b](https://github.com/glorecertificate/glore/commit/55be64becb8dfe29050957f2ab31a7ef28fce673))
- Add username trigger and rename assessment trigger ([e1b1c95](https://github.com/glorecertificate/glore/commit/e1b1c95860f0a919f3eab6f04f2ae4b311a3823e))
- Clean up environment variables and deployment configuration ([17edb17](https://github.com/glorecertificate/glore/commit/17edb174332863b3c25294a3bc19d7c0af2ee9c1))
- Consolidate environment configuration ([91fa716](https://github.com/glorecertificate/glore/commit/91fa716f092da2f8096e3d42c6be5d2105dbee09))
- Improve API client architecture for better modularity ([e09a71e](https://github.com/glorecertificate/glore/commit/e09a71e7a6b4f134f47e7daae113ac8cbf1c382b))
- Improve seed cache handling ([290f069](https://github.com/glorecertificate/glore/commit/290f06940eee4332706fd5ee025a2084d0f6fa91))
- Migrate seed data to Snaplet configuration ([856c13c](https://github.com/glorecertificate/glore/commit/856c13c88e79e94cfba64975c6e9072f97743136))
- Remove unnecessary turbo variables ([df3e3e8](https://github.com/glorecertificate/glore/commit/df3e3e8efcfcb1456296c829de8bf8b052982897))
- Simplify configuration and improve metadata handling ([b984359](https://github.com/glorecertificate/glore/commit/b984359458ef6e2755750c6e11344682792d8f68))
- Update database scripts and update docs ([fcf48f6](https://github.com/glorecertificate/glore/commit/fcf48f638faf8b58665c171bf4899d6b9b06e351))
- Update Next.js experimental configuration ([0640930](https://github.com/glorecertificate/glore/commit/0640930bb1b0573ada69281b018e52fd9616fc56))

## [0.4.8](https://github.com/glorecertificate/glore/compare/v0.4.7...v0.4.8) (2025-07-05)

### CI 🤖

- Add skip CI option to release config ([dc9ed0e](https://github.com/glorecertificate/glore/commit/dc9ed0e0cbbcd8306f7f83b93d7c47c3aa40dbf7))

### Other

- Add conditional experimental config based on environment ([493b449](https://github.com/glorecertificate/glore/commit/493b44926e00a9f8d519093da1de0e5a632df2f7))
- Improve changelog formatting and CI workflow ([a5320f3](https://github.com/glorecertificate/glore/commit/a5320f32769e01fa2e14eb5b06285fd3866f7c10))
- Move scripts from bin to scripts directory ([4d4a276](https://github.com/glorecertificate/glore/commit/4d4a2766acce4cf5f66fedcc03880e697c37c46c))

## [0.4.7](https://github.com/glorecertificate/glore/compare/v0.4.6...v0.4.7) (2025-07-05)

### Fixes 🔧

- Use correct typegen path and improve `db:dump` script ([21f9c56](https://github.com/glorecertificate/glore/commit/21f9c5619b9a42a92fd14f0af35cd3df9e8520b2))

### CI 🤖

- Merge workflows and replace release-it with semantic-release ([f0c1d35](https://github.com/glorecertificate/glore/commit/f0c1d35f89d8fed01ea02a6e3fddde494fab1eab))
- Refactor release workflow to use job outputs instead of tag triggers ([f2d14d8](https://github.com/glorecertificate/glore/commit/f2d14d855df01cb4df74da9e9f5ddf20123dfca1))
- Rollback semantic-release to release-it ([32df1ac](https://github.com/glorecertificate/glore/commit/32df1ac746a043654ae3081002b6c4736a409ef0))
- Use `update-version-in-files` plugin to bump versions on release ([5e93699](https://github.com/glorecertificate/glore/commit/5e93699c34761add99a06e501c0e4d40c7d56f00))

### Docs 📑

- Update README with new logo and styling ([0c89d51](https://github.com/glorecertificate/glore/commit/0c89d51dd95eeed9203b0028e36eb4a8d0e839a2))

### Other

- Improve database script configuration and environment handling ([dabbff2](https://github.com/glorecertificate/glore/commit/dabbff295ffe085055c4671eedf12784eb9acefc))
- Inline release-it config and remove internal package ([6c8463c](https://github.com/glorecertificate/glore/commit/6c8463c8fff1183cd39c4d4333a94457380e437d))
- Reorganize config packages structure ([d046ce5](https://github.com/glorecertificate/glore/commit/d046ce55101812bf77af61e136910c74b24fb02a))
