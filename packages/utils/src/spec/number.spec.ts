import { describe, expect, it } from "vitest";
import {
  formatNumber,
  formatCurrency,
  formatPercent,
  clamp,
  roundTo,
} from "../common/number";

describe("number 工具函数", () => {
  it("formatNumber 格式化数字", () => {
    expect(formatNumber(1234567)).toBe("1,234,567");
    expect(formatNumber(1234.5, { digits: 2 })).toBe("1,234.50");
    expect(formatNumber(0.5, { percent: true })).toBe("50%");
    expect(formatNumber(0.12345, { digits: 2, percent: true })).toBe("12.35%");
    expect(formatNumber(1234.5, { digits: 2, locale: "zh-CN" })).toBe("1,234.50");
  });

  it("formatCurrency 格式化货币", () => {
    expect(formatCurrency(1234.5)).toBe("¥1,234.50");
    expect(
      formatCurrency(1234.5, { currency: "USD", locale: "en-US", digits: 0 })
    ).toBe("$1,235");
  });

  it("formatPercent 格式化百分比", () => {
    expect(formatPercent(0.5)).toBe("50%");
    expect(formatPercent(0.1234, { digits: 2 })).toBe("12.34%");
    expect(formatPercent(0.1234, { digits: 2, locale: "zh-CN" })).toBe("12.34%");
  });

  it("clamp 限制数值范围", () => {
    expect(clamp(15, 0, 10)).toBe(10);
    expect(clamp(-5, 0, 10)).toBe(0);
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it("roundTo 按小数位四舍五入", () => {
    expect(roundTo(1.2345)).toBe(1.23);
    expect(roundTo(1.2345, 3)).toBe(1.235);
    expect(roundTo(1.2, 0)).toBe(1);
  });
});
