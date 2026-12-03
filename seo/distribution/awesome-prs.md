# Awesome-List & MCP Registry PR Pack

Verified against upstream repository schemas and `CONTRIBUTING.md` on 2026-12-03.
Review and submit each PR manually once the prerequisites are met.

---

## 1. Official MCP Registry (`registry.modelcontextprotocol.io`) — Do First!
`public-root/server.json` is already committed in `liso-fluttter` (`459cb55`).

**Steps (after running `export-public.sh` and tagging the first `liso` CLI GitHub release):**
```bash
# Install official publisher CLI
brew install mcp-publisher   # or see https://modelcontextprotocol.io/registry

# Authenticate with GitHub (must have publish access to Liso-Vault/liso)
mcp-publisher login github

# Publish from the root of the public Liso-Vault/liso repo
mcp-publisher publish
```

---

## 2. Glama (`glama.ai/mcp/servers`) — Required Before `awesome-mcp-servers` PR
`public-root/glama.json` (`maintainers: ["oliverbytes"]`) is already committed in `liso-fluttter` (`459cb55`).

1. Run `export-public.sh` so `glama.json` is live at `https://github.com/Liso-Vault/liso/blob/main/glama.json`.
2. Sign in to `https://glama.ai/mcp/servers` with GitHub (`oliverbytes`) and claim `Liso-Vault/liso`.
3. Once your Glama listing URL is live (e.g. `https://glama.ai/mcp/servers/@Liso-Vault/liso`), add the Glama badge/link to `public-root/README.md` (and optionally `lisovault.com/cli-mcp`) so `punkpeye/awesome-mcp-servers`'s automated backlink check passes!

---

## 3. PR Draft: `punkpeye/awesome-mcp-servers`
- **Target repo:** `https://github.com/punkpeye/awesome-mcp-servers`
- **File to edit:** `README.md` under **Security** (maintain strict alphabetical order under `L`)
- **Prerequisite:** Glama listing claimed + Glama backlink live in `Liso-Vault/liso` `README.md` (per `CONTRIBUTING.md`).

**Exact line to add (alphabetical under `Security`):**
```markdown
- [Liso-Vault/liso](https://github.com/Liso-Vault/liso) 📇 🏠 🍎 🪟 🐧 - Open-source zero-knowledge password manager and encrypted file vault with a 36-tool approval-gated MCP server (`liso mcp`), scoped `la1` tokens, desktop biometric/OS approvals, and `run_with_secrets` output redaction.
```

**PR Title:**
`Add Liso Vault MCP Server (Liso-Vault/liso)`

**PR Description:**
```markdown
Adds [Liso-Vault/liso](https://github.com/Liso-Vault/liso) under **Security** in alphabetical order.

- **What it does:** 36-tool local MCP server (`liso mcp`, Apache-2.0) built into the open-source `liso` CLI for zero-knowledge password & encrypted file vaults, featuring cryptographically scoped `la1` agent tokens, desktop biometric or native OS approvals, `run_with_secrets` stdout/stderr redaction, cryptographic hard blocks on recovery phrases/master passwords, and a hash-chained local audit log.
- **Glama listing & backlink:** Listed at `https://glama.ai/mcp/servers/@Liso-Vault/liso` with backlink included in `Liso-Vault/liso/README.md`.
- **Docs:** https://lisovault.com/cli-mcp
```

---

## 4. PR Draft: `awesome-selfhosted/awesome-selfhosted-data`
- **Target repo:** `https://github.com/awesome-selfhosted/awesome-selfhosted-data`
- **File to create:** `software/liso.yml` (verified against `software/bitwarden.yml` schema)
- **Prerequisite:** First tagged public release on `Liso-Vault/liso` (`export-public.sh` pushed).

**Exact file `software/liso.yml`:**
```yaml
name: Liso
website_url: https://lisovault.com/
description: Zero-knowledge password manager and encrypted file vault with serverless Cloudflare Workers sync, built-in 2FA, Safety Numbers sharing, and CLI/MCP.
licenses:
  - AGPL-3.0
platforms:
  - Nodejs
tags:
  - Password Managers
source_code_url: https://github.com/Liso-Vault/liso
depends_3rdparty: true
```

**PR Title:**
`Add Liso (Password Managers)`

**PR Description:**
```markdown
Adds [Liso](https://lisovault.com/) (`software/liso.yml`) under **Password Managers**.

- **License:** AGPL-3.0-only for the sync server (`server/sync`), Flutter apps, and MV3 browser extension; Apache-2.0 for the Vault v2 crypto spec, SDKs, CLI/MCP, and `selfhost/` deployment scripts.
- **Self-hosting:** Deploys directly to Cloudflare Workers Free (Durable Objects + D1 + optional R2) with `selfhost/deploy.sh`, zero paywalls, and `REGISTRATION_MODE=owner` by default (`depends_3rdparty: true` because production sync targets Cloudflare Workers).
- **Self-hosting docs:** https://lisovault.com/self-host
```
