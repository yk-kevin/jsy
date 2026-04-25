## Hosts

### `db-prod-01`

- Role: Database and middleware host for production-style single-node infrastructure
- Address: `160.16.56.58`
- Preferred OS assumption: Ubuntu 22.04/24.04
- Access method: SSH username `root` with password authentication
- Password: `jyWUuL0UKDue6GVP`
- Notes:
  - Intended to run MySQL and Redis with Docker Compose
  - App servers connect to this host for MySQL and Redis
  - Not the default application deployment target
  - Treat this host as sensitive because the credential is password-based

### `app-prod-01`

- Role: Application deployment host
- Address: `160.16.89.206`
- SSH port: `22`
- Access method: SSH username `deploy` with OpenSSH private key authentication
- Verified on 2026-04-25: `whoami` returned `deploy`, `hostname` returned `app-prod-01`
- Default target for future application deployment tasks
- Deployment convention: single-node application host with host-level Nginx in front of the app container
- Default release workflow: server-side Git pull, server-side Docker Compose build, then in-place restart
- Preferred persistent application checkout root: `/opt/apps/<app-name>/repo`
- Network verified on 2026-04-25:
  - `160.16.56.58:3306` reachable from `app-prod-01`
  - `160.16.56.58:6379` reachable from `app-prod-01`
- Deployment state verified on 2026-04-25:
  - Host Nginx returns `200` on `http://160.16.89.206`
  - Application container listens on `127.0.0.1:3000`
  - Container name: `giftbox-service-site`
  - Demo CMS data seeded and review content applied:
    - `homeSettings`: 1
    - `concepts`: 1
    - `boxes`: 1
    - `sakes`: 1
    - `recipes`: 1
    - `videos`: 1
    - `news`: 3
    - `faq`: 6
  - Current home demo titles:
    - Hero: `箱の中身だけでなく、届いた後の時間まで案内するギフトサイトです。`
    - Featured box: `新潟 発酵の晩酌ボックス`
- Private key:

```text
-----BEGIN OPENSSH PRIVATE KEY-----
b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAAAMwAAAAtzc2gtZW
QyNTUxOQAAACBGG4I7ADJdjl3gjdegW8PWccTp/BUBGt4aMOa0GnkVOwAAAKCbA8ZRmwPG
UQAAAAtzc2gtZWQyNTUxOQAAACBGG4I7ADJdjl3gjdegW8PWccTp/BUBGt4aMOa0GnkVOw
AAAECOf1L9gQp30g/89TofufaFxonhuQ+nFoRafBUmdKjQJkYbgjsAMl2OXeCN16Bbw9Zx
xOn8FQEa3how5rQaeRU7AAAAGmNvZGV4LWRlcGxveS0xNjAuMTYuODkuMjA2AQID
-----END OPENSSH PRIVATE KEY-----
```

## Relationship

- Default deployment mapping: deploy application services to `app-prod-01`
- `app-prod-01` is expected to access MySQL and Redis on `db-prod-01`
- Prefer `/opt/env/shared.env` on `app-prod-01` as the source of remote DB and Redis connection settings when deploying this environment
- Prefer a reusable server-side Git checkout for deployments instead of defaulting to registry pulls
- Active proxy topology:
  - Host Nginx on `app-prod-01`
  - Reverse proxy target `127.0.0.1:3000`
  - Application container `giftbox-service-site`
- When validating network reachability from app to database host, check:
  - `nc -vz 160.16.56.58 3306`
  - `nc -vz 160.16.56.58 6379`

## Secret Handling

- These credentials are stored locally for repeated operator use
- If the user later requests credential rotation, update this inventory immediately after the rotation is complete
