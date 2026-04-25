## Connection Rules

- Unless the user explicitly overrides the target, interpret "deploy", "发布", "应用上线", or similar wording as deploying to `app-prod-01` at `160.16.89.206`.
- For `app-prod-01`, prefer the helper script:

```powershell
powershell -ExecutionPolicy Bypass -File "C:\Users\wult\.codex\skills\deploy-server-runbook\scripts\connect-saved-host.ps1" -Target app-prod-01 -RemoteCommand "whoami && hostname"
```

- For `db-prod-01`, the saved method is password-based root SSH. Use one-off operator commands or ask the user only if an interactive session is unavoidable.
- Do not paste stored secrets into the chat unless the user explicitly asks for them.

## Deployment Defaults

- Assume production intent unless the user says staging or test
- Default application deployment host: `app-prod-01` (`160.16.89.206`)
- Default database and middleware host: `db-prod-01` (`160.16.56.58`)
- Default topology for this environment: host-level Nginx on `app-prod-01`, application container behind `127.0.0.1:3000`, MySQL and Redis on `db-prod-01`
- Prefer remote shared connection values from `/opt/env/shared.env` on `app-prod-01` when rendering deployment environment files
- Default application release model on `app-prod-01`: pull the Git repository on the server, build on the server, then restart with Docker Compose
- Preferred persistent checkout root on `app-prod-01`: `/opt/apps/<app-name>/repo`
- If an app still uses registry-based deployment, treat that as an exception and verify registry reachability first
- Image packaging remains human-owned work when the user explicitly chooses an image-based release path
- Prefer Docker Compose for service lifecycle operations on these hosts
- Verify after changes with:
  - `docker compose ps`
  - `docker compose logs --tail=200`
  - service-specific health checks
  - app-to-database connectivity tests when relevant

## Preferred Release Flow

- For application deployments on `app-prod-01`, default to this sequence:
  - verify the server-side checkout path
  - `git fetch --all --prune`
  - `git checkout <target-branch-or-commit>`
  - `git pull --ff-only` when following a branch
  - refresh runtime env files if needed
  - `docker compose build`
  - `docker compose up -d`
  - run migrations and smoke checks as appropriate for the app
- Keep the build on the application server unless the user explicitly asks for a registry-based release.
- If the server-side checkout does not exist yet, create it once and reuse it for future deployments instead of re-uploading the codebase each time.

## Network Checks

- From `app-prod-01`, validate database/middleware reachability with:

```bash
nc -vz 160.16.56.58 3306
nc -vz 160.16.56.58 6379
```

- If a service is unreachable, separate:
  - host not reachable
  - TCP port blocked
  - SSH auth issue
  - container/process unhealthy

## Safety Notes

- Prefer source-IP allowlists or private networking for MySQL and Redis
- Avoid irreversible actions unless the user explicitly asks for them
- Treat image packaging as human-owned work when registry publishing is in play. For the default workflow, agent-owned work starts from updating the server-side Git checkout and building there.
- When credentials are changed, update both inventory files in this skill
