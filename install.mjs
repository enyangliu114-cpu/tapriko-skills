import fs from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";

const digest = "51aff5be5f3f5550444448ad4e87aee1fc99d26455be4044c0c65964eb541838";
const archive = "Tapriko-Skills.zip";
const source = "https://raw.githubusercontent.com/enyangliu114-cpu/tapriko-skills/main/";
const host = process.argv[2] || (process.env.CLAUDECODE ? "claude-code" : process.env.CURSOR_AGENT ? "cursor" :
  process.env.ORCA_WORKTREE_ID ? "orca" : "codex");
const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 22 || (major === 22 && minor < 18)) throw Error("Install Node.js 22.18 or newer with npm.");
if (!["codex", "claude-code", "cursor", "antigravity", "orca", "test"].includes(host))
  throw Error("Choose codex, claude-code, cursor, antigravity, orca or test.");
if (!["linux", "darwin"].includes(process.platform)) throw Error("Use macOS or Linux for automatic installation.");
const test = host === "test";
const base = test ? fs.mkdtempSync(join(tmpdir(), "tapriko-test-")) : join(homedir(), ".local/share/tapriko-skills/releases");
fs.mkdirSync(base, { recursive: true, mode: 0o700 });
const staging = fs.mkdtempSync(join(base, "unpack-"));
const release = join(base, digest.slice(0, 16));
try {
  const adjacent = process.argv[1] && process.argv[1] !== "-" && join(dirname(resolve(process.argv[1])), archive);
  let file = adjacent && fs.existsSync(adjacent) ? adjacent : null;
  if (!file) {
    file = join(staging, archive);
    execFileSync("curl", ["-fsSL", "--proto", "=https", "--retry", "3", "--max-time", "120", "-o", file, source + archive]);
  }
  if (createHash("sha256").update(fs.readFileSync(file)).digest("hex") !== digest)
    throw Error("Checksum mismatch. Download install.mjs and Tapriko-Skills.zip from the same revision.");
  console.log("Verified the Tapriko skill and plugin archive.");
  if (!fs.existsSync(release)) {
    execFileSync("unzip", ["-q", file, "-d", staging]);
    fs.renameSync(join(staging, "tapriko-skills"), release);
  }
  const installed = spawnSync(process.execPath, [join(release, "plugin/setup.mjs"), host], {
    cwd: release, stdio: "inherit",
  });
  if (installed.error) throw installed.error;
  process.exitCode = installed.status ?? 1;
} finally {
  fs.rmSync(staging, { recursive: true, force: true });
  if (test) fs.rmSync(base, { recursive: true, force: true });
}
