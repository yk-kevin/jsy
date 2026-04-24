# 酒と旅するギフトボックス 運用手順書

## 1. 目的
この手順書は、運用担当者がテスト環境で CMS を使い、トップページ、礼盒、動画、FAQ、問い合わせ、メールマガジン登録状況を確認・更新するための基本手順をまとめたものです。

本サイトは「日本酒、郷土料理、レシピカード、動画導線をひとつの体験として届ける」サービスサイトです。運用では、単に商品情報を登録するのではなく、毎月のテーマ、地域ストーリー、食卓シーン、動画での導入を一貫した内容として整えることを重視します。

## 2. 環境情報
### テスト環境
- 公開 URL: `https://giftbox-test.dr-coffee.com`
- 運営画面: `https://giftbox-test.dr-coffee.com/ops`
- CMS 一覧: `https://giftbox-test.dr-coffee.com/ops/content`

### ローカル環境
- 公開サイト: `http://localhost:3000`
- 運営画面: `http://localhost:3000/ops`

ローカルで起動する場合:

```bash
npm run dev
```

## 3. ログイン手順
1. `https://giftbox-test.dr-coffee.com/ops` を開きます。
2. アクセストークン入力欄に、管理者から共有された `OPS_ACCESS_TOKEN` を入力します。
3. 「ログインする」を押します。
4. ログイン後、運営ダッシュボードまたは CMS 入口が表示されます。

注意:
- アクセストークンは `.env` や Kubernetes Secret で管理します。
- アクセストークンを Git、Markdown、チャットの公開ログ、画面キャプチャに残さないでください。
- テスト環境では `OPS_ACCESS_TOKEN` が `giftbox-service-site-env` Secret から注入されます。

## 4. 運営画面でできること
運営画面は大きく次の用途に分かれます。

- 問い合わせの確認
- メールマガジン登録状況の確認
- 会員登録状況の確認
- CMS コンテンツの作成・編集
- CSV エクスポート

現在の CMS はフル page builder ではなく、固定スキーマの軽量 CMS です。運用担当者は決められた入力欄に沿って、ページ単位・コンテンツ単位で文言や表示内容を管理します。

## 5. CMS メニュー
CMS 入口:

```text
/ops/content
```

主な編集対象:

| メニュー | 用途 |
| --- | --- |
| Home Settings | トップページの Hero、主役礼盒、Concept、主推動画、ニュース導線を管理 |
| News | お知らせを管理 |
| Concepts | トップページのコンセプト説明を管理 |
| Boxes | 礼盒本体、関連する日本酒、レシピ、動画を管理 |
| Sakes | 日本酒情報を管理 |
| Recipe Cards | レシピカード、料理説明、QR 導線を管理 |
| Videos | YouTube 動画、概要、関連 CTA を管理 |
| Service Page | サービス紹介ページを管理 |
| Experience Page | 体験内容ページを管理 |
| Video Page Settings | 動画とレシピページの見出し、月度主推、次推動画を管理 |
| FAQ | FAQ 項目を管理 |
| FAQ Page | FAQ ページ全体の見出しや導線を管理 |

## 6. 公開ステータスの考え方
多くの CMS レコードには `status` があります。

| status | 意味 |
| --- | --- |
| DRAFT | 下書き。公開サイトには表示しません。 |
| PUBLISHED | 公開。公開 API と公開ページに表示されます。 |
| ARCHIVED | アーカイブ。運用上残すが公開サイトには表示しません。 |

公開ページと公開 API は原則として `PUBLISHED` のみ返します。テスト中のコンテンツを誤って表示したくない場合は、必ず `DRAFT` にしてください。

## 7. トップページ更新手順
トップページは主に `Home Settings` と関連コンテンツから構成されます。

### 7.1 Hero を更新する
1. `/ops/content/home-settings` を開きます。
2. Hero の見出し、説明、CTA、注意文を編集します。
3. 保存後、トップページを確認します。

確認 URL:

```text
https://giftbox-test.dr-coffee.com/
```

### 7.2 Concept を更新する
1. `/ops/content/concepts` を開きます。
2. 対象 Concept を編集します。
3. `title`、`subtitle`、`body` を整えます。
4. 右側に表示される 3 つの要点は、それぞれタイトルと説明を分けて入力します。
5. `Home Settings` で `activeConceptId` に選ばれていることを確認します。

運用メモ:
- 3 つの要点は同じ説明文を繰り返さないでください。
- 例: 地域ストーリー、配餐の説得力、動画導線のように役割を分けます。

### 7.3 月度主推礼盒を更新する
1. `/ops/content/boxes` で対象の礼盒を作成または編集します。
2. 日本酒、レシピカード、動画との関連を設定します。
3. Home 表示用の badge、title、summary、CTA を入力します。
4. `/ops/content/home-settings` で `featuredBoxId` に対象礼盒を設定します。

運用メモ:
- トップページでは、礼盒単体ではなく「今月どんな体験を売るのか」を伝えます。
- 例えば新潟清酒を推す場合は、米、水、雪国、発酵つまみ、ゆっくり飲む食卓シーンを一貫して表現します。

