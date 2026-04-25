---
name: deploy-server-runbook
description: Persistent deployment runbook for this user's known servers, SSH methods, and production operating conventions. Use when Codex needs to deploy services, SSH into the saved hosts, verify connectivity, troubleshoot Docker Compose workloads, or operate the current app/database servers without re-asking for host, port, username, password, or private key details. Default all application deployment requests to host 160.16.89.206 unless the user explicitly says otherwise.
---

# Deploy Server Runbook

## Quick Start

- Read [references/server-inventory.md](references/server-inventory.md) for the saved hosts, roles, and credentials.
- Read [references/deployment-workflow.md](references/deployment-workflow.md) before production changes or connectivity checks.
- Use [scripts/connect-saved-host.ps1](scripts/connect-saved-host.ps1) for saved key-based SSH access from this Windows environment.
- Treat `app-prod-01` (`160.16.89.206`) as the default application deployment target.
- Treat server-side Git checkout plus server-side build-and-release as the default deployment model for application services.
- Prefer non-destructive checks first: identity, hostname, Docker status, logs, health checks, and port reachability.

## Workflow

1. Identify which saved host or host pair the request targets.
2. Load the matching connection method from `references/server-inventory.md`.
3. For app deployment work, verify the app host and, when relevant, its connectivity to the database/middleware host.
4. For application releases, prefer pulling the Git repository on the server, updating the target revision there, and building on the server with Docker Compose.
5. Before modifying production state, state the intended action briefly in commentary and then execute.
6. After changes, verify service health and report the outcome concisely.

## Guardrails

- Treat the saved credentials as sensitive local secrets. Do not echo them back to the user unless explicitly asked.
- Do not assume unknown hosts belong to this runbook. Ask only when the task targets a server not listed in the inventory.
- Do not open MySQL or Redis to the public internet. Prefer private networking or source-IP allowlists.
- Distinguish clearly between SSH auth failures, TCP reachability failures, host key issues, and service-level failures.
- For password-auth hosts, prefer one-off operator commands unless the user asks to migrate them to key-based access.

## Resources

### scripts/
- `connect-saved-host.ps1`: Run a command against a saved key-based host alias from this Windows environment.

### references/
- `server-inventory.md`: Human-readable host inventory and credentials.
- `server-inventory.json`: Structured host inventory for scripts.
- `deployment-workflow.md`: Connection patterns, verification steps, and production conventions.
