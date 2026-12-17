import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import {
  displayHeader,
  executeCommand,
  getCurrentVersion,
  replaceVariables,
  revertPackageVersion,
  updatePackageVersion,
  zipDirectory,
} from "../src/utils";

let tempDir: string;

beforeEach(() => {
  tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "sunrise-deploy-test-"));
  vi.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
  fs.rmSync(tempDir, { recursive: true, force: true });
});

describe("replaceVariables", () => {
  it("替换命令中的 $SERVER / $REMOTE / $ZIP 占位符", () => {
    const result = replaceVariables(
      "scp $ZIP $SERVER:$REMOTE && echo $SERVER",
      { server: "root@example.com", remote: "/var/www", zip: "dist.zip" }
    );
    expect(result).toBe(
      "scp dist.zip root@example.com:/var/www && echo root@example.com"
    );
  });
});

describe("package.json 版本处理", () => {
  it("getCurrentVersion 读取版本号", () => {
    fs.writeFileSync(
      path.join(tempDir, "package.json"),
      JSON.stringify({ name: "demo", version: "1.2.3" })
    );
    expect(getCurrentVersion(tempDir)).toBe("1.2.3");
    expect(getCurrentVersion(path.join(tempDir, "missing"))).toBeNull();
  });

  it("updatePackageVersion 支持 patch / minor / major 并支持回退", async () => {
    fs.writeFileSync(
      path.join(tempDir, "package.json"),
      JSON.stringify({ name: "demo", version: "1.2.3" }, null, 2)
    );

    expect(await updatePackageVersion(tempDir, "patch")).toBe("1.2.4");
    expect(getCurrentVersion(tempDir)).toBe("1.2.4");

    expect(await updatePackageVersion(tempDir, "minor")).toBe("1.3.0");
    expect(await updatePackageVersion(tempDir, "major")).toBe("2.0.0");

    expect(await revertPackageVersion(tempDir, "1.2.3")).toBe(true);
    expect(getCurrentVersion(tempDir)).toBe("1.2.3");
  });

  it("package.json 不存在时返回 null / false", async () => {
    expect(await updatePackageVersion(tempDir, "patch")).toBeNull();
    expect(await revertPackageVersion(tempDir, "1.0.0")).toBe(false);
  });
});

describe("zipDirectory", () => {
  it("将目录压缩为有效 zip 文件", async () => {
    const sourceDir = path.join(tempDir, "dist");
    fs.mkdirSync(sourceDir);
    fs.writeFileSync(path.join(sourceDir, "index.html"), "<h1>hello</h1>");
    const zipPath = path.join(tempDir, "out.zip");

    const ok = await zipDirectory(sourceDir, zipPath);

    expect(ok).toBe(true);
    expect(fs.existsSync(zipPath)).toBe(true);
    expect(fs.statSync(zipPath).size).toBeGreaterThan(0);
  });
});

describe("executeCommand", () => {
  it("命令执行成功返回 true，失败返回 false", async () => {
    expect(await executeCommand("node -v", "查看 Node 版本", { silent: true })).toBe(true);
    expect(
      await executeCommand('node -e "process.exit(1)"', "模拟失败", { silent: true })
    ).toBe(false);
  });
});


describe("displayHeader", () => {
  it("输出标题和版本号", () => {
    displayHeader("1.0.7");
    expect(console.log).toHaveBeenCalled();
  });
});
