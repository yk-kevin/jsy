# YouTube 联动体验实施方案

## 1. 文档目的

本文用于给当前仓库的 YouTube 联动体验功能形成一份可审核、可执行、贴合现状的实施方案。

约束如下：

- 以 `specs/00-product-spec.md` 和 `specs/01-phased-delivery-plan.md` 为准
- 基于当前仓库已有结构：Next.js App Router、Prisma、现有 `/ops` 受保护入口、现有 `/videos` 与 `/experience` 页面
- 不把范围扩展成复杂 CMS、完整后台、视频托管平台或会员视频系统
- 目标是把“礼盒 -> 食谱卡 -> QR -> YouTube -> 体验闭环”从概念展示推进到可运营、可维护、可解释的产品能力

## 2. 当前仓库现状

结合当前代码，YouTube 相关体验已经有方向，但还没有“坐实”：

- 首页、`/service`、`/experience`、`/videos` 都已经在文案层面说明了视频体验的重要性
- `app/videos/page.tsx` 当前仍是静态展示页，使用硬编码主题与占位图
- `app/experience/page.tsx` 已经说明了体验流程，但没有和真实视频内容形成数据绑定
- `docs/content-model.md` 里只有较轻量的 `VideoRecipeEntry`，不足以支撑运营维护与前台完整表达
- 当前仓库已经新增了受保护的 `/ops` 运营入口，这为“轻量内容维护”提供了现实落点
- Phase 1 spec 明确允许 “code-managed content placeholders or simple CMS-ready content model”，但明确排除了复杂 admin tooling

结论：方向已存在，但现在的视频区更像展示意图，不是一个真正能支撑业务说明、内容维护和用户转化的功能系统。

## 3. 什么叫“把 YouTube 联动体验坐实”

这里的“坐实”不等于把 `/videos` 页面做得更好看，而是同时满足以下五点：

1. 前台用户能一眼看明白视频不是装饰，而是礼盒体验的一部分。
2. 网站能具体说明“礼盒、食谱卡、QR、YouTube、餐桌体验”之间的顺序关系。
3. 运营人员能自己维护 YouTube URL、展示标题、摘要、排序、发布状态，而不是每次改代码。
4. 前台各页面读取同一套视频内容数据，不再首页一份、体验页一份、视频页一份各写各的。
5. 视频内容除了可看，还要承担业务作用：导向咨询、注册、newsletter，或承接品牌信任建立。

如果只做到“前台能嵌一个 YouTube iframe”，那只是接入了视频，不叫把 YouTube 联动体验坐实。

## 4. 产品判断：用户真正买的是什么

从现有 spec 与页面信息来看，客户卖的不是单一商品，而是下面这个复合型体验：

- 礼盒本体
- 食谱卡与地域/搭配说明
- QR 扫码动作
- YouTube 视频引导
- 从开箱到餐桌的完整体验闭环

所以 YouTube 在产品里的角色不是“内容素材位”，而是：

- 降低用户理解和动手门槛
- 放大礼盒内容的可感知价值
- 延长开箱后的体验时长
- 支撑分享、传播和注册转化

这意味着实现重点不应只盯视频播放本身，而应盯“是否把体验路径讲清楚并做成可运营能力”。

## 5. 前台应该如何讲清“礼盒 -> 食谱卡 -> QR -> YouTube -> 体验闭环”

### 5.1 信息表达原则

前台必须让用户在不阅读长段说明的情况下，也能理解这个链路：

1. 收到礼盒
2. 看到食谱卡和说明卡
3. 扫描 QR
4. 进入 YouTube 观看步骤/搭配/故事
5. 在餐桌上完成体验

表达重点不是“我们有视频”，而是“视频帮助礼盒完成体验价值”。

### 5.2 具体页面分工建议

#### A. 首页 `/`

首页负责做第一层导线，不负责讲全细节。

建议首页保留并强化以下角色：

