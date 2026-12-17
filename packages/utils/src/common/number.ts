/**
 * 数字处理工具函数集合
 * @module number
 */

/**
 * 数字格式化配置选项
 * @public
 */
export interface FormatNumberOptions {
  /** 小数位数 */
  digits?: number;
  /** 地区语言设置，默认为 en-US */
  locale?: string | string[];
  /** 是否按百分比格式化 */
  percent?: boolean;
}

/**
 * 格式化数字
 * @public
 * @func 格式化数字
 * @memberof module:common/number
 *
 * @param value - 要格式化的数字
 * @param options - 格式化配置
 * @returns 格式化后的字符串
 *
 * @example
 * ```typescript
 * formatNumber(1234567); // "1,234,567"
 * formatNumber(0.12345, { digits: 2, percent: true }); // "12.35%"
 * ```
 */
export function formatNumber(
  value: number,
  options: FormatNumberOptions = {}
): string {
  const { digits, locale = "en-US", percent = false } = options;
  const formatOptions: Intl.NumberFormatOptions = {
    ...(digits !== undefined
      ? { minimumFractionDigits: digits, maximumFractionDigits: digits }
      : {}),
    ...(percent ? { style: "percent" } : {}),
  };
  return new Intl.NumberFormat(locale, formatOptions).format(value);
}

/**
 * 货币格式化配置选项
 * @public
 */
export interface FormatCurrencyOptions {
  /** 货币代码，默认为 CNY */
  currency?: string;
  /** 地区语言设置，默认为 zh-CN */
  locale?: string | string[];
  /** 小数位数 */
  digits?: number;
}

/**
 * 格式化货币金额
 * @public
 * @func 格式化货币
 * @memberof module:common/number
 *
 * @param value - 金额数值
 * @param options - 格式化配置
 * @returns 格式化后的货币字符串
 *
 * @example
 * ```typescript
 * formatCurrency(1234.5); // "¥1,234.50"
 * formatCurrency(1234.5, { currency: "USD", locale: "en-US" }); // "$1,234.50"
 * ```
 */
export function formatCurrency(
  value: number,
  options: FormatCurrencyOptions = {}
): string {
  const { currency = "CNY", locale = "zh-CN", digits } = options;
  const formatOptions: Intl.NumberFormatOptions = {
    style: "currency",
    currency,
    ...(digits !== undefined
      ? { minimumFractionDigits: digits, maximumFractionDigits: digits }
      : {}),
  };
  return new Intl.NumberFormat(locale, formatOptions).format(value);
}

/**
 * 百分比格式化配置选项
 * @public
 */
export interface FormatPercentOptions {
  /** 小数位数 */
  digits?: number;
  /** 地区语言设置，默认为 en-US */
  locale?: string | string[];
}

/**
 * 格式化百分比数值
 * @public
 * @func 格式化百分比
 * @memberof module:common/number
 *
 * @param value - 小数形式的比例值
 * @param options - 格式化配置
 * @returns 格式化后的百分比字符串
 *
 * @example
 * ```typescript
 * formatPercent(0.1234, { digits: 2 }); // "12.34%"
 * ```
 */
export function formatPercent(
  value: number,
  options: FormatPercentOptions = {}
): string {
  const { digits, locale = "en-US" } = options;
  const formatOptions: Intl.NumberFormatOptions = {
    style: "percent",
    ...(digits !== undefined
      ? { minimumFractionDigits: digits, maximumFractionDigits: digits }
      : {}),
  };
  return new Intl.NumberFormat(locale, formatOptions).format(value);
}

/**
 * 将数值限制在指定范围内
 * @public
 * @func 数值范围限制
 * @memberof module:common/number
 *
 * @param value - 原始数值
 * @param min - 最小值
 * @param max - 最大值
 * @returns 限制后的数值
 *
 * @example
 * ```typescript
 * clamp(15, 0, 10); // 10
 * clamp(-5, 0, 10); // 0
 * ```
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * 按指定小数位四舍五入
 * @public
 * @func 数值精度处理
 * @memberof module:common/number
 *
 * @param value - 原始数值
 * @param digits - 保留小数位，默认为 2
 * @returns 处理后的数值
 *
 * @example
 * ```typescript
 * roundTo(1.2345); // 1.23
 * roundTo(1.2345, 3); // 1.235
 * ```
 */
export function roundTo(value: number, digits: number = 2): number {
  const factor = Math.pow(10, digits);
  return Math.round(value * factor) / factor;
}
