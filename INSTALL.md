# Install Tapriko for the current agent

Install the ten English skills and the Tapriko Studio agent plugin for the host receiving the request. Work outside the user's project. Use only this public distribution. No login, project upload or full Studio download is needed.

## 1. Select the host

| Current host | Installer argument | Skill directory |
| --- | --- | --- |
| Codex | `codex` | `$CODEX_HOME/skills` or `~/.codex/skills` |
| Claude Code | `claude-code` | `$CLAUDE_CONFIG_DIR/skills` or `~/.claude/skills` |
| Cursor | `cursor` | `~/.cursor/skills` |
| Antigravity | `antigravity` | `~/.gemini/config/skills` |
| Orca | `orca` | `~/.agents/skills` |

Use the current host, even if other agents are installed. Ask which host only if it is unclear. Automatic installation supports macOS and Linux with Node.js 22.18+, npm, curl and unzip. Codex, Claude Code and Orca use their host CLI. The installer checks common macOS app paths.

## 2. Run the installer

Replace `codex` with the selected host. Run in a temporary directory. The script verifies the ZIP against the SHA-256 digest in the installer before extraction. A local ZIP beside the installer takes precedence.

```sh
work=$(mktemp -d) &&
  curl -fsSL --retry 3 https://raw.githubusercontent.com/enyangliu114-cpu/tapriko-skills/main/install.mjs -o "$work/install.mjs" &&
  node "$work/install.mjs" codex
```

The installer keeps its files under `~/.local/share/tapriko-skills/`, links the skills to the selected host, and prepares the matching plugin. Existing recognized skill folders are backed up under `backups/`. Unrecognized conflicts stop the installer. MCP hosts use the locked SDK dependencies with npm lifecycle scripts disabled. Orca uses its native panel.

## 3. Verify the result

- Check the process exit code. The installer checks all ten skill links and runs a local MCP handshake and sample build checks for MCP hosts. Codex and Claude Code also check plugin registration. For Cursor and Antigravity verify the local plugin link under the host's plugins folder.
- Orca may return exit code 3. Show the user the requested access and wait for approval before using the exact fingerprint command printed by Orca. Check `orca plugin list` after approval. Do not report a pending plugin as enabled.
- If registration fails, preserve existing settings, report the failing step and retry after resolving the cause. Re-running the installer for the same host reuses the verified release. To check the downloaded package without host registration, use `node install.mjs test`.
- Restart the host or start a new conversation if needed. Use `$tapriko` or the host's skill picker to confirm discovery. Report what was installed, any approval still needed and whether a separate local Studio runtime was detected.

No part of installation requires an API token, a project folder, deployment access or a public release.
