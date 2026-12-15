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
