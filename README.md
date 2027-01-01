![Tapriko Skills — 10 skills and a Studio plugin](tapriko-skills.png)

[Install](#install-with-your-agent) · [Upload a frontend](#upload-the-frontend-in-studio) · [Upload Admin](#upload-a-private-admin-panel) · [Open Admin](#open-your-private-admin-panel) · [Publish](#publish-your-app) · [Analytics](#view-your-app-on-tapriko) · [All skills](#try-a-skill)

## Install with your agent

Copy this prompt into Codex, Claude Code, Cursor, Antigravity or Orca.

```text
Install and verify the Tapriko skills and Studio plugin for this agent.
Follow https://raw.githubusercontent.com/enyangliu114-cpu/tapriko-skills/main/INSTALL.md
```

The installer supports macOS and Linux with Node.js 22.18+, npm, curl and unzip. You can install without a GitHub account or an existing Tapriko project. If your host asks for plugin approval, review the requested access before enabling it.

## Choose a workflow

Open **Tapriko Studio** in a new session. If you see the workflow picker, choose a task, edit the example and select **Copy prompt**. Paste it into your agent to get started. If you see **Projects**, open your project and continue with the upload guide below.

<p align="center">
  <img src="studio-create.png" width="46%" alt="The light Studio panel with Create an app selected and a habit tracker prompt">
  &nbsp;
  <img src="studio-check.png" width="46%" alt="The dark Studio panel with Check a build selected and an offline check prompt">
</p>

## Upload the frontend in Studio

The **Frontend** and **Admin** tabs appear when the plugin uses the full local Studio runtime. If you only see the prompt picker, select **Open web Studio** and follow the [Cloud upload guide](https://tapriko.com/docs/developer-guide).

The screenshots use a sample app called **Daily Habits** on a local test server. Choose your own server and account. For a private Admin panel, use a server that supports both targets from the start.

1. Open your project in the plugin. Select **Frontend → Connect**. Check the destination and account, approve the connection in your browser and return to Studio.
2. Choose **Check → Run Checks**. Fix any errors, then click **Select Version & Upload**.
3. In **Upload**, set **Target** to **Mini-App Frontend**. Pick the right **Target App**. For a new app, click **New App**, enter the name and category, then select **Create App**.
4. Enter an unused **Version** such as `1.0.0`, confirm the category and add release notes. Leave **Save private source snapshot** unchecked if it appears. Click **Upload Frontend**.

<p align="center">
  <img src="studio-diagnostics.png" width="48%" alt="Studio Check results with Select Version and Upload at the bottom">
  <img src="studio-frontend.png" width="48%" alt="The Upload tab with Mini-App Frontend, Daily Habits, version 1.0.0 and the Upload Frontend button">
</p>

Look for a build number below **Publish in Tapriko Console**. This is a development build. Your live version stays unchanged. You can now [publish the frontend](#publish-your-app) or add a private panel for the same app.

<p align="center"><img src="studio-front-receipt.png" width="542" alt="Studio confirms development build 1 and links to the Tapriko Console"></p>

## Upload a private Admin panel

An Admin panel is a separate web app that only the owner can open in Tapriko. It requires a compatible full server. If **Admin Panel** is disabled, check which server Studio is connected to. Tapriko Cloud at tapriko.com accepts frontend builds and provides its own [analytics dashboard](#view-your-app-on-tapriko).

### Start with a template or build your own

Select **Admin** at the top of the plugin. If a panel is already linked, Studio shows its preview. Use **Admin Folder** to change the linked folder.

| Starting point | What to do in Studio |
| --- | --- |
| Use the template | Select **Create Starter Admin**. Customize the starter's pages, navigation and actions for your app. |
| Use your own dashboard | Build your HTML, React or Vue project in a separate folder. Select **Browse**, choose the folder containing `index.html` and click **Link Admin & Preview**. For a compiled project, choose the output folder, usually `dist/`. |

<p align="center"><img src="studio-admin-link.png" width="600" alt="The Admin tab offers Browse and Link Admin and Preview for an existing project, or Create Starter Admin for a new one"></p>

### Check and upload the panel

1. Test the dashboard in **Simulator**. With **Admin** still selected, run **Check → Run Checks**. If you see **Project busy**, wait for the build to finish and run the checks again.
2. Click **Select Version & Upload**. Verify **Target → Admin Panel** and choose the **same Target App** as the frontend. Check both the app name and code.
3. Enter the panel version and notes. Keep **Save private source snapshot** unchecked. Click **Upload Admin** and wait for the panel number.

<p align="center"><img src="studio-admin.png" width="550" alt="Upload Admin Panel in the plugin, targeting Daily Habits with the source snapshot option off"></p>

Keep server code and credentials outside both web folders. If your dashboard needs a backend service, deploy it separately and select its version in [Combined Release](#release-the-frontend-and-admin-together).

## Open your private Admin panel

**Right after upload**, click **Open Private Admin** at the bottom of Studio. You can inspect the panel before publishing the app.

<p align="center"><img src="studio-admin-receipt.png" width="542" alt="After Upload Admin, Studio offers Open Admin and Releases and Open Private Admin"></p>

**To return later**, sign in as the app owner on the same Tapriko server. Select the app and choose **Releases → Private Admin**. You can also open `/admin` on that server and choose **Open Admin** next to the app.

![The Releases page on a full server with Private Admin and Combined Release in the upper right](admin-entry.png)

Check the app name at the top left. If you see an older release, choose **Latest upload** in the top-right version menu when available. This example shows the starter dashboard. Your own panel shows the pages you built.

![Daily Habits starter dashboard with Overview, Content, Users, Orders and Settings, showing Latest upload 1](private-admin.png)

## Publish your app

### Publish a frontend

1. Click **Publish in Tapriko Console** in the plugin. In **Releases → Dev Builds & History**, match the version and build number to the upload confirmation. Choose **Preview** and test the app.
2. Choose **Quick Publish** to open release setup. To test with others first, add their accounts under **Testers**, choose **Set as Trial** and share the trial link only with them. When ready, select **Publish** under **Trial Build**.

![Development build 1.0.0 with Preview, Set as Trial and Quick Publish](review-build.png)

3. In **First Release Setup**, confirm **App Name** and **Category**, add the short and long descriptions and check **Store Preview**.
4. On Tapriko Cloud, choose **Release Audience**. Select **Private → Publish for Myself** for immediate access or **Public → Submit for Public Review** to reach everyone after approval. Paid listings and public desktop downloads also need a preview.
5. Follow the review in **Releases**. For updates, the existing public version stays live during review.

<p align="center"><img src="publish-build.png" width="780" alt="Cloud release form with Public selected, a store preview and Submit for Public Review for version 1.0.0"></p>

### Release the frontend and Admin together

On a full server, choose **Open Admin & Releases** in the plugin or **Combined Release** in the console. Under **Trial**, select the **Mini-app frontend**, **Admin panel** and any **Backend service** the app needs. Click **Publish to Trial** and test both the app and the owner dashboard.

![Combined Release in Trial with the frontend and Admin panel selected and no backend service required](combined-release.png)

When ready, open **Live → Use Trial Versions**, verify each version and confirm **Publish to Live**. The Admin panel stays private to the owner.

## View your app on Tapriko

Open [Tapriko Console](https://tapriko.com/studio) directly in your browser and sign in as the app owner. Pick the app under **My Mini-Apps**. Use **Releases** to check versions and review status, **Testers** to manage trial access and **Earnings** to see revenue.

For a public app, open **Data & Tools → Analytics**. **Opens** includes guests. **Visitors** counts signed-in accounts. Your own signed-in opens are excluded. The chart below uses sample data.

![Tapriko Console showing the Analytics menu, seven days of sample activity and the Opens and Visitors controls](console-analytics.png)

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
