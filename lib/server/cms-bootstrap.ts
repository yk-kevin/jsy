import { ContentStatus, FeaturedNewsMode, ThumbnailMode, VideoVisibility } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { getYoutubeVideoId } from '@/lib/cms/helpers'

async function ensureCmsPageExtensionData() {
  const [video, servicePage, experiencePage, videoPage, faqPage, faqCount] = await Promise.all([
    prisma.videoContent.findFirst({
      where: {
        status: ContentStatus.PUBLISHED,
        visibility: VideoVisibility.PUBLIC,
      },
      orderBy: [{ isFeatured: 'desc' }, { sortOrder: 'asc' }],
    }),
    prisma.servicePageContent.findFirst({ select: { id: true } }),
    prisma.experiencePageContent.findFirst({ select: { id: true } }),
    prisma.videoPageSettings.findFirst({ select: { id: true } }),
    prisma.faqPageContent.findFirst({ select: { id: true } }),
    prisma.faqItem.count(),
  ])

  if (!servicePage) {
    await prisma.servicePageContent.create({
      data: {
        status: ContentStatus.PUBLISHED,
        heroKickerJa: 'サービス概要',
        heroTitleJa: '日本酒、郷土料理、動画体験までをひとつの箱に束ねた定期ギフトです。',
        heroSubtitleJa: '毎月のテーマに合わせた日本酒、料理提案、レシピカード、YouTube動画を組み合わせ、受け取った後の食卓まで案内します。',
        heroImageUrl: '/assets/home/box/box-sake.webp',
        shortIntroJa: '箱の中身だけでなく、なぜその酒か、どの料理と合わせるか、どの順番で楽しむかまでを設計するサービスです。',
        compositionTitleJa: 'サービスに含まれるもの',
        compositionLeadJa: '単なる詰め合わせではなく、味わう順番まで想像できる構成にしています。',
        compositionItems: [
          { label: '01', titleJa: '季節の日本酒', summaryJa: '地域性、味わい、造り手の背景が伝わる一本を中心に、月ごとのテーマを組み立てます。', imageUrl: '/assets/home/box/box-sake.webp' },
          { label: '02', titleJa: '郷土料理の提案', summaryJa: '日本酒に合わせたい地域の一皿を紹介し、家庭でも楽しみやすい食体験につなげます。', imageUrl: '/assets/home/box/box-food.webp' },
          { label: '03', titleJa: 'レシピカード', summaryJa: '材料、手順、味わいのポイントを紙で同梱し、贈り物として手元に残る情報にします。', imageUrl: '/assets/home/box/box-recipe-card.webp' },
          { label: '04', titleJa: 'YouTube動画導線', summaryJa: 'QRコードから料理動画につながり、作り方や盛り付けを迷わず確認できます。', imageUrl: '/assets/home/hero/hero-video-thumbnail.webp' },
        ],
        flowTitleJa: '体験の流れ',
        flowLeadJa: '受け取った日から食卓で楽しむまで、迷わず進める導線を用意します。',
        flowSteps: [
          { step: '01', titleJa: 'テーマを確認する', summaryJa: '箱を開けて、今月の地域や酒の背景を把握します。' },
          { step: '02', titleJa: 'レシピカードを見る', summaryJa: '料理名、材料、手順、QRコードを確認します。' },
          { step: '03', titleJa: '動画で補足を見る', summaryJa: '作り方や盛り付けをYouTubeで確認します。' },
          { step: '04', titleJa: '食卓で完成させる', summaryJa: '料理、日本酒、会話まで含めて体験を楽しみます。' },
        ],
        mechanismTitleJa: '継続利用の不安を減らす設計',
        mechanismLeadJa: '初期段階では決済や配送管理を実装せず、公開サイト上で運用イメージを明確に説明します。',
        mechanismItems: [
          { titleJa: '配送頻度', summaryJa: '月1回のテーマ配送を前提として説明します。' },
          { titleJa: 'スキップ相談', summaryJa: '予定が合わない月は相談できる前提として案内します。' },
          { titleJa: '解約案内', summaryJa: '正式な条件確定後にFAQとサービスページで明記します。' },
        ],
        ctaTitleJa: 'まずは体験の全体像をご確認ください。',
        ctaDescriptionJa: '動画やレシピカードを含めた流れを見てから、用途に合わせてお問い合わせください。',
        primaryCtaLabelJa: '動画とレシピを見る',
        primaryCtaHref: '/videos',
        secondaryCtaLabelJa: 'お問い合わせ',
        secondaryCtaHref: '/contact',
      },
    })
  }

  if (!experiencePage) {
    await prisma.experiencePageContent.create({
      data: {
        status: ContentStatus.PUBLISHED,
        heroKickerJa: 'EXPERIENCE',
        heroTitleJa: '箱、レシピカード、QR、動画がひとつの体験になる流れを紹介します。',
        heroSubtitleJa: '受け取った後の動きが自然に続くよう、開封から料理、視聴、ペアリングまでを一連の導線として設計します。',
        heroImageUrl: '/assets/home/hero/hero-main.webp',
        shortIntroJa: '贈られた方が迷わず楽しめるように、物品とデジタルコンテンツを一つのストーリーとしてつなぎます。',
        unboxingTitleJa: '開封体験',
        unboxingLeadJa: '箱を開けた瞬間に、今月のテーマと楽しみ方が伝わる構成にします。',
        unboxingItems: [{ titleJa: 'テーマカード', summaryJa: '地域、酒、料理の背景を短く紹介します。' }, { titleJa: '主役の日本酒', summaryJa: '味わいと造り手の背景を伝えます。' }],
        recipeCardTitleJa: 'レシピカード',
        recipeCardLeadJa: '紙のカードで手順を残し、QRから動画へ自然につなげます。',
        recipeCardItems: [{ titleJa: '材料と手順', summaryJa: '家庭で再現しやすい粒度で整理します。' }, { titleJa: 'QR導線', summaryJa: '動画で補足が必要な部分へ誘導します。' }],
        videoLinkTitleJa: '動画連動',
        videoLinkLeadJa: 'YouTube動画で盛り付け、ペアリング、食べ方を補足します。',
        videoLinkItems: [{ titleJa: 'ページ内再生', summaryJa: '動画ページでそのまま視聴できます。' }, { titleJa: '詳細ページ', summaryJa: 'レシピや関連箱の深掘りを補足します。' }],
        pairingTitleJa: 'ペアリング',
        pairingLeadJa: '酒と料理がなぜ合うかを短く伝え、体験の納得感を高めます。',
        pairingItems: [{ titleJa: '味わいの接点', summaryJa: '酸味、旨味、香りのつながりを説明します。' }, { titleJa: '食卓での会話', summaryJa: '贈り物として記憶に残る話題を用意します。' }],
        cultureTitleJa: '地域の物語',
        cultureLeadJa: '料理や酒蔵の背景を知ることで、小さな旅のような余韻を残します。',
        cultureItems: [{ titleJa: '地域性', summaryJa: '土地の食文化を短い文脈で紹介します。' }, { titleJa: '造り手', summaryJa: '酒蔵や生産者への興味につなげます。' }],
        ctaTitleJa: '体験を動画で確認する',
        ctaDescriptionJa: '公開中の動画から、箱の楽しみ方とレシピ導線をご覧いただけます。',
        primaryCtaLabelJa: '動画を見る',
        primaryCtaHref: '/videos',
        secondaryCtaLabelJa: 'サービスを見る',
        secondaryCtaHref: '/service',
      },
    })
  }

  if (!videoPage) {
    await prisma.videoPageSettings.create({
      data: {
        status: ContentStatus.PUBLISHED,
        heroKickerJa: 'VIDEO / RECIPE',
        heroTitleJa: '動画とレシピで、ギフトボックス体験を食卓まで案内します。',
        heroDescriptionJa: '月度推薦動画を起点に、公開中の料理動画と関連レシピをページ内で確認できます。',
        featuredSectionTitleJa: '今月のおすすめ動画',
        featuredSectionDescriptionJa: '最初に見てほしい一本を月度ごとに設定します。',
        listSectionTitleJa: '公開中の動画',
        listSectionDescriptionJa: '料理、ペアリング、地域の物語を動画ごとに確認できます。',
        recipeSectionTitleJa: '関連レシピ',
        recipeSectionDescriptionJa: '選択中の動画に紐づくレシピを表示します。',
        bottomPrimaryCtaLabelJa: '会員登録',
        bottomPrimaryCtaHref: '/register',
        bottomSecondaryCtaLabelJa: 'お問い合わせ',
        bottomSecondaryCtaHref: '/contact',
        featuredVideoId: video?.id,
      },
    })
  }

  if (!faqPage) {
    await prisma.faqPageContent.create({
      data: {
        status: ContentStatus.PUBLISHED,
        heroKickerJa: 'FAQ',
        heroTitleJa: 'よくある質問',
        heroDescriptionJa: '配送、スキップ、動画、ギフト利用など、検討時に気になる点をまとめています。',
        categoryNavTitleJa: 'カテゴリ',
        listTitleJa: '質問一覧',
        listDescriptionJa: '内容は運用ルールの確定に合わせて更新します。',
        homeSectionKickerJa: 'FAQ',
        homeSectionTitleJa: 'よくある質問',
        homeSectionDescriptionJa: '検討時に多い質問を抜粋しています。',
      },
    })
  }

  if (faqCount === 0) {
    await prisma.faqItem.createMany({
      data: [
        { questionJa: 'どのくらいの頻度で届きますか？', answerJa: '現在の表示では月1回のテーマ配送を前提にしています。正式な頻度は運用ルール確定後に更新します。', category: 'delivery', status: ContentStatus.PUBLISHED, sortOrder: 1, featured: true, showOnHome: true },
        { questionJa: 'スキップや休止はできますか？', answerJa: 'MVPでは手続き機能までは実装せず、相談可能な運用方針として案内します。', category: 'subscription', status: ContentStatus.PUBLISHED, sortOrder: 2, featured: true, showOnHome: true },
        { questionJa: '動画は会員限定になりますか？', answerJa: 'MVPでは公開動画として表示します。将来、会員限定動画へ拡張しやすい構成にしています。', category: 'video', status: ContentStatus.PUBLISHED, sortOrder: 3, featured: true, showOnHome: true },
        { questionJa: 'ギフト用途にも対応できますか？', answerJa: 'はい。個人ギフトや法人利用の相談導線を初期版から用意します。', category: 'gift', status: ContentStatus.PUBLISHED, sortOrder: 4, featured: false, showOnHome: true },
      ],
    })
  }
}

