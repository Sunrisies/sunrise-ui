import { describe, expect, it } from "vitest";
import {
  capitalize,
  truncate,
  camelCase,
  kebabCase,
  snakeCase,
  escapeHtml,
  maskPhone,
  maskEmail,
} from "../common/string";

describe("string 扩展工具函数", () => {
  it("truncate 截断字符串", () => {
    expect(truncate("这是一个很长的字符串", 6)).toBe("这是一...");
    expect(truncate("hello world", 8)).toBe("hello...");
    expect(truncate("short", 10)).toBe("short");
    expect(truncate("hello", 2)).toBe("..");
    expect(truncate("hello", 0)).toBe("");
    expect(truncate("abc", -1)).toBe("");
    expect(truncate("hello world", 8, "~")).toBe("hello w~");
  });

  it("capitalize 首字母大写", () => {
    expect(capitalize("hello world")).toBe("Hello world");
    expect(capitalize("")).toBe("");
  });

  it("camelCase / kebabCase / snakeCase 转换命名风格", () => {
    expect(camelCase("hello-world")).toBe("helloWorld");
    expect(camelCase("Hello World")).toBe("helloWorld");
    expect(camelCase("XMLHttpRequest")).toBe("xmlHttpRequest");
    expect(camelCase("")).toBe("");
    expect(camelCase("!!!")).toBe("");
    expect(kebabCase("helloWorld")).toBe("hello-world");
    expect(kebabCase("XMLHttpRequest")).toBe("xml-http-request");
    expect(snakeCase("helloWorld")).toBe("hello_world");
    expect(snakeCase("Hello World")).toBe("hello_world");
  });

  it("escapeHtml 转义特殊字符", () => {
    expect(escapeHtml('<div class="a">Tom & Jerry\'s</div>')).toBe(
      "&lt;div class=&quot;a&quot;&gt;Tom &amp; Jerry&#39;s&lt;/div&gt;"
    );
  });

  it("maskPhone 手机号脱敏", () => {
    expect(maskPhone("13812345678")).toBe("138****5678");
    expect(maskPhone("13812345678", 2, 2)).toBe("13*******78");
    expect(maskPhone("1234567")).toBe("1234567");
  });

  it("maskEmail 邮箱脱敏", () => {
    expect(maskEmail("test@example.com")).toBe("t**t@example.com");
    expect(maskEmail("ab@example.com")).toBe("**@example.com");
    expect(maskEmail("a@example.com")).toBe("*@example.com");
    expect(maskEmail("invalid")).toBe("invalid");
    expect(maskEmail("@example.com")).toBe("@example.com");
  });
});
