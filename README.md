# Gift Box Service Site

本リポジトリは、「日本酒と旅するギフトボックス」向けサービスサイトの実装一式を管理するためのものです。  
公開サイトと運用画面を同一リポジトリ内で管理しています。

## 構成概要
- 公開サイト
- 会員登録 / ログイン / マイページ基盤
- お問い合わせ / ニュースレター登録導線
- 動画 / レシピ導線
- `/ops` 配下の運用画面

## 技術構成
- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma
- MySQL
- Docker

## ローカル起動
```bash
npm install
npm run dev
```

公開サイト:
`http://localhost:3000`

運用画面:
`http://localhost:3000/ops`

## お客様向け資料
- [サイトご利用案内](docs/site-usage.md)
- [導入・デプロイ手順](docs/deployment.md)
- [ご確認事項ヒアリングシート](docs/client-questionnaire.md)
- [今後の検討事項整理](docs/client-next-steps.md)

## 主な環境変数
- `DATABASE_URL`: MySQL 接続先
- `APP_URL`: サイトの公開 URL
- `NEXT_PUBLIC_SITE_URL`: フロントエンド参照用の公開 URL
- `OPS_ACCESS_TOKEN`: `/ops` 管理画面用トークン
- `SESSION_COOKIE_NAME`: 会員ログイン用 Cookie 名
- `OPS_SESSION_COOKIE_NAME`: 運用画面用 Cookie 名

## 補足
- この段階では決済や定期課金管理は含んでいません。
- 日本語を基準にした公開サイト構成です。
