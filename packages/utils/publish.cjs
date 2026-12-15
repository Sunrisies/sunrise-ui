#!/usr/bin/env node
const spawn = require("cross-spawn");
const fs = require("fs");
const path = require("path");

const PACKAGE_JSON = path.join(__dirname, "package.json");
const NPM_REGISTRY = "https://registry.npmjs.org/";

function readPackage() {
  return JSON.parse(fs.readFileSync(PACKAGE_JSON, "utf-8"));
}

function writeVersion(version) {
  const pkg = readPackage();
  pkg.version = version;
  fs.writeFileSync(PACKAGE_JSON, `${JSON.stringify(pkg, null, 2)}\n`);
}

/**
 * 执行命令，仅在退出码非 0 时视为失败（stderr 仅作为日志输出）
 */
function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const stdio = options.stdio ?? "pipe";
    const child = spawn(command, args, { cwd: __dirname, stdio });
    let stdout = "";
    let stderr = "";

    if (child.stdout) {
      child.stdout.on("data", (chunk) => {
        stdout += chunk;
        if (stdio === "pipe" && options.echo) process.stdout.write(chunk);
      });
    }
    if (child.stderr) {
      child.stderr.on("data", (chunk) => {
        stderr += chunk;
        if (stdio === "pipe" && options.echo) process.stderr.write(chunk);
      });
    }

    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) {
        resolve(stdout.trim());
      } else {
        reject(
          new Error(
            `${command} ${args.join(" ")} 退出码 ${code}${
              stderr.trim() ? `：${stderr.trim()}` : ""
            }`
          )
        );
      }
    });
  });
}

async function main() {
  const shouldBump = process.argv.includes("--bump");
  const previousVersion = readPackage().version;
  console.log(`当前版本号: ${previousVersion}`);

  let bumped = false;
  let previousRegistry = NPM_REGISTRY;

  try {
    previousRegistry =
      (await run("npm", ["config", "get", "registry"])) || NPM_REGISTRY;

    if (shouldBump) {
      await run("npm", ["version", "patch", "--no-git-tag-version"]);
      bumped = true;
      console.log(`版本号已更新为: ${readPackage().version}`);
    }

    if (previousRegistry !== NPM_REGISTRY) {
      await run("npm", ["config", "set", "registry", NPM_REGISTRY]);
    }

    // npm publish 会先触发 prepublishOnly（tsc + test + build）
    await run("npm", ["publish"], { stdio: "inherit" });
    console.log("发布成功");
  } catch (error) {
    console.error("发布失败:", error.message);
    if (bumped) {
      writeVersion(previousVersion);
      console.log(`已回退版本号到: ${previousVersion}`);
    }
    process.exitCode = 1;
  } finally {
    if (previousRegistry && previousRegistry !== NPM_REGISTRY) {
      try {
        await run("npm", ["config", "set", "registry", previousRegistry]);
      } catch (error) {
        console.error("恢复 npm registry 失败:", error.message);
      }
    }
  }
}

main();