## 8. 動画運用手順
動画は `VideoContent` と `Video Page Settings` に分かれます。

### 8.1 動画本体を登録する
1. `/ops/content/videos` を開きます。
2. 新規作成または既存動画を編集します。
3. YouTube URL を入力します。
4. タイトル、概要、本文、ストーリーテーマ、配餐メモ、QR ガイダンスを入力します。
5. `status` を `PUBLISHED` にします。

### 8.2 動画ページの月度主推を設定する
1. `/ops/content/video-page-settings` を開きます。
2. ページ見出し、説明文を編集します。
3. `featuredVideoId` に月度主推動画を選びます。
4. 必要に応じて次推動画を設定します。

確認 URL:

```text
https://giftbox-test.dr-coffee.com/videos
```

### 8.3 動画詳細ページを確認する
動画詳細ページは次の形式です。

```text
https://giftbox-test.dr-coffee.com/videos/{slug}
```

動画詳細は、深いリンク、SEO、礼盒詳細への CTA、関連レシピ確認のために残します。

## 9. FAQ 運用手順
FAQ は `FAQ` と `FAQ Page` に分かれます。

### 9.1 FAQ 項目を追加・編集する
1. `/ops/content/faq` を開きます。
2. 質問、回答、カテゴリ、表示順を入力します。
3. 公開する場合は `status` を `PUBLISHED` にします。
4. トップページにも出したい場合は `featured` または `showOnHome` を有効にします。

### 9.2 FAQ ページ全体を更新する
1. `/ops/content/faq-page` を開きます。
2. Hero 見出し、説明、カテゴリナビ、一覧見出しを編集します。
3. 保存後、FAQ ページを確認します。

確認 URL:

```text
https://giftbox-test.dr-coffee.com/faq
```

## 10. 問い合わせ・登録情報の確認
運営ダッシュボードでは、問い合わせ、メールマガジン登録、会員登録を確認できます。

主な操作:

- 問い合わせステータスの変更
- 問い合わせ CSV 出力
- メールマガジン登録 CSV 出力
- 会員登録 CSV 出力

ステータス運用例:

| ステータス | 使い方 |
| --- | --- |
| NEW | 未対応 |
| IN_PROGRESS | 対応中 |
| RESPONDED | 返信済み |
| CLOSED | 完了 |

## 11. 言語運用
本サイトは日本語を公開デフォルトとします。

- 日本語 `ja`: 公開サイト向けの正式文言
- 簡体字中国語 `zh-CN`: 内部確認用

運用ルール:

- 日本語欄を必ず先に整えます。
- `zh-CN` はテスト確認用であり、公開 IA の主言語ではありません。
- 画像内に文字を入れる場合も、日本語を優先します。

## 12. 公開前チェックリスト
コンテンツを公開する前に、次を確認してください。

- 対象レコードの `status` が `PUBLISHED` になっている。
- トップページ、詳細ページ、動画ページで表示崩れがない。
- YouTube 動画がページ内で再生できる。
- 礼盒、酒、レシピ、動画の関係が一致している。
- CTA のリンク先が存在する。
- FAQ のカテゴリと表示順が自然である。
- 日本語文言が公開に耐える品質になっている。
- `zh-CN` のテスト文言が日本語公開文脈を壊していない。

## 13. デプロイ手順
### 13.1 事前確認
ローカルで確認します。

```bash
npm run build
```

Prisma migration がある場合:

```bash
npx prisma migrate deploy
npx prisma generate
```

### 13.2 Docker イメージ作成
PowerShell 例:

```powershell
$tag = "cms-update-$(Get-Date -Format yyyyMMdd-HHmmss)"
$image = "dr-acr-registry.cn-hangzhou.cr.aliyuncs.com/dr-coffee/giftbox-service-site:$tag"

docker build -t $image .
docker push $image

$image
```

Digest を確認します。

```powershell
docker buildx imagetools inspect $image
```

## 14. 月度テーマ運用例
例: 新潟清酒と発酵つまみ礼盒

運用の考え方:

- 新潟の米、水、雪国の印象を最初に伝える。
- 純米酒は「ゆっくり飲む食中酒」として見せる。
- 麹漬け、味噌、白身魚、軽い前菜など、発酵の旨みを配餐の軸にする。
- 動画は補足ではなく、最初に興味を作る入口として扱う。
- ギフト文脈では「普通の贈り物」ではなく、「食べ方、飲み方を知っている人に刺さる一箱」として表現する。

更新対象:

- `Home Settings`
- `Concepts`
- `Boxes`
- `Sakes`
- `Recipe Cards`
- `Videos`
- `Video Page Settings`
- 必要に応じて `FAQ`

## 15. 運用上の注意
- 決済、定期課金、配送管理は現在のフェーズでは実装対象外です。
- 公開前提の文言は日本語を優先してください。
- CMS で表示される中国語は内部確認用です。
- 動画 URL を変更した場合は、トップページ、動画一覧、動画詳細で再生確認してください。
- Secret や DB 接続情報はドキュメントや Git に書かないでください。
- RDS 接続が不安定な場合、CMS 操作は保存に失敗する可能性があります。先にネットワークを復旧してください。
