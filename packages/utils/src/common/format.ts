/**
 * 错误信息本地化配置
 * @public
 * @memberof module:common/format
 */
export interface FormatErrorMessages {
  /** 无效数字的错误提示 */
  invalidNumber?: string;
  /** 负数的错误提示 */
  negativeValue?: string;
}

/**
 * 文件大小格式化选项
 * @public
 */
export interface FormatBytesOptions {
  /**
   * 进制基数设置
   * @description 1024为二进制（1KB = 1024B），1000为十进制（1KB = 1000B）
   * @defaultValue 1024
   * @remarks 当 useIECUnits 为 true 时，此参数被忽略，始终按 1024 计算
   */
  base?: 1024 | 1000;

  /**
   * 小数位数设置
   * @description 不传时自动判断：≥100 的数或整数显示 0 位小数，其他显示 2 位小数
   * @defaultValue undefined
   */
  digits?: number;

  /**
   * 本地化设置
   * @description 支持单个语言代码或语言代码数组
   * @defaultValue 'en'
   * @example 'zh-CN' | ['en', 'zh-CN']
   */
  locale?: string | string[];

  /**
   * 自定义单位数组
   * @description 完全替换默认单位系统，数组长度必须与默认系统一致（9个）
   * @defaultValue []
   * @example ['字节', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
   */
  units?: string[];

  /**
   * IEC标准单位开关
   * @description true 时使用 KiB、MiB 等 IEC 标准单位（始终按 1024 计算）
   * @defaultValue false
   */
  useIECUnits?: boolean;

  /**
   * 错误信息本地化配置
   * @description 自定义错误提示信息
   * @defaultValue undefined
   */
  errorMessages?: FormatErrorMessages;
}

// ---- 常量 ----

const SI_UNITS = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"] as const;
const IEC_UNITS = [
  "Bytes",
  "KiB",
  "MiB",
  "GiB",
  "TiB",
  "PiB",
  "EiB",
  "ZiB",
  "YiB",
] as const;

const DEFAULT_ERROR_MESSAGES: Required<FormatErrorMessages> = {
  invalidNumber: "Invalid number provided",
  negativeValue: "File size cannot be negative",
};

// ---- Intl.NumberFormat 缓存 ----

const numberFormatCache = new Map<string, Intl.NumberFormat>();

function getNumberFormatter(
  locale: string | string[],
  precision: number,
): Intl.NumberFormat {
  const key = `${JSON.stringify(locale)}:${precision}`;
  let formatter = numberFormatCache.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision,
    });
    numberFormatCache.set(key, formatter);
  }
  return formatter;
}

/**
 * 文件大小格式化工具
 * @public
 * @func 文件大小格式化工具
 * @memberof module:common/format
 * @remarks
 * 智能格式化文件大小，支持以下特性：
 * - 支持二进制（1024）和十进制（1000）计算方式
 * - 支持国际化数字和单位显示
 * - 智能处理数字精度
 * - 支持自定义单位系统
 * - 处理极限值和边界情况
 *
 * @param bytes - 文件大小（字节数）
 * @param options - 格式化配置选项
 * @param options.base - 进制基数（1024为二进制，1000为十进制）
 * @param options.digits - 小数位数（不传为自动判断）
 * @param options.locale - 数字本地化设置，支持字符串或字符串数组
 * @param options.units - 自定义单位数组，长度必须为 9
 * @param options.useIECUnits - 是否使用 IEC 标准单位（KiB 等，始终按 1024 计算）
 * @param options.errorMessages - 错误信息本地化配置
 *
 * @returns 格式化后的文件大小字符串，格式为"数字 单位"
 * @throws {TypeError} 当输入参数无效时抛出
 * @throws {RangeError} 当输入值超出范围时抛出
 *
 * @example
 * ```typescript
 * // 基本用法
 * formatBytes(1024) // "1 KB"
 *
 * // 使用二进制单位
 * formatBytes(1024, { base: 1024, useIECUnits: true }) // "1 KiB"
 *
 * // 本地化显示（中文）
 * formatBytes(1024, {
 *   locale: 'zh-CN',
 *   units: ['字节', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'],
 *   errorMessages: {
 *     invalidNumber: '必须传入有效数字',
 *     negativeValue: '文件大小不能为负数'
 *   }
 * }) // "1 KB"
 *
 * // 自定义精度
 * formatBytes(1234, { digits: 2 }) // "1.21 KB"
 *
 * // 处理极限值
 * formatBytes(0) // "0 B"
 * formatBytes(Number.MAX_SAFE_INTEGER) // 最大可表示值
 * ```
 */
export function formatBytes(
  bytes: number,
  options?: FormatBytesOptions,
): string {
  const opts = {
    base: 1024 as const,
    digits: undefined as number | undefined,
    locale: "en" as string | string[],
    units: [] as string[],
    useIECUnits: false,
    ...options,
  };

  const errMsgs: Required<FormatErrorMessages> = {
    invalidNumber:
      options?.errorMessages?.invalidNumber ?? DEFAULT_ERROR_MESSAGES.invalidNumber,
    negativeValue:
      options?.errorMessages?.negativeValue ?? DEFAULT_ERROR_MESSAGES.negativeValue,
  };

  // 参数校验
  if (typeof bytes !== "number" || !isFinite(bytes)) {
    throw new TypeError(errMsgs.invalidNumber);
  }

  if (bytes < 0) {
    throw new RangeError(errMsgs.negativeValue);
  }

  // 校验 digits 参数
  if (
    opts.digits !== undefined &&
    (opts.digits < 0 || !Number.isInteger(opts.digits))
  ) {
    throw new TypeError("digits must be a non-negative integer");
  }

  // 准备单位体系
  const defaultUnits = opts.useIECUnits ? IEC_UNITS : SI_UNITS;

  // 校验 units 数组长度
  if (opts.units.length > 0 && opts.units.length !== defaultUnits.length) {
    throw new TypeError(
      `Units array must have length ${defaultUnits.length}, got ${opts.units.length}`,
    );
  }

  // 处理 0 值
  if (bytes === 0) {
    const zeroUnit =
      opts.units.length > 0
        ? opts.units[0]
        : opts.useIECUnits
          ? IEC_UNITS[0]
          : SI_UNITS[0];
    return `0 ${zeroUnit}`;
  }

  const unitList = opts.units.length > 0 ? [...opts.units] : [...defaultUnits];

  // 计算合适单位（IEC 模式强制使用 1024 基数）
  const effectiveBase = opts.useIECUnits ? 1024 : opts.base;
  let unitIndex = 0;
  let size = bytes;

  const maxUnitIndex = unitList.length - 1;
  while (size >= effectiveBase && unitIndex < maxUnitIndex) {
    size /= effectiveBase;
    unitIndex++;
  }

  // 智能确定小数位数
  const precision =
    opts.digits ?? (size >= 100 || size % 1 === 0 ? 0 : 2);

  // 本地化数字格式（无效 locale 时降级到 'en'）
  let formatted: string;
  try {
    formatted = getNumberFormatter(opts.locale, precision).format(size);
  } catch {
    formatted = getNumberFormatter("en", precision).format(size);
  }

  return `${formatted} ${unitList[unitIndex]}`;
}
