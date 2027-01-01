![Tapriko Skills — 10 skills and a Studio plugin](tapriko-skills.png)

## Install with your agent

Copy this prompt into Codex, Claude Code, Cursor, Antigravity or Orca.

```text
Install and verify the Tapriko skills and Studio plugin for this agent.
Follow https://raw.githubusercontent.com/enyangliu114-cpu/tapriko-skills/main/INSTALL.md
```

The installer supports macOS and Linux with Node.js 22.18+, npm, curl and unzip. You can install without a GitHub account or an existing Tapriko project. If your host asks for plugin approval, review the requested access before enabling it.

## Choose a workflow

Open **Tapriko Studio** in a new session. Choose a task, edit the example and select **Copy prompt**. Paste it into your agent to get started.

<p align="center">
  <img src="studio-create.png" width="46%" alt="The light Studio panel with Create an app selected and a habit tracker prompt">
  &nbsp;
  <img src="studio-check.png" width="46%" alt="The dark Studio panel with Check a build selected and an offline check prompt">
</p>

## Try a skill

Use the skill picker or type the skill name in your agent. Codex accepts the examples below. In Claude Code, type `/tapriko-check` or another installed skill name.

| Skill | Example request |
| --- | --- |
| `$tapriko` | Check what is installed and help me get started. |
| `$tapriko-create` | Build a habit tracker with editable labels. |
| `$tapriko-game` | Make this game playable in landscape on phones and desktops. |
| `$tapriko-studio` | Open Tapriko Studio. |
| `$tapriko-edit` | Apply this visual edit and keep the button behavior intact. |
| `$tapriko-check` | Check my dist folder for file and size problems without uploading. |
| `$tapriko-upload` | Prepare a development upload and check the target app and version. |
| `$tapriko-sdk` | Add sign-in while keeping guest access. |
| `$tapriko-source` | List available source versions for this app code. |
| `$tapriko-admin` | Link my existing private Admin panel. |

## What the plugin does

The standalone plugin provides a prompt picker and a link to [web Studio](https://tapriko.com/studio). On MCP hosts, use `list_tapriko_skills`, `check_tapriko_build` and `open_tapriko_studio`. The local preflight checks file paths, device settings and size limits. It never executes or uploads your build. The Orca panel runs in a sandbox and the check skill includes a local script.

The installer can use a compatible local Studio runtime if you already have it. The local simulator, visual editing service, Unity integration and full CLI require that separate runtime. Source sharing, private Admin and backend features also require a compatible server. The standalone bundle contains only skills, the agent plugin and setup files.

## Install from a terminal

For Codex on macOS or Linux, run the following command. Replace `codex` with `claude-code`, `cursor`, `antigravity` or `orca` for another host. Use `test` to verify the bundle in a temporary folder without registering a plugin.

```sh
curl -fsSL https://raw.githubusercontent.com/enyangliu114-cpu/tapriko-skills/main/install.mjs | node --input-type=module - codex
```

For a reviewable local install, download [install.mjs](install.mjs) and [Tapriko-Skills.zip](Tapriko-Skills.zip) into the same directory. Review the files, then run `node install.mjs codex`. See [installation and verification](INSTALL.md) for host paths and troubleshooting.
