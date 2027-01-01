![Tapriko Skills — 10 skills and a Studio plugin](tapriko-skills.png)

<p align="center"><strong>Build mini-apps and games with your coding agent. Check them locally and publish on Tapriko.</strong></p>

<p align="center">
  <a href="#install-with-your-agent">Install</a> ·
  <a href="#build-your-first-mini-app">Demo</a> ·
  <a href="#try-a-skill">10 skills</a> ·
  <a href="#upload-the-frontend-in-studio">Upload</a> ·
  <a href="#upload-a-private-admin-panel">Admin</a> ·
  <a href="#publish-your-app">Publish</a> ·
  <a href="#view-your-app-on-tapriko">Analytics</a>
</p>

## Install with your agent

Paste this into **Codex**, **Claude Code**, **Cursor**, **Antigravity** or **Orca**.

```text
Install and verify all 10 Tapriko skills and the Studio plugin for this agent.
Follow https://raw.githubusercontent.com/enyangliu114-cpu/tapriko-skills/main/INSTALL.md
```

Start a new session and ask **“Which Tapriko skills can I use?”** You should see ten skills. You can try the demo without a Tapriko account.

<details>
<summary><strong>Requirements and terminal install</strong></summary>

Automatic setup supports macOS and Linux with Node.js 22.18+, npm, curl and unzip. Codex, Claude Code and Orca also need their host CLI. Review any plugin approval request in your host.

For Codex, run the command below. Replace `codex` with `claude-code`, `cursor`, `antigravity` or `orca` for another host.

```sh
curl -fsSL https://raw.githubusercontent.com/enyangliu114-cpu/tapriko-skills/main/install.mjs | node --input-type=module - codex
```

To inspect the files first, download [install.mjs](install.mjs) and [Tapriko-Skills.zip](Tapriko-Skills.zip) into the same folder. Review the installer and run `node install.mjs test` to verify the bundle without registering a plugin. Run `node install.mjs codex` to install it.

See [installation and verification](INSTALL.md) for paths, permissions and troubleshooting.

</details>

## Build your first mini-app

Open an empty folder and give your agent this prompt.

```text
Use tapriko-create to build Daily Habits in ./dist with index.html at the root.
Track drinking water, taking a walk and reading 10 pages. Let me switch days,
save progress locally and grow a flower with each checkmark.
Make it work on phones and desktops. Run tapriko-check, report any issues
and open a local preview. Keep the app local.
```

![Daily Habits demo. Checking off a walk and ten pages of reading grows the flower and brings the daily total to three.](daily-habits.gif)

*One example result. To test yours, check off a habit, switch days, then come back and refresh. The checkmark should still be there.*

## Try a skill

Choose a skill in your agent or call it by name. For example, use `$tapriko-check` in Codex or `/tapriko-check` in Claude Code.

| Skill | What to ask |
| --- | --- |
| `tapriko` | Which Tapriko tools are installed here? |
| `tapriko-create` | Turn my React habit tracker into a mini-app. |
| `tapriko-game` | Build a landscape puzzle game with touch and keyboard controls. |
| `tapriko-studio` | Open Daily Habits in Studio. |
| `tapriko-edit` | Move the counter above the flower and keep the buttons working. |
| `tapriko-sdk` | Add sign-in and let guests keep playing. |
| `tapriko-check` | Check ./dist for Cloud file and size limits without uploading. |
| `tapriko-upload` | Check the target app and version. Wait for my approval to upload. |
| `tapriko-admin` | Link my dashboard in ./admin and preview it privately. |
| `tapriko-source` | List the available source versions for this app code. |

## Upload the frontend in Studio

Open **Tapriko Studio** in your agent. The **Projects** screen and upload controls require a separate local Studio installation.

