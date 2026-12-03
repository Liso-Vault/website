# How to Use Liso MCP in Cursor Without Plaintext .env Files

> Last updated: 2026-12-04 | Canonical URL: https://lisovault.com/guides/cursor-mcp-secrets

AI IDEs like Cursor index workspace files and invoke terminal tools constantly—making plaintext .env files a high-risk target for accidental prompt inclusion or git commits. Liso's built-in Apache-2.0 liso mcp server connects directly to ~/.cursor/mcp.json in one command, confining Cursor to scoped vaults or folders, prompting you via biometric/OS dialog before sensitive reads, and injecting secrets into test or deploy commands with automatic output redaction.

## Step-by-Step Setup

### Step 1: Install liso CLI and authenticate your machine

Install the signed liso binary and link your device via QR code pairing or your 24-word recovery phrase.

```bash
curl -fsSLO https://raw.githubusercontent.com/Liso-Vault/liso/main/dart/cli/install/install.sh
bash install.sh --require-cosign
liso login --qr
export LISO_SESSION="$(liso unlock --raw)"
```

### Step 2: Create a scoped Cursor MCP profile

Create a dedicated profile limited to your development folder or tag so Cursor can never touch personal logins, banking cards, or production keys.

```bash
liso mcp profile add cursor-dev \
  --vault Work \
  --folder Development \
  --tag agent \
  --exec \
  --approval first-use \
  --ttl 8h
```

### Step 3: Configure ~/.cursor/mcp.json automatically

Run liso mcp setup --client cursor to mint the profile-bound la1.<id>.<key> token, back up your existing Cursor MCP config, and write the entry with 0600 permissions.

```bash
liso mcp setup \
  --client cursor \
  --profile cursor-dev \
  --create-token \
  --write
```

### Step 4: Verify with liso mcp doctor and reload Cursor

Run liso mcp doctor to verify your token, profile scope, and approver path (Liso desktop IPC or native OS dialog), then reload Cursor's MCP servers.

```bash
liso mcp link-app   # optional: biometric approval in Liso desktop app
liso mcp doctor
liso mcp audit tail
```

## Security Model & Threat Defenses

| Threat / Scenario | How Liso 2 Mitigates It |
| --- | --- |
| Workspace indexing sweeps up plaintext .env secrets | Store dev/staging secrets in your encrypted Liso vault instead of on-disk .env files, and run build/test commands via liso run or MCP run_with_secrets. |
| Cursor calls a secret tool unexpectedly during Composer / Agent mode | Default --approval first-use (or --approval each for strict mode) triggers a Liso desktop biometric prompt or native OS dialog before releasing any secret. |
| Need to connect VS Code or Windsurf alongside Cursor | Create separate profiles per editor (--client vscode writes User/mcp.json; --client windsurf writes ~/.codeium/windsurf/mcp_config.json) so you can revoke one without affecting the others. |
| End-of-day security hygiene on a shared laptop | Run liso lock to wipe the local session key and immediately revoke every active agent token across Cursor, Claude Code, and VS Code. |

## Cursor MCP Secrets FAQ

### Does liso mcp setup overwrite my existing MCP servers in ~/.cursor/mcp.json?

No. liso mcp setup creates a backup of ~/.cursor/mcp.json first and merges only the liso server entry cleanly while keeping all your other MCP servers intact.

### Can Cursor create or update dev credentials in Liso as well as read them?

Only if you explicitly pass --write on the profile. By default profiles are read-only, and even with --write, creates and destructive actions ask for your explicit approval every time.

### Does Liso work with Cursor over Streamable HTTP as well as stdio?

Yes. Standard stdio is configured automatically by liso mcp setup, and liso mcp --http also supports Streamable HTTP bound strictly to 127.0.0.1 with bearer token and Host/Origin checks.

### Are MCP calls uploaded to Liso Cloud or any analytics service?

Never. The liso CLI and MCP server contain zero analytics or telemetry, and the hash-chained MCP audit log stays strictly on your local disk.
