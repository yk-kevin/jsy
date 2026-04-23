const { PrismaClient, ContentStatus, FeaturedNewsMode, ThumbnailMode, VideoVisibility } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const [concept, box, sake, recipe, video, home, servicePage, experiencePage, videoPage, faqPage] = await Promise.all([
    prisma.concept.findFirst({ where: { internalName: 'phase1-default-concept' } }),
    prisma.box.findFirst({ where: { slug: 'niigata-fermentation-box' } }),
    prisma.sake.findFirst({ where: { slug: 'niigata-junmai-demo' } }),
    prisma.recipeCard.findFirst({ where: { slug: 'koji-zuke-plate' } }),
    prisma.videoContent.findFirst({ where: { slug: 'niigata-pairing-intro' } }),
    prisma.homeSettings.findFirst(),
    prisma.servicePageContent.findFirst(),
    prisma.experiencePageContent.findFirst(),
    prisma.videoPageSettings.findFirst(),
    prisma.faqPageContent.findFirst(),
  ]);

  if (!concept || !box || !sake || !recipe || !video || !home || !servicePage || !experiencePage || !videoPage || !faqPage) {
    throw new Error('Niigata campaign seed requires existing CMS bootstrap records.');
  }

  await prisma.$transaction(async (tx) => {
    await tx.concept.update({
      where: { id: concept.id },
      data: {
        titleJa: 'ただの贈り物ではなく、食通に響く新潟の晩酌体験として届けます。',
        titleZhCn: '这不是普通礼盒，而是一套会让懂吃懂喝的人心动的新潟晚酌体验。',
        subtitleJa: '清酒の土地感、発酵つまみ、動画の入口をひとつの体験に編集します。',
        subtitleZhCn: '把新潟清酒的地方感、发酵佐酒小菜和视频种草入口，编辑成一套完整体验。',
        bodyJa:
          '新潟には、米、水、雪国の空気から生まれる「清酒の産地」という印象があります。このボックスはその印象を借りながら、発酵の旨みを持つ小皿、届いた日に試せるレシピカード、先に見たくなる動画を組み合わせます。派手なギフトではなく、食べ方と飲み方を知っている人ほど喜ぶ、静かな説得力のある一箱として見せます。',
        bodyZhCn:
          '新潟本身就带有“清酒产地”的强印象：米、水、雪国气候，会让人自然联想到清爽、干净、适合慢慢喝的日本酒。这一盒要借这个地域印象，把发酵佐酒小菜、可照着做的食谱卡、先让人产生兴趣的视频组合在一起。它不是那种只看包装的普通礼盒，而是会让人觉得“这个人很会吃、很会喝、也很会送”的一盒。',
        bullet1Ja: '新潟清酒の地域イメージで、最初の興味をつくる',
        bullet1ZhCn: '用新潟清酒的地域印象，先制造想看的理由',
        bullet1BodyJa:
          '米、水、雪国の空気から生まれる「新潟の酒らしさ」を入口にして、ただの贈り物ではなく、土地の物語を味わう一箱として見せます。',
        bullet1BodyZhCn:
          '先把米、水、雪国气候带来的“新潟酒感”讲出来，让用户觉得这不是普通礼盒，而是一盒可以品到地方故事的晚酌体验。',
        bullet2Ja: '発酵つまみと純米酒で、配餐の説得力を出す',
        bullet2ZhCn: '用发酵佐酒小菜和纯米酒，让配餐变得有说服力',
        bullet2BodyJa:
          '麹漬けや味噌の旨み、白身魚や軽い前菜と合わせる提案を置き、ゆっくり飲むほど良さがわかる食中酒として訴求します。',
        bullet2BodyZhCn:
          '把麹渍、味噌鲜味、白身鱼和轻盐前菜的搭配说清楚，突出这款酒适合慢慢喝、边吃边体会。',
        bullet3Ja: '動画を入口にして、食べたい・飲みたい気持ちを高める',
        bullet3ZhCn: '用视频作为种草入口，把“想吃、想喝”的感觉带出来',
        bullet3BodyJa:
          '先に動画で空気感を見せ、料理の盛り付けや酒器、食卓の温度まで想像できるようにしてから、礼盒詳細へ自然につなげます。',
        bullet3BodyZhCn:
          '先用视频把氛围、摆盘、酒器和餐桌温度带出来，再自然引导到礼盒详情，让用户有“这个我想送，也想自己喝”的感觉。',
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
        flavorNotesJa: '雪国の酒らしい軽快さ、米のやさしい旨み、食事を邪魔しないきれいな余韻。',
        flavorNotesZhCn: '有雪国清酒常见的轻快感、柔和米香，以及不抢餐味的干净余韵。',
        pairingNotesJa:
          '麹漬け、味噌、白身魚、塩味を控えた前菜と相性がよく、ゆっくり飲む晩酌の一杯として使いやすい味わいです。',
        pairingNotesZhCn:
          '适合搭配麹渍、味噌、白身鱼和轻盐味前菜。它不是一口惊艳型，而是很适合慢慢喝、边吃边体会的晚酌酒。',
        descriptionJa:
          '今月の主役は、新潟らしい端正な純米酒です。強く主張しすぎず、発酵つまみの旨みを受け止め、食事の間ずっとそばに置いておきたくなる一本として見せます。',
        descriptionZhCn:
          '本月主角是一支带有新潟气质的纯米酒：不靠夸张香气取胜，而是干净、利落、能承接发酵小菜的鲜味。它适合在一顿饭里慢慢喝，也适合送给真正喜欢餐酒搭配的人。',
        imageUrl: '/assets/home/box/box-sake.webp',
        status: ContentStatus.PUBLISHED,
      },
    });

    await tx.recipeCard.update({
      where: { id: recipe.id },
      data: {
        titleJa: '麹漬け小皿プレート',
        titleZhCn: '麹渍风味佐酒小碟',
        summaryJa: '新潟の純米酒に合わせ、発酵の旨みを小さく重ねる晩酌向けレシピです。',
        summaryZhCn: '为新潟纯米酒设计的佐酒小碟，用麹渍风味把发酵鲜味轻轻叠出来。',
        descriptionJa:
          '麹の旨み、やさしい塩味、器に盛ったときの余白を大切にした小皿です。作り込む料理ではなく、清酒の輪郭を引き立てるための一品として設計しています。',
        descriptionZhCn:
          '这不是复杂料理，而是一道为了衬托清酒轮廓的小菜：麹的鲜味、轻盐感、摆盘上的留白，会让整套餐桌更有日式饮食气质。',
        dishNameJa: '麹漬け小皿',
        dishNameZhCn: '麹渍佐酒小菜',
        regionNameJa: '新潟',
        regionNameZhCn: '新潟',
        qrLabelJa: 'QRから動画へ',
        qrLabelZhCn: '扫码看视频',
        coverImageUrl: '/assets/home/box/box-recipe-card.webp',
        primaryVideoId: video.id,
        status: ContentStatus.PUBLISHED,
      },
    });

    await tx.videoContent.update({
      where: { id: video.id },
      data: {
        titleJa: '新潟清酒の風土から、今月の晩酌ギフトを読み解く動画',
        titleZhCn: '从新潟清酒风土出发，读懂本月晚酌礼盒的种草视频',
        summaryJa: '新潟の酒どころとしての印象を入口に、純米酒と発酵つまみを合わせる理由を先に伝えます。',
        summaryZhCn: '先用新潟“清酒之乡”的印象建立兴趣，再讲为什么这盒适合清酒配餐、慢慢喝。',
        bodyJa:
          '動画は、このボックスの最初の種まきです。細かな調理手順に入る前に、新潟の米、水、雪国の空気がつくる清酒のイメージを見せ、そこから発酵つまみと晩酌の場面へつなげます。見終わったあとに、ただ「酒が入っている箱」ではなく、「新潟の食卓を試せる一箱」として受け取ってもらうための入口です。',
        bodyZhCn:
          '这支视频是整套礼盒的种草入口。它不急着讲做菜步骤，而是先让用户进入新潟清酒的地域语境：米、水、雪国气候、酒藏文化。看完以后，再回到发酵佐酒小菜和礼盒内容，用户会更容易把它理解成一套“可以把新潟晚酌带回家”的体验，而不是普通酒类礼盒。',
        youtubeUrl: 'https://www.youtube.com/watch?v=oYKdUlLDuMk',
        youtubeVideoId: 'oYKdUlLDuMk',
        thumbnailMode: ThumbnailMode.CUSTOM_URL,
        thumbnailUrl: '/assets/home/hero/hero-video-thumbnail.webp',
        ctaLabelJa: '今月の主推し動画を見る',
        ctaLabelZhCn: '查看本月主推视频',
        ctaHref: '/videos/niigata-pairing-intro',
        pairingNotesJa:
          '先に新潟清酒の軽やかで端正な印象を見せることで、麹や味噌の発酵つまみを合わせる理由が自然に伝わります。',
        pairingNotesZhCn:
          '先让用户看到新潟清酒清爽、端正的印象，再引出麹、味噌等发酵佐酒小菜，配餐逻辑会更自然。',
        storyThemeJa: '清酒の産地イメージを、食通向けの晩酌ギフトへ変換する',
        storyThemeZhCn: '把新潟清酒的产地印象，转化成适合懂吃懂喝人群的晚酌礼盒',
        qrGuidanceJa: 'レシピカードの QR からこの動画へ進み、まず新潟清酒の背景を見てから小皿づくりへ進みます。',
        qrGuidanceZhCn: '从食谱卡 QR 进入这支视频，先看新潟清酒的背景，再进入佐酒小菜的准备。',
        visibility: VideoVisibility.PUBLIC,
        status: ContentStatus.PUBLISHED,
        isFeatured: true,
        sortOrder: 1,
        publishedAt: new Date('2026-04-23T08:00:00.000Z'),
      },
    });

    await tx.box.update({
      where: { id: box.id },
      data: {
        titleJa: '新潟清酒と発酵つまみの晩酌ギフト',
        titleZhCn: '新潟清酒与发酵佐酒礼盒',
        shortTitleJa: '新潟晩酌ギフト',
        shortTitleZhCn: '新潟晚酌礼盒',
        issueLabelJa: '今月の主推し',
        issueLabelZhCn: '本月主推',
        themeLabelJa: '新潟清酒と発酵つまみ',
        themeLabelZhCn: '新潟清酒与发酵佐酒',
        summaryJa: '新潟の純米酒、発酵つまみ、レシピカード、動画を組み合わせた月度主推しギフトです。',
        summaryZhCn: '本月主推礼盒：以新潟纯米酒为主角，搭配发酵佐酒小菜、食谱卡和视频导览。',
        descriptionJa:
          '新潟の清酒イメージを軸に、食事と合わせてゆっくり飲む場面をつくる一箱です。派手な包装よりも、酒の土地感、つまみの旨み、動画で見たくなる体験導線を重視しています。',
        descriptionZhCn:
          '这是一套围绕新潟清酒印象设计的晚酌礼盒：强调地方风土、配餐逻辑和慢慢喝的场景感。它不是普通送礼盒，而是送给懂吃懂喝、愿意把一顿饭过得更讲究的人。',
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
        homeBadgeJa: 'MONTHLY BOX',
        homeBadgeZhCn: 'MONTHLY BOX',
        homeTitleJa: '今月は、新潟清酒と発酵つまみで「わかっている人」に贈る晩酌ギフトを推します。',
        homeTitleZhCn: '本月主推：送给懂吃懂喝的人，新潟清酒与发酵佐酒礼盒。',
        homeSubtitleJa: '清酒の産地イメージ、発酵の旨み、動画で見たくなる配餐導線をまとめた一箱です。',
        homeSubtitleZhCn: '把新潟清酒的产地印象、发酵佐酒的日式风味、以及视频种草入口放进同一套礼盒。',
        homeSummaryJa:
          '主役は新潟の純米酒。軽やかで食中に寄り添う味わいに、麹漬け小皿とレシピカードを合わせました。動画で土地の空気を先に見せることで、受け取った人が「これは普通の酒ギフトではなく、食べ方までわかっている贈り物だ」と感じられる構成にしています。',
        homeSummaryZhCn:
          '主角是一支带有新潟气质的纯米酒，清爽、利落，适合配餐慢慢喝。礼盒里用麹渍小菜和食谱卡把“怎么吃”讲清楚，再用视频先把新潟的清酒风土种进用户心里。它想传达的不是“送了一瓶酒”，而是“送了一套很会吃、很会喝的人会喜欢的晚酌体验”。',
        primaryCtaLabelJa: 'この礼盒を見る',
        primaryCtaLabelZhCn: '查看这款礼盒',
        primaryCtaLink: '/boxes/niigata-fermentation-box',
        secondaryCtaLabelJa: '動画で先に見る',
        secondaryCtaLabelZhCn: '先看种草视频',
        secondaryCtaLink: '/videos/niigata-pairing-intro',
      },
    });

    await tx.homeSettings.update({
      where: { id: home.id },
      data: {
        heroKickerJa: '今月の主推し：新潟清酒と発酵つまみ',
        heroKickerZhCn: '本月主推：新潟清酒与发酵佐酒',
        heroTitleJa: '清酒の土地感まで贈る、新潟の晩酌ギフト。',
        heroTitleZhCn: '把新潟清酒的地方感一起送出去。',
        heroDescriptionJa:
          '新潟の純米酒、発酵つまみ、レシピカード、動画をひとつの流れに。普通のギフトではなく、食べ方と飲み方までわかっている人に響く一箱として提案します。',
        heroDescriptionZhCn:
          '新潟纯米酒、发酵佐酒小菜、食谱卡和视频导览被整理成一条完整体验。它不是普通礼盒，而是一套会让懂吃懂喝的人觉得“这个很会选”的晚酌礼盒。',
        heroPrimaryCtaLabelJa: '今月の礼盒を見る',
        heroPrimaryCtaLabelZhCn: '查看本月礼盒',
        heroPrimaryCtaHref: '/boxes/niigata-fermentation-box',
        heroSecondaryCtaLabelJa: '動画で先に見る',
        heroSecondaryCtaLabelZhCn: '先看种草视频',
        heroSecondaryCtaHref: '/videos/niigata-pairing-intro',
        heroNoticeJa: '20歳未満の方への酒類販売は行いません。',
        heroNoticeZhCn: '不向未满 20 岁人士销售酒类。',
        heroStat1ValueJa: '新潟',
        heroStat1ValueZhCn: '新潟',
        heroStat1LabelJa: '清酒の産地感',
        heroStat1LabelZhCn: '清酒产地印象',
        heroStat2ValueJa: '発酵つまみ',
        heroStat2ValueZhCn: '发酵佐酒',
        heroStat2LabelJa: '食中酒として楽しむ',
        heroStat2LabelZhCn: '适合配餐慢饮',
        heroStat3ValueJa: '動画入口',
        heroStat3ValueZhCn: '视频种草',
        heroStat3LabelJa: '地域ストーリー導入',
        heroStat3LabelZhCn: '先建立地域故事',
        featuredVideoKickerJa: 'VIDEO / PAIRING',
        featuredVideoKickerZhCn: 'VIDEO / PAIRING',
        featuredVideoTitleJa: 'まず動画で、新潟清酒の空気感を見せてから売る。',
        featuredVideoTitleZhCn: '先用视频种草新潟清酒的风土，再卖这套礼盒。',
        featuredVideoDescriptionJa:
          '動画は配餐訴求の入口です。新潟の酒どころとしての印象を先に見せることで、純米酒、発酵小皿、レシピカードの組み合わせに納得感をつくります。',
        featuredVideoDescriptionZhCn:
          '视频是这轮投放的种草入口：先让用户看到新潟作为清酒产地的印象，再回到纯米酒、发酵佐酒小菜和食谱卡，整套配餐逻辑会更容易被接受。',
        featuredVideoCtaLabelJa: '動画を見る',
        featuredVideoCtaLabelZhCn: '查看主推视频',
        featuredVideoCtaHref: '/videos/niigata-pairing-intro',
        finalCtaKickerJa: 'CAMPAIGN',
        finalCtaKickerZhCn: 'CAMPAIGN',
        finalCtaTitleJa: '新潟清酒の礼盒を、ギフト候補として検討してみませんか。',
        finalCtaTitleZhCn: '把这款新潟清酒礼盒，作为本月送礼候选来看看。',
        finalCtaDescriptionJa:
          '食通向けのギフト、季節の挨拶、法人向けの小さな体験施策まで。まずは動画とボックス内容を見て、用途に合うか確認できます。',
        finalCtaDescriptionZhCn:
          '无论是送给懂吃懂喝的朋友，还是做季节问候、企业小型体验礼赠，都可以先从视频和礼盒内容判断是否合适。',
        finalPrimaryCtaLabelJa: '礼盒を見る',
        finalPrimaryCtaLabelZhCn: '查看礼盒',
        finalPrimaryCtaHref: '/boxes/niigata-fermentation-box',
        finalSecondaryCtaLabelJa: '相談する',
        finalSecondaryCtaLabelZhCn: '咨询使用场景',
        finalSecondaryCtaHref: '/contact',
        featuredNewsMode: FeaturedNewsMode.MANUAL,
        activeConceptId: concept.id,
        featuredBoxId: box.id,
        featuredVideoId: video.id,
      },
    });

    await tx.videoPageSettings.update({
      where: { id: videoPage.id },
      data: {
        status: ContentStatus.PUBLISHED,
        heroKickerJa: 'VIDEO / PAIRING',
        heroKickerZhCn: 'VIDEO / PAIRING',
        heroTitleJa: '新潟清酒の空気感から、礼盒の配餐ストーリーへ入る。',
        heroTitleZhCn: '从新潟清酒的风土感，进入这款礼盒的配餐故事。',
        heroDescriptionJa:
          '本月の動画は、清酒そのものを見せるだけでなく、なぜ発酵つまみと合わせるのか、なぜギフトとして成立するのかを伝える入口として使います。',
        heroDescriptionZhCn:
          '本月的视频不只是展示清酒，而是作为解释“为什么要配发酵佐酒小菜、为什么这盒适合送礼”的入口。',
        featuredSectionTitleJa: '本月の種まき動画',
        featuredSectionTitleZhCn: '本月种草视频',
        featuredSectionDescriptionJa: 'まずは地域の空気を見せてから、礼盒の食べ方・飲み方へつなげます。',
        featuredSectionDescriptionZhCn: '先展示地域风土，再把用户带到礼盒的吃法和喝法里。',
        listSectionTitleJa: '公開中の動画一覧',
        listSectionTitleZhCn: '已公开视频列表',
        listSectionDescriptionJa: '動画ごとに、地域ストーリー、配餐、ギフトとしての伝え方を見比べられます。',
        listSectionDescriptionZhCn: '可以按视频对比地域故事、配餐逻辑和礼盒卖点。',
        recipeSectionTitleJa: '動画と一緒に売りたい配餐',
        recipeSectionTitleZhCn: '和视频一起主推的配餐内容',
        recipeSectionDescriptionJa: '動画で興味をつくったあと、実際に試せる小皿レシピへつなげます。',
        recipeSectionDescriptionZhCn: '视频先制造兴趣，接着把用户带到可以实际尝试的佐酒小菜。',
        bottomPrimaryCtaLabelJa: '会員登録',
        bottomPrimaryCtaLabelZhCn: '注册会员',
        bottomPrimaryCtaHref: '/register',
        bottomSecondaryCtaLabelJa: '相談する',
        bottomSecondaryCtaLabelZhCn: '咨询礼盒用途',
        bottomSecondaryCtaHref: '/contact',
        featuredVideoId: video.id,
      },
    });
  });

  console.log('Niigata campaign content applied.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