- **If you see Projects**, open your project or choose **Import → Built folder** and select `dist/`. Follow the plugin steps below.
- **If you see the task picker**, choose a task and use **Copy prompt**. For Cloud uploads, select **Open web Studio**. If your host has no panel, call skills directly and open [Tapriko Console](https://tapriko.com/studio) in your browser.

### From the plugin

1. Select **Frontend → Connect**. Verify the server and account, then approve the connection in your browser.
2. Run **Check → Run Checks**. Fix any errors and click **Select Version & Upload**.
3. Set **Target** to **Mini-App Frontend**. Pick the **Target App**, or choose **New App**, enter a name and category and click **Create App**.
4. Enter an unused version such as `1.0.0` and add notes. Leave **Save private source snapshot** unchecked if shown. Click **Upload Frontend**.

<details>
<summary>Show the Studio frontend upload screen</summary>

<p align="center"><img src="studio-frontend.png" width="530" alt="Daily Habits selected as the frontend target with version 1.0.0 and the Upload Frontend button"></p>

</details>

Look for the build number below **Publish in Tapriko Console**. This is a development build. Your live version stays unchanged. You can [publish it](#publish-your-app) or add a private dashboard first.

## Upload a private Admin panel

A private dashboard requires a **compatible full server**. Use the same server and app for both uploads. Tapriko Cloud provides [built-in analytics](#view-your-app-on-tapriko) for frontend apps.

Select **Admin** in the plugin and choose how to start.

- **Use the template.** Click **Create Starter Admin**, then customize the pages, navigation and actions.
- **Build your own.** Keep your HTML, React or Vue dashboard in a separate folder. Click **Browse**, choose the folder containing `index.html` (often `dist/`) and click **Link Admin & Preview**. Use **Admin Folder** to change an existing link.

Test the panel in **Simulator**. With **Admin** selected, run **Check → Run Checks → Select Version & Upload**. Set **Target** to **Admin Panel** and match the frontend's app name and code. Enter a panel version and notes, leave the source snapshot unchecked and click **Upload Admin**.

<details>
<summary>Show the template, custom folder and Admin upload controls</summary>

<p align="center"><img src="studio-admin-link.png" width="540" alt="Choose Create Starter Admin or link an existing dashboard with Browse and Link Admin and Preview"></p>
<p align="center"><img src="studio-admin.png" width="500" alt="The Admin Panel upload form for the same Daily Habits app"></p>

If **Admin Panel** is disabled, check that your server supports it. If you see **Project busy**, wait for the build to finish and rerun **Check**. Keep backend code and credentials outside both web folders.

</details>

### Open your private Admin panel

**Right after upload**, click **Open Private Admin** in Studio. You can inspect it before publishing.

**Later**, sign in as the owner on the same Tapriko server. Select your app and choose **Releases → Private Admin**, or visit `/admin` and click **Open Admin**. If an older version opens, choose **Latest upload** in the top-right menu when available.

<details>
<summary>See the starter dashboard and version menu</summary>

![The Daily Habits starter Admin panel with the Latest upload selector in the top right](private-admin.png)

</details>

## Publish your app

1. Click **Publish in Tapriko Console** in Studio. Under **Releases → Dev Builds & History**, match the version and build number. Click **Preview**.
2. Choose **Quick Publish** to open release setup. To test with others first, add accounts under **Testers**, select **Set as Trial** and share the trial link with them. When ready, choose **Trial Build → Publish**.
3. In **First Release Setup**, check the name, category and store preview. On Tapriko Cloud, choose a **Release Audience**.

| Audience | Final step | Availability |
| --- | --- | --- |
| **Private** | Click **Publish for Myself**. | Immediate access for you. |
| **Public** | Add short and long descriptions and click **Submit for Public Review**. | After approval. Track the review in **Releases**. The previous public version stays live during review. |

<details>
<summary>Show the Cloud publishing form and store preview</summary>

Paid listings and public desktop downloads also require a preview.

<p align="center"><img src="publish-build.png" width="740" alt="First Release Setup with Public selected and the Submit for Public Review button"></p>

</details>

### Release the frontend and Admin together

On a full server, click **Open Admin & Releases** in Studio or **Combined Release** in the console. Under **Trial**, select the frontend, Admin panel and any separately deployed backend service. Click **Publish to Trial** and test both views.

When ready, choose **Live → Use Trial Versions**, verify each version and confirm **Publish to Live**. The Admin panel stays private to the owner.

## View your app on Tapriko

Sign in to [Tapriko Console](https://tapriko.com/studio) as the owner and select your app under **My Mini-Apps**. Open **Releases** for build status, **Testers** for trial access or **Earnings** for revenue.

For a public app, open **Data & Tools → Analytics**. **Opens** includes guests and excludes your own signed-in opens. **Visitors** counts signed-in accounts.

[Installation guide](INSTALL.md) · [Developer guide](https://tapriko.com/docs/developer-guide) · [Open Tapriko Console](https://tapriko.com/studio)
