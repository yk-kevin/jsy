# Acceptance Criteria

## Ops CMS Token Login

- `POST /api/ops/login` は `x-forwarded-proto=https` または HTTPS のリクエストでは `Secure` 属性付きのセッション Cookie を返すこと。
- `POST /api/ops/login` は HTTP のリクエストでは `Secure` 属性なしのセッション Cookie を返し、HTTP 配下の `/ops` と `/ops/content/*` でもトークンログイン後に認証状態を維持できること。
- `hasOpsSession` による認証ガードは、HTTP/HTTPS のどちらで発行された `ops` セッションでも `/ops` への遷移後に `/ops/login` へ戻さないこと。

## Frontend Locale

- 公開フロントエンドは日本語表示のみとし、ヘッダーやその他の導線に言語切替 UI を表示しないこと。
- `LocaleProvider` は公開画面で `ja` を固定し、ブラウザ保存値に関わらず日本語表示を維持すること。
- CMS 編集画面の補助文言にも、簡体字中国語テスト導線や言語切替の案内を表示しないこと。