- 继续保留“视频不是补充，而是开箱后体验导线”的位置
- 首页只展示 1 条精选视频内容或精选体验主题
- 展示文案必须同时出现以下元素中的至少 3 个：礼盒、食谱卡、QR、YouTube、体验
- CTA 不只写“看视频”，而要写成“查看体验内容”或“查看视频与食谱”

首页的职责是让用户知道这不是普通礼盒。

#### B. 服务页 `/service`

服务页负责讲“为什么这种设计有价值”。

建议保留当前结构，并把视频相关模块明确为体验构成的一部分：

- 礼盒组成
- 食谱卡作用
- QR 的作用
- 视频如何降低料理和搭配门槛
- 为什么这能区别于普通礼盒

服务页的职责是回答“这个产品到底卖什么”。

#### C. 体验页 `/experience`

体验页负责讲“体验流程如何发生”。

建议将其升级为“闭环说明页”：

- 用 4 到 5 步流程明确展示顺序
- 每一步都对应真实可维护的数据内容
- 页面中间增加一个“样板体验”区块，绑定一条精选视频内容
- 不是抽象讲体验，而是用真实主题示例讲一遍体验

体验页的职责是回答“用户拿到后会经历什么”。

#### D. 视频页 `/videos`

视频页负责承接具体内容消费和转化。

建议把它从“静态主题展示页”改为“内容中心”：

- 列表展示已发布视频内容
- 每条内容显示：
  - 标题
  - 摘要
  - 对应礼盒/主题
  - 适合什么场景
  - 观看 CTA
- 顶部保留一段短说明，明确视频与礼盒的关系
- 支持“精选内容”置顶

视频页的职责是回答“有哪些体验内容可以看，它们和礼盒是什么关系”。

#### E. 视频详情页 `/videos/[slug]`

这是本方案里最关键的新增页面。

建议内容结构如下：

- YouTube 嵌入播放器
- 视频标题与摘要
- 对应礼盒/主题说明
- 对应食谱卡说明
- QR 的引导语
- 搭配建议 / 食用建议
- 地域故事或主题故事
- CTA：咨询、注册、newsletter 任选其二

视频详情页的职责是回答“这条视频如何回到业务价值，而不是孤立内容”。

## 6. 运营侧如何维护 YouTube URL、展示文案、排序、发布状态

### 6.1 运营目标

运营侧第一版不是做大后台，而是做一个最小可用内容维护入口，让非开发人员可以完成以下动作：

- 新增一条 YouTube 内容
- 修改展示标题与摘要
- 设置显示顺序
- 设置是否发布
- 设置是否精选
- 绑定它对应的礼盒/主题/体验说明

### 6.2 建议的运营入口

基于当前仓库已有 `/ops` 受保护入口，建议新增以下轻量内容页：

- `/ops/content/videos`
- `/ops/content/videos/new`
- `/ops/content/videos/[id]`

不另外新建一套管理员系统，不引入复杂权限模型，沿用当前 `OPS_ACCESS_TOKEN + httpOnly cookie` 方式。

### 6.3 运营表单建议字段

第一版表单建议提供以下字段：

- YouTube URL
- 自动解析出的 YouTube Video ID
- 中文方案阶段说明字段可写，但最终 UI 默认仍以日文内容为主
- 日文标题
- 日文摘要
- 日文详情说明
- CTA 文案
- CTA 链接
- 对应礼盒标识
- 对应食谱卡标题
- QR 引导文案
- 搭配说明
- 地域/主题故事
- 缩略图来源方式
  - 使用 YouTube 默认缩略图
  - 使用自定义图片 URL
- 是否精选
- 发布状态
- 排序值
- 公开可见性

### 6.4 运营列表页能力

列表页第一版建议具备：

- 按状态查看：草稿 / 已发布
- 查看排序
- 查看是否精选
- 查看对应礼盒/主题
- 进入编辑页
- 快速发布/下线

第一版不要求：

- 批量导入
- 富文本编辑器
- 多角色审批
- 操作审计日志

## 7. 建议的数据模型

### 7.1 设计原则

数据模型要同时满足两件事：

