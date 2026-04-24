# 導入・デプロイ手順

## 1. 本資料の目的
本資料は、本サービスサイトを Docker 環境で導入・更新する際の基本手順を整理したものです。

## 2. 前提条件
デプロイ作業にあたっては、以下を事前にご用意ください。

- Docker が利用できるサーバー
- 接続可能な MySQL 環境
- コンテナレジストリへイメージを push できる権限
- サーバーへ `.env` を配置できる権限

## 3. 環境変数ファイルの準備
`.env.example` を参考に、実運用向けの `.env` を作成してください。

```bash
cp .env.example .env
```

### 設定時の注意事項
- ファイルは UTF-8 BOM なしで保存してください
- 記載形式は `KEY=value` としてください
- `DATABASE_URL` は `mysql://` 形式で設定してください
- Docker の `--env-file` 利用時は、値を `"` で囲まない運用を推奨します

## 4. 必須環境変数
| 変数名 | 用途 |
| --- | --- |
| `DATABASE_URL` | MySQL 接続文字列 |
| `APP_URL` | サーバー側で利用する公開 URL |
| `NEXT_PUBLIC_SITE_URL` | フロントエンド側で利用する公開 URL |
| `OPS_ACCESS_TOKEN` | `/ops` 管理画面用トークン |
| `SESSION_COOKIE_NAME` | 会員ログイン用 Cookie 名 |
| `OPS_SESSION_COOKIE_NAME` | 運用画面用 Cookie 名 |

## 5. 環境変数設定例
以下は設定例です。実際の値は利用環境に合わせて置き換えてください。

```env
DATABASE_URL=mysql://user:password@db-host:3306/giftbox_service_site
APP_URL=https://example.com
NEXT_PUBLIC_SITE_URL=https://example.com
OPS_ACCESS_TOKEN=replace-with-secure-token
SESSION_COOKIE_NAME=giftbox_session
OPS_SESSION_COOKIE_NAME=giftbox_ops_session
```

## 6. 機密情報の取り扱い
以下の情報は機密情報として取り扱ってください。

- `DATABASE_URL` に含まれる接続情報
- `OPS_ACCESS_TOKEN`

Git へ含めず、サーバーまたは Secret 管理へ分離する運用を推奨します。

## 7. 事前確認
ローカルまたは検証環境で、以下の確認を推奨します。

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run build
```

## 8. Docker イメージ作成
```bash
docker build -t <registry>/<namespace>/giftbox-service-site:latest .
```

## 9. Docker イメージ push
```bash
docker push <registry>/<namespace>/giftbox-service-site:latest
```

## 10. サーバー側デプロイ
サーバーへ `.env` を配置したうえで、以下の順に実行してください。

```bash
docker pull <registry>/<namespace>/giftbox-service-site:latest
docker run --rm --env-file /path/to/.env <registry>/<namespace>/giftbox-service-site:latest npm run prisma:migrate:deploy
docker rm -f giftbox-service-site 2>/dev/null || true
docker run -d \
  --name giftbox-service-site \
  --restart unless-stopped \
  --env-file /path/to/.env \
  -e NODE_ENV=production \
  -e HOSTNAME=0.0.0.0 \
  -e PORT=3000 \
  --log-opt max-size=50m \
  --log-opt max-file=3 \
  -p 3000:3000 \
  <registry>/<namespace>/giftbox-service-site:latest
```

## 11. デプロイ後確認
```bash
docker ps | grep giftbox-service-site
docker logs --tail 100 giftbox-service-site
curl -I http://127.0.0.1:3000
```

## 12. 補足
- Prisma migration はコンテナ起動前に実行してください
- `.env` の文字コードと書式不備は起動エラーの原因になります
- Kubernetes を利用する場合は `Secret` / `ConfigMap` での注入を想定しています
