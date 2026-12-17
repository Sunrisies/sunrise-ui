import { describe, it, expect } from "vitest";
import { generatePasswordHash } from "../common/crypto";

describe("generatePasswordHash", () => {
  it("相同密码和盐值生成相同哈希", async () => {
    const first = await generatePasswordHash("myPassword", "fixed-salt");
    const second = await generatePasswordHash("myPassword", "fixed-salt");
    expect(first.hash).toBe(second.hash);
    expect(first.hash).toHaveLength(64);
    expect(first.salt).toBe("fixed-salt");
  });

  it("不同盐值生成不同哈希", async () => {
    const a = await generatePasswordHash("myPassword", "salt-a");
    const b = await generatePasswordHash("myPassword", "salt-b");
    expect(a.hash).not.toBe(b.hash);
  });

  it("不传盐值时自动生成盐值", async () => {
    const { salt, hash } = await generatePasswordHash("myPassword");
    expect(salt.length).toBeGreaterThan(0);
    expect(hash).toHaveLength(64);
  });
});

import { afterEach, describe as describeExtra, expect as expectExtra, it as itExtra, vi } from "vitest";
import {
  base64Encode,
  base64Decode,
  generateRandomString,
  xorEncrypt,
  xorDecrypt,
  generateUUID,
  simpleHash,
  generatePasswordHash as generatePasswordHashExtra,
} from "../common/crypto";

describeExtra("crypto 补充测试", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  itExtra("base64 浏览器环境编码解码支持 Unicode", () => {
    const text = "你好, sunrise! 🚀";
    const encoded = base64Encode(text);
    expect(encoded).toBe(window.btoa(unescape(encodeURIComponent(text))));
    expect(base64Decode(encoded)).toBe(text);
  });

  itExtra("base64 在 window 无 btoa/atob 时走 Buffer 分支", () => {
    vi.stubGlobal("window", {});
    expect(base64Encode("hello")).toBe(Buffer.from("hello", "utf8").toString("base64"));
    expect(base64Decode("aGVsbG8=")).toBe("hello");
  });

  itExtra("base64 在无 window 时走 Buffer 分支", () => {
    vi.stubGlobal("window", undefined);
    expect(base64Encode("hello")).toBe(Buffer.from("hello", "utf8").toString("base64"));
    expect(base64Decode("aGVsbG8=")).toBe("hello");
  });

  itExtra("base64 在无 window 且无 Buffer 时走通用 btoa/atob 分支", () => {
    vi.stubGlobal("window", undefined);
    vi.stubGlobal("Buffer", undefined);
    expect(base64Encode("hello")).toBe("aGVsbG8=");
    expect(base64Decode("aGVsbG8=")).toBe("hello");
  });

  itExtra("base64 异常输入返回空字符串并打印错误", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(base64Encode("\uD800")).toBe("");
    expect(base64Decode("!!!invalid-base64!!!")).toBe("");
    expect(errorSpy).toHaveBeenCalledTimes(2);
  });

  itExtra("xorDecrypt 遇到异常密钥时记录错误并返回空字符串", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(xorDecrypt("aGVsbG8=", {} as any)).toBe("");
    expect(errorSpy).toHaveBeenCalled();
  });

  itExtra("generateRandomString 生成指定长度和字符集", () => {
    expect(generateRandomString()).toHaveLength(8);
    expect(generateRandomString(0)).toBe("");
    const result = generateRandomString(20, "xyz");
    expect(result).toHaveLength(20);
    expect(result).toMatch(/^[xyz]+$/);
  });

  itExtra("xor / UUID / simpleHash", () => {
    expect(xorEncrypt("Secret message", "")).toBe("Secret message");
    expect(xorDecrypt("anything", "")).toBe("anything");
    const encrypted = xorEncrypt("Secret message", "myKey");
    expect(xorDecrypt(encrypted, "myKey")).toBe("Secret message");

    const uuid = generateUUID();
    expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);

    expect(simpleHash("")).toBe("0");
    expect(simpleHash("Hello, world!")).toMatch(/^[0-9a-f]{8}$/);
    expect(simpleHash("Hello, world!")).toBe(simpleHash("Hello, world!"));
    expect(simpleHash("abc")).not.toBe(simpleHash("abd"));
  });

  itExtra("generatePasswordHash 在无 Web Crypto 时抛出错误", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("crypto", { subtle: undefined });
    await expectExtra(generatePasswordHashExtra("pwd", "salt")).rejects.toThrow(
      "当前环境不支持 Web Crypto API，无法生成密码哈希"
    );
    expect(errorSpy).toHaveBeenCalled();

    vi.stubGlobal("crypto", undefined);
    await expectExtra(generatePasswordHashExtra("pwd", "salt")).rejects.toThrow(
      "当前环境不支持 Web Crypto API，无法生成密码哈希"
    );
  });
});