- 当前 phase 可以快速实现
- 后续扩展会员限定、内容分组、更多体验模块时不需要推翻重来

### 7.2 建议新增实体：`VideoContent`

建议在 Prisma 中新增一个面向前台与运营共用的内容实体。

建议字段如下：

- `id`
- `slug`
- `titleJa`
- `summaryJa`
- `bodyJa`
- `youtubeUrl`
- `youtubeVideoId`
- `thumbnailMode`
- `thumbnailUrl`
- `ctaLabelJa`
- `ctaHref`
- `relatedBoxSlug`
- `recipeCardTitleJa`
- `qrLabelJa`
- `pairingNotesJa`
- `storyThemeJa`
- `visibility`
- `status`
- `isFeatured`
- `sortOrder`
- `publishedAt`
- `createdAt`
- `updatedAt`

### 7.3 枚举建议

建议补充以下枚举：

- `VideoContentStatus`
  - `DRAFT`
  - `PUBLISHED`
  - `ARCHIVED`

- `VideoContentVisibility`
  - `PUBLIC`
  - `UNLISTED_FUTURE_MEMBER`

- `ThumbnailMode`
  - `YOUTUBE_DEFAULT`
  - `CUSTOM_URL`

### 7.4 关于是否需要单独的体验编排实体

第一版不强制新增第二张复杂表。

建议策略：

- 先用 `VideoContent` 承载“礼盒、食谱卡、QR、故事、CTA”这些前台需要展示的核心字段
- 如果后面发现 `/experience` 页面需要独立编排多个模块，再进入下一阶段时考虑新增 `ExperienceFlowContent`

这可以避免在当前 phase 过度设计。

## 8. 建议的页面结构

### 8.1 公共页面

- `/videos`
  - 视频/食谱内容中心
  - 展示已发布内容
  - 支持精选置顶

- `/videos/[slug]`
  - 单条视频详情页
  - YouTube 嵌入 + 礼盒体验说明 + CTA

- `/experience`
  - 引入真实精选内容，做“体验闭环样板”

- `/`
  - 首页只接一条精选内容，做导流

### 8.2 运营页面

- `/ops/content/videos`
  - 列表页

- `/ops/content/videos/new`
  - 新建页

- `/ops/content/videos/[id]`
  - 编辑页

## 9. 建议的 API 结构

基于当前项目约定，建议 API 放在 `app/api/*` 下。

### 9.1 运营侧 API

- `GET /api/ops/content/videos`
  - 获取运营列表数据

- `POST /api/ops/content/videos`
  - 新增一条视频内容

- `GET /api/ops/content/videos/[id]`
  - 获取单条内容详情

- `PATCH /api/ops/content/videos/[id]`
  - 更新内容

- `POST /api/ops/content/videos/[id]/publish`
  - 发布内容

- `POST /api/ops/content/videos/[id]/unpublish`
  - 下线内容

### 9.2 前台读取方式

前台页面优先通过服务端直接读 Prisma，不强制额外绕一层公开 API。

理由：

- 当前项目是 Next App Router，服务端读库更直接
- 前台列表页和详情页主要是 SSR/Server Component 内容展示
- 可以减少无意义的中转层

需要单独 API 的只有运营表单和后续可能的外部集成场景。

## 10. 验收标准建议

下面这些条件同时成立，才算这条功能真正“坐实”。

### 10.1 前台体验验收

- 用户能在首页、服务页、体验页或视频页中明确理解视频是礼盒体验的一部分
- `/videos` 不再是静态硬编码主题，而是读取真实内容数据
- 用户可以进入 `/videos/[slug]` 查看单条视频详情
- 视频详情页不只有播放器，还能看到礼盒、食谱卡、QR、搭配、故事、CTA 等说明
- `/experience` 页面能绑定一条真实精选内容，而不是只展示抽象说明

### 10.2 运营能力验收

- 运营人员无需改代码即可新增一条 YouTube 内容
- 运营人员可以修改标题、摘要、排序、发布状态、精选状态
- 运营人员保存后，前台页面能正确显示更新结果
- 下线内容后，公共 `/videos` 页面不再展示该内容

