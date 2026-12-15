#!/usr/bin/env node
/**
 * 统一的包发布脚本。
 *
 * 用法（在任意包目录执行，或通过 pnpm --filter <pkg> push 调用）：
 *   node ../../scripts/publish.cjs               # 以当前版本发布
 *   node ../../scripts/publish.cjs --bump        # 先 patch 版本号再发布
 *   node ../../scripts/publish.cjs --dry-run     # 只演练 npm publish，不真正发布
 *
 * 行为：
 * 1. 读取当前包 package.json 的 name/version
 * 2. 可选执行 npm version patch（失败时自动回退版本号）
 * 3. 切换到 npm 官方 registry 发布，结束后恢复原 registry
 * 4. 仅根据进程退出码判断失败，不把 stderr 警告当成错误
 */
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const NPM_REGISTRY = "https://registry.npmjs.org/";
const NPM_CMD = process.platform === "win32" ? "npm.cmd" : "npm";

function readPackage(pkgDir) {
  return JSON.parse(fs.readFileSync(path.join(pkgDir, "package.json"), "utf8"));
}

function writeVersion(pkgDir, version) {
  const file = path.join(pkgDir, "package.json");
  const pkg = JSON.parse(fs.readFileSync(file, "utf8"));
  pkg.version = version;
  fs.writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`);
}

function run(pkgDir, args, options = {}) {
  return new Promise((resolve, reject) => {
    const stdio = options.stdio ?? "pipe";
    const child = spawn(NPM_CMD, args, {
      cwd: pkgDir,
      stdio,
      shell: process.platform === "win32",
    });
    let stdout = "";
    let stderr = "";

    if (child.stdout) {
      child.stdout.on("data", (chunk) => {
        stdout += chunk;
      });
    }
    if (child.stderr) {
      child.stderr.on("data", (chunk) => {
        stderr += chunk;
      });
    }

    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) {
        resolve(stdout.trim());
      } else {
        reject(
          new Error(
            `npm ${args.join(" ")} 退出码 ${code}${
              stderr.trim() ? `：${stderr.trim()}` : ""
            }`
          )
        );
      }
    });
  });
}

async function main() {
  const pkgDir = process.cwd();
  const args = process.argv.slice(2);
  const shouldBump = args.includes("--bump");
  const dryRun = args.includes("--dry-run");

  const pkg = readPackage(pkgDir);
  if (pkg.private) {
    throw new Error(`包 ${pkg.name} 是 private，不能发布`);
  }
  if (!pkg.name || !pkg.version) {
    throw new Error("当前目录的 package.json 缺少 name 或 version");
  }

  const previousVersion = pkg.version;
  console.log(`准备发布: ${pkg.name}@${previousVersion}${dryRun ? " (dry-run)" : ""}`);

  let bumped = false;
  let previousRegistry = NPM_REGISTRY;

  try {
    previousRegistry =
      (await run(pkgDir, ["config", "get", "registry"])) || NPM_REGISTRY;

    if (shouldBump) {
      await run(pkgDir, ["version", "patch", "--no-git-tag-version"]);
      bumped = true;
      console.log(`版本号已更新为: ${readPackage(pkgDir).version}`);
    }

    if (previousRegistry !== NPM_REGISTRY) {
      await run(pkgDir, ["config", "set", "registry", NPM_REGISTRY]);
    }

    const publishArgs = ["publish"];
    if (dryRun) publishArgs.push("--dry-run");
    // npm publish 会自动执行包内的 prepublishOnly 脚本（类型检查/测试/构建）
    await run(pkgDir, publishArgs, { stdio: "inherit" });
    console.log("发布成功");
  } catch (error) {
    console.error("发布失败:", error.message);
    if (bumped) {
      writeVersion(pkgDir, previousVersion);
      console.log(`已回退版本号到: ${previousVersion}`);
    }
    process.exitCode = 1;
  } finally {
    if (previousRegistry && previousRegistry !== NPM_REGISTRY) {
      try {
        await run(pkgDir, ["config", "set", "registry", previousRegistry]);
      } catch (error) {
        console.error("恢复 npm registry 失败:", error.message);
      }
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
