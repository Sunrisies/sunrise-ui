import { describe, it, expect, afterEach, vi } from "vitest";
import {
  detectEnvironment,
  isBrowser,
  isNode,
  ensureEnvironment,
} from "../common/env";

describe("env 工具函数", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("在浏览器环境（happy-dom）下正确检测", () => {
    expect(detectEnvironment()).toBe("browser");
    expect(isBrowser()).toBe(true);
    expect(isNode()).toBe(false);
  });

  it("ensureEnvironment 在不匹配环境时抛出错误", () => {
    expect(() => ensureEnvironment("browser", "测试功能")).not.toThrow();
    expect(() => ensureEnvironment("node", "测试功能")).toThrow(
      /测试功能 只能在 node 环境中使用/
    );
  });

  it("在无 window/document 时识别为 node 环境", () => {
    vi.stubGlobal("window", undefined);
    vi.stubGlobal("document", undefined);
    expect(detectEnvironment()).toBe("node");
    expect(isNode()).toBe(true);
    expect(isBrowser()).toBe(false);
    expect(() => ensureEnvironment("node", "测试功能")).not.toThrow();
  });

  it("在既无浏览器也无 Node 特征时返回 unknown", () => {
    vi.stubGlobal("window", undefined);
    vi.stubGlobal("document", undefined);
    vi.stubGlobal("process", undefined);
    expect(detectEnvironment()).toBe("unknown");
  });
});