### 10.3 架构验收

- 首页、`/experience`、`/videos`、`/videos/[slug]` 使用同一套内容源
- 内容模型支持未来扩展会员限定可见性，但当前 phase 不强行实现会员视频
- 方案不依赖复杂后台系统，也不引入超出当前 repo 风格的大型基础设施

## 11. 当前 phase 可做与暂不做的边界

### 11.1 当前 phase 可做

结合当前 spec 与仓库状态，下面这些属于当前阶段合理范围：

- 新增 `VideoContent` 内容模型
- 在现有 `/ops` 下增加轻量视频内容维护页面
- 把 `/videos` 从静态页改为真实内容列表
- 新增 `/videos/[slug]` 详情页
- 在 `/experience` 中接入一条精选内容
- 在首页接入精选视频内容 teaser
- 统一前台视频相关内容读取逻辑
- 预留 `visibility` 字段，为未来会员限定做结构准备

### 11.2 当前 phase 不建议做

下面这些不建议放进这一轮：

- 自建视频上传与存储
- 自定义视频在线播放器平台
- 复杂 CMS 或多角色后台
- 富文本内容编排系统
- 批量导入、批量审核、操作审计
- 会员限定视频实际权限系统
- 视频观看历史、继续播放、收藏等会员功能
- 与 YouTube Data API 深度同步统计

### 11.3 为什么这样划分

原因是当前 spec 虽然要求 YouTube embedding 和 video-entry design，但同时明确排除了复杂 admin tooling。

因此最合适的切法是：

- 当前阶段把“可运营的视频体验闭环”做起来
- 不把范围膨胀成内容平台项目

## 12. 推荐实施顺序

建议按下面顺序推进：

1. 先补 Prisma 数据模型与枚举
2. 实现 `/ops/content/videos` 轻量维护能力
3. 改造 `/videos` 为真实列表页
4. 新增 `/videos/[slug]` 详情页
5. 把 `/experience` 绑定精选内容
6. 最后把首页视频 teaser 接入真实数据

这个顺序的好处是先把“运营可维护”做实，再让前台全部吃同一份内容。

## 13. 核心结论

这条功能线的关键不是“再做一个视频模块”，而是把 YouTube 变成礼盒体验的一部分，并让运营能持续维护它。

建议的落点是：

- 用现有 `/ops` 做轻量内容维护
- 用一个 `VideoContent` 模型统一前台与运营数据
- 新增 `/videos/[slug]` 作为体验闭环的关键承接页
- 让首页、体验页、视频页讲的是同一套真实内容，而不是三套静态文案

这样做，才能真正回答客户会关心的问题：

- 这是不是一个“卖体验”的礼盒服务？
- 视频是不是在产品里真的有作用？
- 后续运营是不是能自己更新，不用每次找开发？

如果本方案获批，下一步即可把它拆成一个面向开发执行的实施清单。
## Implementation Update

The repository now includes a CMS-backed Phase 1 implementation that turns this plan into working application structure:

- `/ops/content` is the protected CMS entry and reuses the existing ops token login instead of adding a separate CMS account system.
- Prisma now contains CMS entities for `News`, `Concept`, `Box`, `Sake`, `RecipeCard`, `VideoContent`, `HomeSettings`, and the required relation tables.
- `RecipeCard.primaryVideoId` is the structured QR handoff target for Phase 1, so QR guidance resolves to a site-owned video detail page instead of a loose URL field.
- Public read APIs now exist for `/api/home`, `/api/boxes/[slug]`, `/api/videos`, and `/api/videos/[slug]`.
- Public pages `/`, `/experience`, `/videos`, `/videos/[slug]`, and `/boxes/[slug]` now consume the same CMS-backed content graph.
- The implementation keeps the current Phase 1 boundary: lightweight CMS, no separate RBAC system, no media library, no regions table, and no QR bulk tooling.

This document should now be read together with the CMS Phase 1 implementation in code rather than as a future-only concept note.
