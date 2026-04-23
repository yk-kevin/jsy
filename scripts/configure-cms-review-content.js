const {
  PrismaClient,
  ContentStatus,
  FeaturedNewsMode,
  ThumbnailMode,
  VideoVisibility,
} = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const concept = await prisma.concept.findFirst({ where: { internalName: 'phase1-default-concept' } });
  const box = await prisma.box.findFirst({ where: { slug: 'niigata-fermentation-box' } });
  const sake = await prisma.sake.findFirst({ where: { slug: 'niigata-junmai-demo' } });
  const recipe = await prisma.recipeCard.findFirst({ where: { slug: 'koji-zuke-plate' } });
  const video = await prisma.videoContent.findFirst({ where: { slug: 'niigata-pairing-intro' } });
  const home = await prisma.homeSettings.findFirst();
  const servicePage = await prisma.servicePageContent.findFirst();
  const experiencePage = await prisma.experiencePageContent.findFirst();
  const videoPage = await prisma.videoPageSettings.findFirst();
  const faqPage = await prisma.faqPageContent.findFirst();

  if (!concept || !box || !sake || !recipe || !video || !home || !servicePage || !experiencePage || !videoPage || !faqPage) {
    throw new Error('必要な初期レコードが不足しています。');
  }

  await prisma.$transaction(async (tx) => {
    await tx.concept.update({
      where: { id: concept.id },
      data: {
        titleJa: '贈り物を、届いた後まで続く食卓体験として設計するサービスです。',
        titleZhCn: '这项服务把礼盒设计成从开箱到上桌都连贯完整的餐桌体验。',
        subtitleJa: '日本酒、郷土料理、レシピカード、動画を一つの導線に束ねます。',
        subtitleZhCn: '把清酒、地方料理、食谱卡和视频串成一条清晰的体验动线。',
        bodyJa:
          '箱の中身を見せるだけでなく、なぜこの酒なのか、どの料理と合わせるのか、どんな順番で楽しむのかまでを整えて届けます。贈る側にも受け取る側にも、迷いの少ない体験をつくることがこのサービスの価値です。',
        bodyZhCn:
          '它不只是展示礼盒里装了什么，还会把为什么选这支酒、适合搭配什么料理、应该按什么顺序享用，一并整理好再交到收礼人手上。无论是送礼的人还是收到礼物的人，都能更轻松地进入状态，这正是这项服务的价值。',
        bullet1Ja: '月ごとのテーマで日本酒と料理の相性がわかる',
        bullet1ZhCn: '每个月用一个主题讲清楚清酒与料理的搭配关系',
        bullet1BodyJa: '毎月の地域や味わいのテーマを軸に、なぜその酒と料理を合わせるのかを短く伝えます。',
        bullet1BodyZhCn: '每个月围绕一个地域或风味主题，简洁说明为什么这款酒适合搭配这些料理。',
        bullet2Ja: 'QRから動画へつながり、調理や盛り付けを迷わない',
        bullet2ZhCn: '从 QR 进入视频，做法和摆盘都更容易上手',
        bullet2BodyJa: '箱を開けたあとに QR から動画へ進めるため、調理、盛り付け、飲み方まで確認できます。',
        bullet2BodyZhCn: '开盒后可以通过 QR 进入视频，确认做法、摆盘和饮用方式。',
        bullet3Ja: 'ギフトとして話題が生まれやすい体験設計',
        bullet3ZhCn: '以礼盒体验为核心，更容易自然带出送礼话题',
        bullet3BodyJa: '贈る人にも受け取る人にも、酒、料理、動画をきっかけに会話が生まれる構成にしています。',
        bullet3BodyZhCn: '无论送礼还是收礼，都能通过酒、料理和视频自然产生交流话题。',
        ctaLabelJa: '体験の流れを見る',
        ctaLabelZhCn: '查看体验流程',
        ctaLink: '/experience',
        status: ContentStatus.PUBLISHED,
      },
    });

    await tx.sake.update({
      where: { id: sake.id },
      data: {
        nameJa: '新潟地酒 純米セレクト',
        nameZhCn: '新潟地酒纯米精选',
        breweryNameJa: '新潟地酒蔵元セレクト',
        breweryNameZhCn: '新潟地酒藏精选',
        regionNameJa: '新潟',
        regionNameZhCn: '新潟',
        typeLabelJa: '純米酒',
        typeLabelZhCn: '纯米酒',
        flavorNotesJa: '新潟酒らしい軽やかな口当たりと、米の旨みがやさしく切れる後味。',
        flavorNotesZhCn: '入口有新潟清酒常见的轻快感，米香干净，收尾利落。',
        pairingNotesJa: '麹や味噌の旨みを持つ小皿料理、白身魚、塩味を抑えた前菜と相性が良い一本です。',
        pairingNotesZhCn: '适合搭配带有麹、味噌等发酵鲜味的小菜，也能和白身鱼、轻盐味前菜自然衔接。',
        descriptionJa:
          '今月の主役は、米どころ新潟の水と気候が生む端正な飲み口です。発酵小皿と合わせても重くならず、贈り物として受け取った人が最初の一杯に入りやすいバランスを重視しています。',
        descriptionZhCn:
          '本月主角围绕新潟地酒展开：米、水、雪国气候带来的清爽轮廓，是这套礼盒的风味起点。它和发酵小菜搭在一起不会显得厚重，作为送礼场景里的第一杯也足够亲切。',
        imageUrl: '/assets/home/box/box-sake.webp',
        status: ContentStatus.PUBLISHED,
      },
    });

    await tx.videoContent.update({
      where: { id: video.id },
      data: {
        titleJa: '新潟清酒の背景から、今月のペアリングを読み解く導入動画',
        titleZhCn: '从新潟清酒的风土切入，带你读懂本月搭配主题的导览视频',
        summaryJa: '今月の主推しとして、新潟の酒どころらしさを先に知り、ギフト体験全体の温度感を合わせるための一本です。',
        summaryZhCn: '这支视频作为本月主推内容，先带用户理解新潟清酒的地域气质，再进入礼盒里的搭配与料理语境。',
        bodyJa:
          '今月のレビューでは、細かな調理手順を見せる前に、新潟という土地がなぜ清酒の主産地なのか、米・水・気候・蔵の背景から空気感を共有します。レシピや小皿提案に入る前段として視聴してもらうことで、ボックス全体のストーリーがより自然に伝わる構成です。',
        bodyZhCn:
          '这支视频不是单纯的做菜演示，而是作为本月评审内容的入口，先把“为什么这次选新潟”讲清楚。用户会先看到米、水、气候和酒藏文化如何塑造新潟清酒，再回到礼盒里的搭配提案，整体体验会更完整。',
        youtubeUrl: 'https://www.youtube.com/watch?v=oYKdUlLDuMk',
        youtubeVideoId: 'oYKdUlLDuMk',
        thumbnailMode: ThumbnailMode.CUSTOM_URL,
        thumbnailUrl: '/assets/home/hero/hero-video-thumbnail.webp',
        ctaLabelJa: '今月の主推し動画を見る',
        ctaLabelZhCn: '查看本月主推视频',
        ctaHref: '/videos/niigata-pairing-intro',
        pairingNotesJa: '軽快で端正な新潟酒の輪郭を先に知ることで、発酵小皿や郷土料理との合わせ方に説得力が出ます。',
        pairingNotesZhCn: '先理解新潟清酒清爽、利落又讲究平衡的风格，再去看发酵小菜和地方料理的搭配，会更容易建立判断。',
        storyThemeJa: '新潟の酒どころとしての奥行きと、ギフト体験へつなぐ最初の一杯',
        storyThemeZhCn: '从“清酒之乡”新潟出发，把风土故事自然带进礼盒体验',
        qrGuidanceJa: 'レシピカードのQRからページを開き、まず今月の主推し動画として再生してください。',
        qrGuidanceZhCn: '可先从食谱卡上的 QR 进入页面，把这支视频当作本月主题的导入来观看。',
        visibility: VideoVisibility.PUBLIC,
        status: ContentStatus.PUBLISHED,
        isFeatured: true,
        sortOrder: 1,
        publishedAt: new Date('2026-04-23T08:00:00.000Z'),
      },
    });

    await tx.recipeCard.update({
      where: { id: recipe.id },
      data: {
        titleJa: '麹漬け小皿プレート',
        titleZhCn: '麹渍风味小碟拼盘',
        summaryJa: '少ない工程で整えられる、晩酌向けの小皿レシピカードです。',
        summaryZhCn: '这是一张适合佐酒场景、步骤不多也容易复现的小碟食谱卡。',
        descriptionJa:
          '材料、盛り付け、動画への導線を一枚にまとめ、初めてでも流れが追いやすいカードにしています。箱を受け取ったその日に再現しやすい、手数の少ない構成です。',
        descriptionZhCn:
          '卡片把食材、摆盘重点和视频入口放在同一页里，即使第一次接触也能顺着做下来。整体步骤控制得比较轻，收到礼盒当天就能尝试复现。',
        dishNameJa: '麹漬け小皿',
        dishNameZhCn: '麹渍小菜',
        regionNameJa: '新潟',
        regionNameZhCn: '新潟',
        qrLabelJa: 'QRから動画へ',
        qrLabelZhCn: '扫码看视频',
        coverImageUrl: '/assets/home/box/box-recipe-card.webp',
        primaryVideoId: video.id,
        status: ContentStatus.PUBLISHED,
      },
    });

    await tx.box.update({
      where: { id: box.id },
      data: {
        titleJa: '新潟 発酵の晩酌ボックス',
        titleZhCn: '新潟清酒与发酵佐酒礼盒',
        shortTitleJa: '新潟ボックス',
        shortTitleZhCn: '新潟礼盒',
        issueLabelJa: '今月のテーマ',
        issueLabelZhCn: '本月主题',
        themeLabelJa: '新潟の発酵文化',
        themeLabelZhCn: '新潟的发酵饮食文化',
        summaryJa: '日本酒、発酵小皿、レシピカード、動画をひとつの流れで楽しめる月替わりギフトボックスです。',
        summaryZhCn: '这是一款围绕新潟地酒，把清酒、发酵小菜、食谱卡和视频串成完整体验的月度礼盒。',
        descriptionJa:
          '米どころ新潟の酒を軸に、発酵小皿、レシピカード、動画導線を組み合わせました。箱を開けて終わりではなく、QRから動画へ進み、料理、盛り付け、日本酒のひと口目までをその日の食卓で完結できるように設計しています。',
        descriptionZhCn:
          '这套礼盒以新潟清酒为主线，把发酵小菜、食谱卡和视频导览组合在一起。它不是开箱就结束，而是从食谱卡上的 QR 继续进入视频页面，把料理、摆盘，到第一口清酒的节奏都安排在同一顿餐桌体验里。',
        regionNameJa: '新潟',
        regionNameZhCn: '新潟',
        coverImageUrl: '/assets/home/box/box-food.webp',
        heroImageUrl: '/assets/home/hero/hero-main.webp',
        status: ContentStatus.PUBLISHED,
      },
    });

    await tx.boxHomeOverride.updateMany({
      where: { boxId: box.id },
      data: {
        homeBadgeJa: 'MONTHLY THEME',
        homeBadgeZhCn: 'MONTHLY THEME',
        homeTitleJa: '今月の主推しは、新潟清酒を軸にした発酵晩酌ギフトです。',
        homeTitleZhCn: '本月主推：新潟清酒与发酵佐酒礼盒。',
        homeSubtitleJa: '米どころ新潟の酒の背景から、発酵小皿、レシピカード、動画導線までを一つの物語にまとめます。',
        homeSubtitleZhCn: '从新潟地酒的风土背景出发，把发酵小菜、食谱卡和视频导览整理成一条完整的本月故事线。',
        homeSummaryJa:
          '主役の日本酒は、新潟らしい端正な飲み口を持つ純米タイプ。麹や味噌の旨みを生かした小皿料理、QRで開ける動画、受け取ったその日に再現しやすいレシピカードを合わせ、ひと箱で「新潟の晩酌」を体験できる構成にしています。',
        homeSummaryZhCn:
          '主打酒款选择新潟地酒中清爽、利落的纯米风格；搭配带有麹与味噌鲜味的小菜、可扫码观看的视频，以及收到当天就能照着做的食谱卡。整套内容不是在卖单个商品，而是在推一份“把新潟清酒带上餐桌”的月度礼盒体验。',
        primaryCtaLabelJa: 'ボックス詳細を見る',
        primaryCtaLabelZhCn: '查看礼盒详情',
        primaryCtaLink: '/boxes/niigata-fermentation-box',
        secondaryCtaLabelJa: '動画を見る',
        secondaryCtaLabelZhCn: '查看视频',
        secondaryCtaLink: '/videos/niigata-pairing-intro',
      },
    });

    const newsItems = [
      {
        slug: 'phase1-cms-launch',
        titleJa: '公開サイトの主要導線をCMSで更新できる構成に切り替えました。',
        titleZhCn: '公开站点的主要内容入口，现已整理成可通过 CMS 调整的结构。',
        summaryJa: 'ホーム、サービス、体験、動画、FAQの主要文言を運用側で調整しやすい形へ整理しています。',
        summaryZhCn: '首页、服务页、体验页、视频页和 FAQ 的核心文案，已经整理成更方便运营侧审阅与修改的形式。',
        bodyJa:
          '月ごとの主役ボックス、動画導線、FAQの見せ方を、コードを触らずに見直しやすい形へ進めています。今後は運用レビューをしながら、見せる順番や重点を微調整できる状態を目指します。',
        bodyZhCn:
          '本月主推礼盒、视频入口和 FAQ 的呈现方式，已经整理成不需要频繁改代码也能持续复核和微调的状态。后续可以边做内容评审，边调整信息顺序和重点。',
        categoryJa: 'お知らせ',
        categoryZhCn: '站点更新',
        coverImageUrl: '/assets/home/hero/hero-main.webp',
        publishedAt: new Date('2026-04-23T00:00:00.000Z'),
        sortOrder: 1,
      },
      {
        slug: 'phase1-video-loop',
        titleJa: '動画ページを、月度レビューの主推しを選べる体験ページへ整えました。',
        titleZhCn: '视频页已经调整成更像“月度评审精选”的内容页，而不只是单纯播放列表。',
        summaryJa: '今月の主推し動画を起点に、ページ内再生と関連レシピ確認がしやすい構成にしています。',
        summaryZhCn: '页面会先展示本月主推视频，再继续查看相关食谱与礼盒语境，整体更接近真实内容评审页。',
        bodyJa:
          '動画は単なる埋め込みではなく、レシピカードやギフトボックス体験を補完する導線として位置付けています。今月の主推しを先に見せることで、ページ全体のトーンがレビュー寄りに整い、比較や検討もしやすくなります。',
        bodyZhCn:
          '视频不再只是简单嵌入，而是被当作补足食谱卡和礼盒体验的重要入口。把“本月主推”放在最前面之后，整个页面的气质会更像内容评审页，用户也更容易比较和判断。',
        categoryJa: '動画企画',
        categoryZhCn: '视频策划',
        coverImageUrl: '/assets/home/hero/hero-video-thumbnail.webp',
        publishedAt: new Date('2026-04-23T00:00:00.000Z'),
        sortOrder: 2,
      },
      {
        slug: 'phase1-gifting-scenes',
        titleJa: '個人ギフトと法人相談の両方に触れられる見せ方を整えています。',
        titleZhCn: '页面表达正在同步兼顾个人送礼与企业咨询两种使用场景。',
        summaryJa: '贈り物としての体験価値を、個人利用にも法人利用にもつながる形で説明できるようにしています。',
        summaryZhCn: '我们在整理一套既能解释礼盒体验价值，也能自然延伸到个人与企业场景的表达方式。',
        bodyJa:
          'お問い合わせや会員導線を残しつつ、まずは月替わり体験の魅力を明確に伝えることを優先しています。ギフトシーンの想像がしやすい見せ方を順次調整中です。',
        bodyZhCn:
          '在保留咨询入口和会员导向的前提下，当前优先把“每月收到什么样的体验”讲得更清楚。围绕送礼场景的想象空间，也会继续逐步细化。',
        categoryJa: 'ギフト利用',
        categoryZhCn: '礼盒场景',
        coverImageUrl: '/assets/home/box/box-food.webp',
        publishedAt: new Date('2026-04-23T00:00:00.000Z'),
        sortOrder: 3,
      },
    ];

    for (const item of newsItems) {
      await tx.news.updateMany({
        where: { slug: item.slug },
        data: { ...item, status: ContentStatus.PUBLISHED },
      });
    }

    await tx.homeSettings.update({
      where: { id: home.id },
      data: {
        heroKickerJa: '日本酒と郷土料理を、毎月の食卓体験に。',
        heroKickerZhCn: '把清酒与地方料理，做成每个月都值得期待的餐桌体验。',
        heroTitleJa: '箱の中身だけでなく、届いた後の時間まで案内するギフトサイトです。',
        heroTitleZhCn: '这不是只介绍礼盒内容的网站，而是把收到礼盒后的体验也一起安排好的礼盒站点。',
        heroDescriptionJa:
          '主役の日本酒、料理提案、レシピカード、QRからつながる動画をひとつの流れにまとめています。届いたその日から、食卓で体験が始まる構成です。',
        heroDescriptionZhCn:
          '主打清酒、料理提案、食谱卡，以及从 QR 进入的视频，被整理成一条顺畅的体验路径。礼盒送到的那一天，就可以直接在餐桌上开始。',
        heroPrimaryCtaLabelJa: 'サービスを見る',
        heroPrimaryCtaLabelZhCn: '查看服务介绍',
        heroPrimaryCtaHref: '/service',
        heroSecondaryCtaLabelJa: 'お問い合わせ',
        heroSecondaryCtaLabelZhCn: '联系我们',
        heroSecondaryCtaHref: '/contact',
        heroNoticeJa: '20歳未満の方への酒類販売は行いません。',
        heroNoticeZhCn: '不向未满 20 岁人士销售酒类。',
        heroStat1ValueJa: '月1回',
        heroStat1ValueZhCn: '每月 1 次',
        heroStat1LabelJa: 'テーマ体験配送',
        heroStat1LabelZhCn: '主题礼盒配送',
        heroStat2ValueJa: 'QR連動',
        heroStat2ValueZhCn: 'QR 联动',
        heroStat2LabelJa: '動画導線つき',
        heroStat2LabelZhCn: '附带视频入口',
        heroStat3ValueJa: 'ギフト設計',
        heroStat3ValueZhCn: '礼盒体验',
        heroStat3LabelJa: '食卓まで案内',
        heroStat3LabelZhCn: '一直延伸到上桌',
        featuredVideoKickerJa: 'VIDEO / RECIPE',
        featuredVideoKickerZhCn: 'VIDEO / RECIPE',
        featuredVideoTitleJa: '今月の主推し動画から、ギフトボックス体験の空気感を先に揃えます。',
        featuredVideoTitleZhCn: '先看本月主推视频，再进入礼盒体验，会更容易读懂这次主题的调性。',
        featuredVideoDescriptionJa:
          '今月は新潟清酒の背景を伝える実在動画を主推しに設定し、レシピカードやギフト内容へ入る前の導入として使えるようにしています。',
        featuredVideoDescriptionZhCn:
          '本月主推换成了真实可播放的新潟清酒视频，先把地域风土和清酒语境铺开，再进入食谱卡与礼盒内容，会更像真实评审页。',
        featuredVideoCtaLabelJa: '動画を見る',
        featuredVideoCtaLabelZhCn: '查看主推视频',
        featuredVideoCtaHref: '/videos/niigata-pairing-intro',
        finalCtaKickerJa: 'CONTACT',
        finalCtaKickerZhCn: 'CONTACT',
        finalCtaTitleJa: 'まずは主役ボックスの体験をご覧いただき、用途に合わせてご相談ください。',
        finalCtaTitleZhCn: '可以先看看主打礼盒的体验内容，再按你的使用场景继续咨询。',
        finalCtaDescriptionJa:
          '個人ギフト、法人利用、動画連動、会員導線の検討まで、今後の展開を見据えて相談できる状態を目指しています。',
        finalCtaDescriptionZhCn:
          '无论是个人送礼、企业使用，还是视频联动与会员体系的后续扩展，目前都在朝着可继续讨论和验证的方向整理。',
        finalPrimaryCtaLabelJa: 'ボックスを見る',
        finalPrimaryCtaLabelZhCn: '查看礼盒',
        finalPrimaryCtaHref: '/boxes/niigata-fermentation-box',
        finalSecondaryCtaLabelJa: 'お問い合わせ',
        finalSecondaryCtaLabelZhCn: '联系我们',
        finalSecondaryCtaHref: '/contact',
        featuredNewsMode: FeaturedNewsMode.MANUAL,
        activeConceptId: concept.id,
        featuredBoxId: box.id,
        featuredVideoId: video.id,
      },
    });

    await tx.servicePageContent.update({
      where: { id: servicePage.id },
      data: {
        status: ContentStatus.PUBLISHED,
        heroKickerJa: 'サービス概要',
        heroKickerZhCn: '服务概览',
        heroTitleJa: '日本酒、郷土料理、動画体験までをひとつの箱に束ねた定期ギフトです。',
        heroTitleZhCn: '把清酒、地方料理和视频体验收进同一只礼盒里的月度订阅式礼盒服务。',
        heroSubtitleJa:
          '毎月のテーマに合わせた日本酒、料理提案、レシピカード、YouTube動画を組み合わせ、受け取った後の食卓まで案内します。',
        heroSubtitleZhCn:
          '围绕每个月的主题，把清酒、料理提案、食谱卡和 YouTube 视频组合起来，让礼盒从收到的那一刻自然延伸到餐桌。',
        heroImageUrl: '/assets/home/box/box-sake.webp',
        shortIntroJa: '箱の中身だけでなく、なぜその酒か、どの料理と合わせるか、どの順番で楽しむかまでを設計するサービスです。',
        shortIntroZhCn: '这里不只安排礼盒里装什么，也会把为什么选这支酒、适合搭什么菜、应该按什么顺序享用一起设计好。',
        compositionTitleJa: 'サービスに含まれるもの',
        compositionTitleZhCn: '礼盒包含的内容',
        compositionLeadJa: '単なる詰め合わせではなく、味わう順番まで想像できる構成にしています。',
        compositionLeadZhCn: '它不是简单的组合装，而是连享用顺序都已经替用户想好的体验设计。',
        compositionItems: [
          {
            label: '01',
            titleJa: '季節の日本酒',
            summaryJa: '月ごとのテーマに合わせ、地域性と飲みやすさの両方が伝わる一本を選定します。',
            imageUrl: '/assets/home/box/box-sake.webp',
          },
          {
            label: '02',
            titleJa: '郷土料理の提案',
            summaryJa: '日本酒に合わせたい一皿を紹介し、食卓の会話につながる背景も添えます。',
            imageUrl: '/assets/home/box/box-food.webp',
          },
          {
            label: '03',
            titleJa: 'レシピカード',
            summaryJa: '材料、手順、QR導線を一枚にまとめ、受け取ったその日に再現しやすくします。',
            imageUrl: '/assets/home/box/box-recipe-card.webp',
          },
          {
            label: '04',
            titleJa: 'YouTube動画導線',
            summaryJa: '作り方や盛り付けを動画で補足し、紙だけでは足りない部分を自然に埋めます。',
            imageUrl: '/assets/home/hero/hero-video-thumbnail.webp',
          },
        ],
        flowTitleJa: '受け取ってから楽しむまでの流れ',
        flowTitleZhCn: '从收到礼盒到真正享用的流程',
        flowLeadJa: '開封から視聴、食卓の完成までを、迷わず追える導線にしています。',
        flowLeadZhCn: '从开箱、看视频到摆上餐桌，整条动线都尽量做得清晰不绕。',
        flowSteps: [
          { step: '01', titleJa: 'テーマを知る', summaryJa: '箱を開けて、今月の地域や酒の背景を把握します。' },
          { step: '02', titleJa: 'レシピカードを見る', summaryJa: '料理名、材料、手順、QRコードを確認します。' },
          { step: '03', titleJa: '動画で補足する', summaryJa: '作り方や盛り付け、日本酒との合わせ方を確認します。' },
          { step: '04', titleJa: '食卓で完成させる', summaryJa: '料理、日本酒、会話まで含めて体験を楽しみます。' },
        ],
        mechanismTitleJa: 'MVPで先に伝える運用イメージ',
        mechanismTitleZhCn: 'MVP 阶段先说明的使用规则',
        mechanismLeadJa:
          '決済や配送管理の機能を先に作り込まず、まずは利用者が気になる運用前提を明確にします。',
        mechanismLeadZhCn:
          '当前不会先把支付和配送管理做得很重，而是优先把用户最关心的使用前提和说明讲清楚。',
        mechanismItems: [
          { titleJa: '配送頻度', summaryJa: '月1回のテーマ配送を前提として説明します。' },
          { titleJa: 'スキップ相談', summaryJa: '予定が合わない月は相談できる前提で案内します。' },
          { titleJa: '解約案内', summaryJa: '正式な条件は後続で確定し、FAQとサービスページへ反映します。' },
        ],
        ctaTitleJa: 'まずは動画と体験導線をご確認ください。',
        ctaTitleZhCn: '建议先看视频和体验动线。',
        ctaDescriptionJa:
          '公開中の動画とレシピ導線を見てから、個人利用や法人利用のご相談につなげられます。',
        ctaDescriptionZhCn:
          '先把公开的视频和食谱入口看一遍，再决定是继续了解个人送礼，还是转向企业咨询，会更顺一些。',
        primaryCtaLabelJa: '動画とレシピを見る',
        primaryCtaLabelZhCn: '查看视频与食谱',
        primaryCtaHref: '/videos',
        secondaryCtaLabelJa: 'お問い合わせ',
        secondaryCtaLabelZhCn: '联系我们',
        secondaryCtaHref: '/contact',
      },
    });

    await tx.experiencePageContent.update({
      where: { id: experiencePage.id },
      data: {
        status: ContentStatus.PUBLISHED,
        heroKickerJa: 'EXPERIENCE',
        heroKickerZhCn: 'EXPERIENCE',
        heroTitleJa: '箱、レシピカード、QR、動画がひとつの体験になる流れを紹介します。',
        heroTitleZhCn: '这里会说明礼盒、食谱卡、QR 和视频如何串成同一套体验。',
        heroSubtitleJa:
          '受け取った後の動きが自然に続くよう、開封から料理、視聴、ペアリングまでを一連の導線として設計します。',
        heroSubtitleZhCn:
          '为了让收礼后的动作自然衔接，我们把开箱、料理、观看视频到搭配享用，整理成一整条连续体验。',
        heroImageUrl: '/assets/home/hero/hero-main.webp',
        shortIntroJa: '贈られた方が迷わず楽しめるように、物品とデジタルコンテンツを一つのストーリーとしてつなぎます。',
        shortIntroZhCn: '为了让收礼的人不用摸索也能马上进入状态，实体内容和数字内容会被连成同一个故事。',
        unboxingTitleJa: '開封体験',
        unboxingTitleZhCn: '开箱体验',
        unboxingLeadJa: '箱を開けた瞬間に、今月のテーマと楽しみ方が伝わる構成にします。',
        unboxingLeadZhCn: '希望用户一打开礼盒，就能知道本月主题和推荐的享用方式。',
        unboxingItems: [
          { titleJa: 'テーマカード', summaryJa: '地域、酒、料理の背景を短く紹介します。' },
          { titleJa: '主役の日本酒', summaryJa: '味わいと造り手の背景を伝え、最初の期待をつくります。' },
        ],
        recipeCardTitleJa: 'レシピカード',
        recipeCardTitleZhCn: '食谱卡',
        recipeCardLeadJa: '紙のカードで流れを残し、QRから動画へ自然につなげます。',
        recipeCardLeadZhCn: '纸质卡片先把流程留住，再通过 QR 自然衔接到视频。',
        recipeCardItems: [
          { titleJa: '材料と手順', summaryJa: '家庭で再現しやすい粒度で整理します。' },
          { titleJa: 'QR導線', summaryJa: '動画で補足が必要なポイントへつなげます。' },
        ],
        videoLinkTitleJa: '動画連動',
        videoLinkTitleZhCn: '视频联动',
        videoLinkLeadJa: 'YouTube動画で盛り付け、ペアリング、食べ方を補足します。',
        videoLinkLeadZhCn: '通过 YouTube 视频补足摆盘、搭配和实际享用时的细节。',
        videoLinkItems: [
          { titleJa: 'ページ内再生', summaryJa: '動画一覧ページでそのまま切り替えて視聴できます。' },
          { titleJa: '詳細ページ', summaryJa: '深掘り用に /videos/[slug] を残しています。' },
        ],
        pairingTitleJa: 'ペアリング',
        pairingTitleZhCn: '搭配思路',
        pairingLeadJa: '酒と料理がなぜ合うのかを短く伝え、納得感を高めます。',
        pairingLeadZhCn: '用简洁的话讲清楚酒和料理为什么搭，让用户更容易产生认同感。',
        pairingItems: [
          { titleJa: '味わいの接点', summaryJa: '酸味、旨み、香りの重なりを説明します。' },
          { titleJa: '会話のきっかけ', summaryJa: 'ギフトとして記憶に残る話題を添えます。' },
        ],
        cultureTitleJa: '地域の物語',
        cultureTitleZhCn: '地方风土故事',
        cultureLeadJa: '料理や酒蔵の背景を知ることで、小さな旅のような余韻を残します。',
        cultureLeadZhCn: '了解料理和酒藏背后的地方背景后，整套体验会更像一段小小的旅行记忆。',
        cultureItems: [
          { titleJa: '地域性', summaryJa: '新潟の発酵文化や食卓の雰囲気を短く紹介します。' },
          { titleJa: '造り手', summaryJa: '酒蔵や生産者への興味につながる入口を用意します。' },
        ],
        ctaTitleJa: '体験を動画で確認する',
        ctaTitleZhCn: '通过视频确认这套体验',
        ctaDescriptionJa: '公開中の動画から、箱の楽しみ方とレシピ導線をご覧いただけます。',
        ctaDescriptionZhCn: '可从已公开的视频先了解礼盒该怎么享用，以及食谱入口会如何衔接。',
        primaryCtaLabelJa: '動画を見る',
        primaryCtaLabelZhCn: '查看视频',
        primaryCtaHref: '/videos',
        secondaryCtaLabelJa: 'サービスを見る',
        secondaryCtaLabelZhCn: '查看服务介绍',
        secondaryCtaHref: '/service',
      },
    });

    await tx.videoPageSettings.update({
      where: { id: videoPage.id },
      data: {
        status: ContentStatus.PUBLISHED,
        heroKickerJa: 'VIDEO / RECIPE',
        heroKickerZhCn: 'VIDEO / RECIPE',
        heroTitleJa: '今月の主推し動画を起点に、ギフトボックス体験をレビュー目線でたどれます。',
        heroTitleZhCn: '从本月主推视频出发，这一页会用更接近内容评审的方式带你看完整个礼盒体验。',
        heroDescriptionJa:
          '新潟清酒の背景を伝える実在動画を今月の主推しに置き、ページ内再生で流れを確認しながら、関連レシピとギフト文脈もあわせて見られる構成です。',
        heroDescriptionZhCn:
          '本月把一支真实可播放的新潟清酒视频放到最前面，先建立地域与清酒的语境，再继续查看相关食谱和礼盒内容，整体更像真实评审页。',
        featuredSectionTitleJa: '今月の主推し動画',
        featuredSectionTitleZhCn: '本月主推视频',
        featuredSectionDescriptionJa: '月ごとのレビュー軸に合わせて、最初に見てほしい一本を設定します。',
        featuredSectionDescriptionZhCn: '这里会根据每个月的评审重点，放上最值得先看的那一支视频。',
        listSectionTitleJa: '公開中の動画一覧',
        listSectionTitleZhCn: '已公开视频列表',
        listSectionDescriptionJa: '料理、ペアリング、背景ストーリーを動画ごとに見比べられ、今月の主推しとの違いも追えます。',
        listSectionDescriptionZhCn: '你可以按视频对比料理、搭配和背景故事，也能顺着看出它们与本月主推内容的差别。',
        recipeSectionTitleJa: 'この動画に関連するレシピ',
        recipeSectionTitleZhCn: '与该视频相关的食谱',
        recipeSectionDescriptionJa: '選択した動画に紐づくレシピカードを下部で確認でき、動画導入から料理提案まで一続きで見られます。',
        recipeSectionDescriptionZhCn: '下方会显示与所选视频关联的食谱卡，让视频导入和料理提案自然连在一起。',
        bottomPrimaryCtaLabelJa: '会員登録',
        bottomPrimaryCtaLabelZhCn: '注册会员',
        bottomPrimaryCtaHref: '/register',
        bottomSecondaryCtaLabelJa: 'お問い合わせ',
        bottomSecondaryCtaLabelZhCn: '联系我们',
        bottomSecondaryCtaHref: '/contact',
        featuredVideoId: video.id,
      },
    });

    await tx.videoPageFeaturedItem.deleteMany({ where: { videoPageSettingsId: videoPage.id } });

    await tx.faqPageContent.update({
      where: { id: faqPage.id },
      data: {
        status: ContentStatus.PUBLISHED,
        heroKickerJa: 'FAQ',
        heroKickerZhCn: 'FAQ',
        heroTitleJa: 'よくある質問',
        heroTitleZhCn: '常见问题',
        heroDescriptionJa: '配送頻度、スキップ、動画、ギフト利用など、検討時に気になりやすい点をまとめています。',
        heroDescriptionZhCn: '这里汇总了配送频率、跳过配送、视频内容以及礼盒使用场景等较容易被问到的问题。',
        categoryNavTitleJa: 'カテゴリ',
        categoryNavTitleZhCn: '分类',
        listTitleJa: '質問一覧',
        listTitleZhCn: '问题列表',
        listDescriptionJa: '現時点のMVP想定に基づく案内です。正式運用に合わせて更新します。',
        listDescriptionZhCn: '以下说明基于当前 MVP 阶段的设定，后续会随着正式运营继续更新。',
        homeSectionKickerJa: 'FAQ',
        homeSectionKickerZhCn: 'FAQ',
        homeSectionTitleJa: '検討前によくある質問',
        homeSectionTitleZhCn: '评估前常见问题',
        homeSectionDescriptionJa:
          'ホームでは、初回レビュー時に特に見られやすい質問だけを抜粋して表示します。',
        homeSectionDescriptionZhCn:
          '首页只会先摘出评审阶段最常被查看的问题，方便快速浏览。',
      },
    });

    await tx.faqItem.deleteMany({});
    await tx.faqItem.createMany({
      data: [
        {
          questionJa: 'どのくらいの頻度で届きますか？',
          questionZhCn: '礼盒大概多久配送一次？',
          answerJa:
            '現在のMVP表現では、月1回のテーマ配送を前提に案内しています。正式な頻度は運用条件の確定後に更新します。',
          answerZhCn:
            '在当前 MVP 版本里，默认按每月一次的主题礼盒配送来说明。正式频率会在运营规则确认后再更新。',
          category: 'delivery',
          status: ContentStatus.PUBLISHED,
          sortOrder: 1,
          featured: true,
          showOnHome: true,
        },
        {
          questionJa: 'スキップや休止はできますか？',
          questionZhCn: '可以跳过某个月或暂时暂停吗？',
          answerJa:
            '初期版では手続き機能までは提供せず、相談可能な運用方針として案内します。将来的に会員機能の拡張で扱う想定です。',
          answerZhCn:
            '初期版本暂时不会提供完整的自助操作流程，但会按“可以先沟通处理”的运营方式来说明。后续有机会放进会员功能扩展里。',
          category: 'subscription',
          status: ContentStatus.PUBLISHED,
          sortOrder: 2,
          featured: true,
          showOnHome: true,
        },
        {
          questionJa: '解約条件はどこで確認できますか？',
          questionZhCn: '解约条件会在哪里说明？',
          answerJa:
            '現時点では運用条件の最終確定前のため、MVPではFAQとサービスページで考え方を説明する段階です。正式条件確定後に文言を更新します。',
          answerZhCn:
            '目前还在正式运营条件的确认阶段，因此 MVP 里会先在 FAQ 和服务页说明基本思路。等正式条件确定后，会再统一更新文案。',
          category: 'subscription',
          status: ContentStatus.PUBLISHED,
          sortOrder: 3,
          featured: false,
          showOnHome: false,
        },
        {
          questionJa: '動画は会員限定になりますか？',
          questionZhCn: '这些视频以后会变成会员限定吗？',
          answerJa:
            'MVPでは公開動画として表示します。将来、会員限定動画へ拡張しやすい構成を前提にしています。',
          answerZhCn:
            '在 MVP 阶段，这些视频会先以公开内容的形式展示。不过结构上已经预留了以后扩展为会员限定视频的空间。',
          category: 'video',
          status: ContentStatus.PUBLISHED,
          sortOrder: 4,
          featured: true,
          showOnHome: true,
        },
        {
          questionJa: 'ギフト用途にも対応できますか？',
          questionZhCn: '这项服务也适合送礼用途吗？',
          answerJa:
            'はい。個人ギフトだけでなく、法人利用や季節の贈答相談にもつなげられる導線を想定しています。',
          answerZhCn:
            '可以。除了个人送礼，也预留了企业使用和季节性赠礼咨询的入口。',
          category: 'gift',
          status: ContentStatus.PUBLISHED,
          sortOrder: 5,
          featured: true,
          showOnHome: true,
        },
        {
          questionJa: '日本酒に詳しくなくても楽しめますか？',
          questionZhCn: '就算不太懂清酒，也能顺利体验吗？',
          answerJa:
            '詳しくない方でも流れを追いやすいように、味わいの説明、料理提案、動画補足をセットで設計しています。',
          answerZhCn:
            '可以。我们会把风味说明、料理提案和视频补充放在一起，让第一次接触清酒的人也能顺着流程享受这套体验。',
          category: 'service',
          status: ContentStatus.PUBLISHED,
          sortOrder: 6,
          featured: false,
          showOnHome: true,
        },
      ],
    });
  });

  console.log('CMS review content updated.');
}

main()
  .catch(async (error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