export async function ensureCmsBootstrapData() {
  const existing = await prisma.homeSettings.findFirst({
    select: {
      id: true,
    },
  })

  if (existing) {
    await ensureCmsPageExtensionData()
    return existing.id
  }

  const youtubeUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  const youtubeVideoId = getYoutubeVideoId(youtubeUrl)

  const result = await prisma.$transaction(async (tx) => {
    const concept = await tx.concept.create({
      data: {
        internalName: 'phase1-default-concept',
        titleJa: '単なる商品ではなく、食卓の体験を編集して届けるサービスです。',
        titleZhCn: '不是单纯寄送商品，而是把一段餐桌体验整理好再送到用户手里。',
        subtitleJa: 'ギフトボックス・レシピカード・動画をひとつの導線でつなぎます。',
        subtitleZhCn: '把礼盒、食谱卡与视频串成一个完整导线。',
        bodyJa:
          '箱の中身を見せるだけではなく、なぜこの酒なのか、なぜこの料理なのか、QR の先で何が見られるのかまでを一つの体験として説明します。',
        bodyZhCn:
          '不是只展示盒子里有什么，而是把为什么是这款酒、为什么是这道料理、扫码后会看到什么，全部讲成一个完整体验。',
        bullet1Ja: '日本酒の背景が短く理解できる',
        bullet1ZhCn: '能快速理解日本酒与产地背景',
        bullet1BodyJa: '産地、蔵元、味わいの背景を短い導入で伝え、箱を開ける前から期待をつくります。',
        bullet1BodyZhCn: '用简短内容说明产地、酒造与风味背景，让用户在开盒前就产生期待。',
        bullet2Ja: '料理との合わせ方がわかる',
        bullet2ZhCn: '能看懂料理与酒的搭配关系',
        bullet2BodyJa: '同梱する料理やレシピカードと日本酒の相性を整理し、食卓で迷わず楽しめる状態にします。',
        bullet2BodyZhCn: '把随盒料理、食谱卡与日本酒的搭配关系整理清楚，让用户上桌时更容易享受。',
        bullet3Ja: '動画で行動のハードルを下げる',
        bullet3ZhCn: '通过视频降低体验门槛',
        bullet3BodyJa: 'QR や YouTube から調理、盛り付け、飲み方を確認でき、体験の入口を軽くします。',
        bullet3BodyZhCn: '通过 QR 或 YouTube 查看做法、摆盘和饮用方式，降低开始体验的门槛。',
        ctaLabelJa: '体験の流れを見る',
        ctaLabelZhCn: '查看体验流程',
        ctaLink: '/experience',
        status: ContentStatus.PUBLISHED,
      },
    })

    const sake = await tx.sake.create({
      data: {
        slug: 'niigata-junmai-demo',
        nameJa: '新潟の淡麗純米酒',
        nameZhCn: '新潟淡丽纯米酒',
        breweryNameJa: '新潟・雪見酒造',
        breweryNameZhCn: '新潟雪见酒造',
        regionNameJa: '新潟',
        regionNameZhCn: '新潟',
        typeLabelJa: '純米酒',
        typeLabelZhCn: '纯米酒',
        flavorNotesJa: '軽やかな旨味と、すっと切れる後味。',
        flavorNotesZhCn: '口感轻盈，回味干净。',
        pairingNotesJa: '発酵系の料理や、やさしい塩味の一皿と相性が良いです。',
        pairingNotesZhCn: '适合搭配发酵系料理与清淡咸味菜品。',
        descriptionJa:
          '月ごとのテーマを代表する一本として、地域性と飲みやすさのバランスが伝わる日本酒の見本データです。',
        descriptionZhCn: '作为月度主题代表酒款的演示数据，用来说明地域性与易饮性的平衡。',
        imageUrl: '/assets/home/box/box-sake.webp',
        status: ContentStatus.PUBLISHED,
      },
    })

    const video = await tx.videoContent.create({
      data: {
        slug: 'niigata-pairing-intro',
        titleJa: '新潟の発酵料理と日本酒をつなぐ体験動画',
        titleZhCn: '把新潟发酵料理与日本酒串起来的体验视频',
        summaryJa: '箱を開けた後に、料理・盛り付け・合わせ方を迷わず進めるための導線です。',
        summaryZhCn: '帮助用户在开箱后顺着料理、摆盘和搭配走下去的导线视频。',
        bodyJa:
          'この動画では、同梱のレシピカードを見ながら料理の段取り、日本酒との合わせ方、食卓での楽しみ方を一つの流れで説明します。',
        bodyZhCn:
          '这支视频会结合随盒食谱卡，按顺序说明料理步骤、日本酒搭配方式以及在餐桌上的体验节奏。',
        youtubeUrl,
        youtubeVideoId,
        thumbnailMode: ThumbnailMode.CUSTOM_URL,
        thumbnailUrl: '/assets/home/hero/hero-video-thumbnail.webp',
        ctaLabelJa: '動画とレシピを見る',
        ctaLabelZhCn: '查看视频与食谱',
        ctaHref: '/videos/niigata-pairing-intro',
        pairingNotesJa: '淡麗な酒質を活かして、やさしい旨味の料理と合わせます。',
        pairingNotesZhCn: '利用清爽酒体，搭配温和鲜味料理。',
        storyThemeJa: '新潟の発酵文化と食卓のやさしい時間',
        storyThemeZhCn: '新潟发酵文化与温和的餐桌时光',
        qrGuidanceJa: 'レシピカードの QR から動画詳細ページへ進み、YouTube を再生してください。',
        qrGuidanceZhCn: '从食谱卡的 QR 进入视频详情页后再播放 YouTube。',
        visibility: VideoVisibility.PUBLIC,
        status: ContentStatus.PUBLISHED,
        isFeatured: true,
        sortOrder: 1,
        publishedAt: new Date(),
      },
    })

    const recipe = await tx.recipeCard.create({
      data: {
        slug: 'koji-zuke-plate',
        titleJa: '麹漬けの小鉢と晩酌プレート',
        titleZhCn: '麹渍小菜与晚酌拼盘',
        summaryJa: '同梱のカードを見ながら、少ない工程で食卓の形を整えられるレシピカードです。',
        summaryZhCn: '一张随盒食谱卡，帮助用户用少量步骤整理出一张完整餐桌。',
        descriptionJa:
          '材料、盛り付け、動画導線を一枚のカードにまとめ、初めてでも迷わず体験が進むようにします。',
        descriptionZhCn: '把材料、摆盘和视频导线整理在一张卡上，让初次体验也能顺着往下走。',
        coverImageUrl: '/assets/home/box/box-recipe-card.webp',
        dishNameJa: '麹漬けの小鉢',
        dishNameZhCn: '麹渍小菜',
        regionNameJa: '新潟',
        regionNameZhCn: '新潟',
        qrLabelJa: 'QR から動画へ',
        qrLabelZhCn: '扫码进入视频',
        status: ContentStatus.PUBLISHED,
        primaryVideoId: video.id,
      },
    })

    const box = await tx.box.create({
      data: {
        slug: 'niigata-fermentation-box',
        titleJa: '新潟発酵晩酌ボックス',
        titleZhCn: '新潟发酵晚酌礼盒',
        shortTitleJa: '新潟ボックス',
        shortTitleZhCn: '新潟礼盒',
        issueLabelJa: '今月のテーマ',
        issueLabelZhCn: '本月主题',
        themeLabelJa: '新潟の発酵文化',
        themeLabelZhCn: '新潟发酵文化',
        summaryJa: '日本酒・発酵料理・レシピカード・動画をひとつの体験として届ける月替わりギフトボックスです。',
        summaryZhCn: '把日本酒、发酵料理、食谱卡与视频整合成一套体验的月度礼盒。',
        descriptionJa:
          '単に箱を開けて終わりではなく、レシピカードの QR から動画詳細へ進み、料理とペアリングをその日のうちに体験できるように設計しています。',
        descriptionZhCn:
          '不是开箱就结束，而是让用户顺着食谱卡上的 QR 进入视频详情，再在当天完成料理与搭配体验。',
        coverImageUrl: '/assets/home/box/box-food.webp',
        heroImageUrl: '/assets/home/hero/hero-main.webp',
        regionNameJa: '新潟',
        regionNameZhCn: '新潟',
        status: ContentStatus.PUBLISHED,
        availableFrom: new Date('2026-04-01T00:00:00.000Z'),
      },
    })

    await tx.boxHomeOverride.create({
      data: {
        boxId: box.id,
        homeBadgeJa: 'MONTHLY THEME',
        homeBadgeZhCn: 'MONTHLY THEME',
        homeTitleJa: '今月は、新潟の発酵文化を味わう体験ボックスを主役にします。',
        homeTitleZhCn: '本月主推新潟发酵文化体验礼盒。',
        homeSubtitleJa: 'ギフトボックスの中身だけでなく、受け取った後の流れまで説明できる主役コンテンツです。',
        homeSubtitleZhCn: '不仅展示礼盒内容，也展示收到后的完整体验流程。',
        homeSummaryJa:
          '主役の日本酒、料理提案、レシピカード、動画導線をひとまとまりで見せることで、このサービスが売っているのは体験そのものだと伝えます。',
        homeSummaryZhCn:
          '把主推酒、料理提案、食谱卡与视频导线一起展示，让用户理解这里卖的是一套体验，而不只是商品。',
        primaryCtaLabelJa: 'ギフトボックスの詳細を見る',
        primaryCtaLabelZhCn: '查看礼盒详情',
        primaryCtaLink: '/boxes/niigata-fermentation-box',
        secondaryCtaLabelJa: '動画を見る',
        secondaryCtaLabelZhCn: '查看视频',
        secondaryCtaLink: '/videos/niigata-pairing-intro',
      },
    })

    await tx.boxSake.create({
      data: {
        boxId: box.id,
        sakeId: sake.id,
        isPrimary: true,
        sortOrder: 1,
      },
    })

    await tx.boxRecipe.create({
      data: {
        boxId: box.id,
        recipeId: recipe.id,
        sortOrder: 1,
      },
    })

    await tx.boxVideo.create({
      data: {
        boxId: box.id,
        videoId: video.id,
        isPrimary: true,
        sortOrder: 1,
      },
    })

    const news1 = await tx.news.create({
      data: {
        slug: 'phase1-cms-launch',
        titleJa: 'コンテンツ更新に対応した運営導線を整備中です。',
        titleZhCn: '正在建设可持续更新内容的运营导线。',
        summaryJa: 'ギフトボックス・レシピカード・動画を一体で差し替えられる CMS Phase 1 を準備しています。',
        summaryZhCn: '正在准备一套能统一替换礼盒、食谱卡和视频的 CMS Phase 1。',
        bodyJa:
          '今後は月替わりテーマごとに、前台の主役ギフトボックスや動画導線を運営側で更新できるようにします。',
        bodyZhCn: '后续将让运营人员按月度主题在后台切换前台主推礼盒与视频导线。',
        coverImageUrl: '/assets/home/hero/hero-main.webp',
        categoryJa: 'お知らせ',
        categoryZhCn: '资讯',
        status: ContentStatus.PUBLISHED,
        publishedAt: new Date('2026-04-23T00:00:00.000Z'),
        sortOrder: 1,
      },
    })

    const news2 = await tx.news.create({
      data: {
        slug: 'phase1-video-loop',
        titleJa: '動画導線を体験価値の中心として見直しています。',
        titleZhCn: '正在把视频导线重新定义为体验价值中心。',
        summaryJa: '動画は飾りではなく、レシピカードとギフトボックスの価値をつなぐ重要な導線です。',
        summaryZhCn: '视频不再只是摆设，而是连接食谱卡与礼盒价值的关键导线。',
        bodyJa:
          'ギフトボックスを受け取った後の行動を具体的に進められるように、動画詳細ページと QR 導線を強化します。',
        bodyZhCn: '为了让用户收到礼盒后顺着往下体验，我们会强化视频详情页与 QR 导线。',
        coverImageUrl: '/assets/home/hero/hero-video-thumbnail.webp',
        categoryJa: '動画企画',
        categoryZhCn: '视频企划',
        status: ContentStatus.PUBLISHED,
        publishedAt: new Date('2026-04-23T00:00:00.000Z'),
        sortOrder: 2,
      },
    })

    const news3 = await tx.news.create({
      data: {
        slug: 'phase1-gifting-scenes',
        titleJa: '個人ギフトと法人相談の両方を見据えた導線にします。',
        titleZhCn: '同时覆盖个人送礼与企业咨询导线。',
        summaryJa: '体験型ギフトとしての魅力を、個人利用と法人利用の両方に伝えます。',
        summaryZhCn: '以体验型礼赠为核心，同时向个人与企业用户表达价值。',
        bodyJa:
          'お問い合わせやニュースレター導線を残しながら、まずは月替わり体験の魅力を前台で明確にします。',
        bodyZhCn: '在保留咨询和 newsletter 导线的同时，先把月度体验主题的价值讲清楚。',
        coverImageUrl: '/assets/home/box/box-food.webp',
        categoryJa: 'ギフト利用',
        categoryZhCn: '礼赠场景',
        status: ContentStatus.PUBLISHED,
        publishedAt: new Date('2026-04-23T00:00:00.000Z'),
        sortOrder: 3,
      },
    })

    const homeSettings = await tx.homeSettings.create({
      data: {
        heroKickerJa: '日本酒と地域料理を、毎月の食卓体験へ。',
        heroKickerZhCn: '把日本酒与地方料理，变成每个月的餐桌体验。',
        heroTitleJa: 'ギフトボックスの中身ではなく、その先の時間まで届けるサイトへ。',
        heroTitleZhCn: '网站卖的不是盒子本身，而是盒子之后的一段体验。',
        heroDescriptionJa:
          '主役は、ギフトボックス・レシピカード・QR・YouTube を一つの導線でつなぐことです。月替わりのテーマが届いたその日から、食卓の体験が始まります。',
        heroDescriptionZhCn:
          '核心是把礼盒、食谱卡、QR 与 YouTube 串成一个导线，让用户从收到礼盒的那天起就开始体验。',
        heroPrimaryCtaLabelJa: 'サービスを見る',
        heroPrimaryCtaLabelZhCn: '查看服务',
        heroPrimaryCtaHref: '/service',
        heroSecondaryCtaLabelJa: 'お問い合わせ',
        heroSecondaryCtaLabelZhCn: '联系咨询',
        heroSecondaryCtaHref: '/contact',
        heroNoticeJa: '20歳未満の方への酒類販売は行いません。',
        heroNoticeZhCn: '不向未满 20 岁用户销售酒类。',
        heroStat1ValueJa: '毎月1回',
        heroStat1ValueZhCn: '每月1次',
        heroStat1LabelJa: 'テーマ体験配送',
        heroStat1LabelZhCn: '主题体验配送',
        heroStat2ValueJa: 'QR 動画',
        heroStat2ValueZhCn: 'QR 视频',
        heroStat2LabelJa: 'レシピ導線',
        heroStat2LabelZhCn: '食谱导线',
        heroStat3ValueJa: '体験設計',
        heroStat3ValueZhCn: '体验设计',
        heroStat3LabelJa: 'ギフト価値',
        heroStat3LabelZhCn: '礼赠价值',
        featuredVideoKickerJa: 'VIDEO / RECIPE',
        featuredVideoKickerZhCn: 'VIDEO / RECIPE',
        featuredVideoTitleJa: '動画は飾りではなく、ギフトボックス体験を完成させる導線です。',
        featuredVideoTitleZhCn: '视频不是摆设，而是完成礼盒体验的导线。',
        featuredVideoDescriptionJa:
          'レシピカードの QR から動画詳細ページへ進み、その先で YouTube を再生することで、料理・盛り付け・ペアリングまで自然にたどれます。',
        featuredVideoDescriptionZhCn:
          '从食谱卡的 QR 进入视频详情页，再播放 YouTube，就能自然顺着料理、摆盘与搭配走下去。',
        featuredVideoCtaLabelJa: '動画詳細へ',
        featuredVideoCtaLabelZhCn: '前往视频详情',
        featuredVideoCtaHref: '/videos/niigata-pairing-intro',
        finalCtaKickerJa: 'CONTACT',
        finalCtaKickerZhCn: 'CONTACT',
        finalCtaTitleJa: 'まずは主役のギフトボックス体験を見て、用途に合わせてご相談ください。',
        finalCtaTitleZhCn: '先查看主推礼盒体验，再按用途咨询。',
        finalCtaDescriptionJa:
          '個人ギフト、法人利用、動画連動、会員導線の整備まで、今後の展開を見据えてご相談いただけます。',
        finalCtaDescriptionZhCn:
          '无论是个人礼赠、企业用途、视频联动还是会员导线建设，都可以在此基础上继续扩展。',
        finalPrimaryCtaLabelJa: 'ギフトボックスを見る',
        finalPrimaryCtaLabelZhCn: '查看礼盒',
        finalPrimaryCtaHref: '/boxes/niigata-fermentation-box',
        finalSecondaryCtaLabelJa: 'お問い合わせ',
        finalSecondaryCtaLabelZhCn: '联系咨询',
        finalSecondaryCtaHref: '/contact',
        featuredNewsMode: FeaturedNewsMode.MANUAL,
        activeConceptId: concept.id,
        featuredBoxId: box.id,
        featuredVideoId: video.id,
      },
    })

    await tx.homeFeaturedNews.createMany({
      data: [
        { homeSettingsId: homeSettings.id, newsId: news1.id, sortOrder: 1 },
        { homeSettingsId: homeSettings.id, newsId: news2.id, sortOrder: 2 },
        { homeSettingsId: homeSettings.id, newsId: news3.id, sortOrder: 3 },
      ],
    })

    await tx.homeRecommendedBox.create({
      data: {
        homeSettingsId: homeSettings.id,
        boxId: box.id,
        sortOrder: 1,
      },
    })

    return homeSettings.id
  })

  await ensureCmsPageExtensionData()

  return result
}
