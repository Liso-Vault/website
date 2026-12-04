---
title: "Stop Putting API Keys in .env Files for AI Coding Agents"
published: true
description: "Plaintext .env files leak to AI IDE indexes, logs, and prompt injection. Replace them with scoped la1 tokens, biometric approvals, and run_with_secrets via liso mcp."
tags: security, mcp, ai, opensource
canonical_url: https://lisovault.com/blog/stop-putting-api-keys-in-env-files-for-ai-agents
cover_image: https://lisovault.com/og/blog-stop-putting-api-keys-in-env-files-for-ai-agents.png
---

*Originally published at [lisovault.com/blog/stop-putting-api-keys-in-env-files-for-ai-agents](https://lisovault.com/blog/stop-putting-api-keys-in-env-files-for-ai-agents).*

AI coding assistants like **Claude Code**, **Cursor**, **VS Code**, **Windsurf**, and **OpenAI Codex** routinely index workspace files, run terminal commands, and pass context to remote LLMs. Leaving plaintext API keys in `.env` files turns a single accidental `cat .env` or prompt injection into a live credential leak.

In **Liso 2** ([GitHub: Liso-Vault/liso](https://github.com/Liso-Vault/liso)), we built an Apache-2.0 CLI and a **36-tool Model Context Protocol (MCP) server (`liso mcp`)** specifically so coding agents can use vault secrets without ever seeing your master password, recovery phrase, or unscoped session keys.

## Why `.env` Files Break Down With AI Agents

Even when `.env` is listed in `.gitignore`, an autonomous coding agent running in your workspace can still read it during debugging or print environment variables to stdout—sending production tokens straight into the LLM conversation transcript.

Handing an agent an unscoped password-manager CLI session key is no better: a prompt-injected dependency could read personal logins, 2FA seeds, or production billing keys.

## The Three-Layer Defense in `liso mcp`

1. **Cryptographically scoped agent tokens (`la1.<id>.<key>`):** Each token wraps your vault key with XChaCha20-Poly1305 whose authenticated `kid` hashes the token ID, expiry, and profile policy (`--vault`, `--folder`, `--tag`, and permission flags). Editing the profile on disk invalidates the token, and normal CLI commands (`liso get`, `liso export`) refuse agent tokens with exit code `8`.
2. **Human-in-the-loop approvals outside the LLM:** Sensitive reads and mutations prompt for biometric confirmation in the Liso desktop app (HMAC-SHA256 local IPC) or a native OS dialog (`osascript` on macOS, `zenity`/`kdialog` on Linux, `MessageBoxTimeoutW` on Windows, defaulting to Deny after 60s).
3. **Zero-exposure command execution (`run_with_secrets`):** Instead of returning raw API keys to the LLM chat context, the agent calls `run_with_secrets` with `liso://` references. Liso injects decrypted values directly into child process env vars (`argv`, no shell), strips `LISO_*` variables, and scrubs raw, base64, URL-encoded, JSON-escaped, and hex forms of every secret from stdout and stderr before returning output.

## One-Command Setup (Claude Code, Cursor, VS Code, Windsurf, Codex)

```bash
# 1. Install signed liso CLI (verifies SHA-256 and optional Sigstore cosign)
curl -fsSLO https://raw.githubusercontent.com/Liso-Vault/liso/main/dart/cli/install/install.sh
bash install.sh --require-cosign

# 2. Pair with an unlocked Liso device and unlock a local session
liso login --qr
export LISO_SESSION="$(liso unlock --raw)"

# 3. Create a least-privilege profile (Staging folder only, exec enabled)
liso mcp profile add claude-dev \
  --vault Work \
  --folder Staging \
  --exec \
  --approval first-use \
  --ttl 12h

# 4. Configure Claude Code (or cursor | claude-desktop | vscode | windsurf | codex)
liso mcp setup --client claude-code --profile claude-dev --create-token --write

# 5. Verify approvers and inspect the local hash-chained audit log
liso mcp doctor
liso mcp audit tail
```

## Cryptographic Hard Blocks & Instant Revocation

Even under `--approval none` for sandboxed CI pipelines, `liso mcp` hard-blocks your recovery phrase and master password at multiple layers (argument screening, BIP-39 checksum verification against your Recovery Auth key, Argon2id password slot matching, and encoded in-memory key scanning).

And whenever you want to shut everything down on your machine:

```bash
liso lock
```

That wipes the local session key and immediately revokes every active agent token across Claude Code, Cursor, and VS Code.

- **Full CLI & 36-Tool MCP Reference:** [lisovault.com/cli-mcp](https://lisovault.com/cli-mcp)
- **Step-by-step guides:** [Claude Code MCP Secrets](https://lisovault.com/guides/claude-code-mcp-secrets) · [Cursor MCP Secrets](https://lisovault.com/guides/cursor-mcp-secrets)
- **Public Agent Skill:** [lisovault.com/SKILL.md](https://lisovault.com/SKILL.md)
- **Open-Source Repo:** [github.com/Liso-Vault/liso](https://github.com/Liso-Vault/liso)
