/**
 * 生成随机字符串的返回类型
 * @func 生成随机字符串的返回类型
 * @memberof module:common/string
 * @template T 输入参数的类型
 * @description 根据输入类型决定返回类型：number返回string，其他类型返回Error
 */
export type GenRandStrResult<T> = T extends number ? string : Error;

/**
 * 生成随机字符串的实现
 * @description 使用大小写字母和数字生成指定长度的随机字符串
 *
 * @internal
 * @remarks 包含62个字符：26个大写字母、26个小写字母和10个数字
 */
const CHARACTERS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

/**
 * 生成随机字符串工具函数
 * @description 根据输入参数的类型和值生成随机字符串或返回错误
 * @public
 * @func 生成随机字符串
 * @memberof module:common/string
 *
 * @typeParam T - 输入参数的类型，用于类型推导
 *
 * @param length - 随机字符串的目标长度
 * @remarks 必须是大于0的数字，其他类型或值将返回错误
 *
 * @returns {GenRandStrResult<T>} 根据输入类型返回结果
 * @returns {string} 当输入为有效正数时返回随机字符串
 * @returns {Error} 当输入无效时返回错误对象
 *
 * @throws {Error} 当输入不是正数时抛出错误
 *
 * @example
 * ```typescript
 * // 生成10位随机字符串
 * const result1 = genRandStr(10);
 * console.log(result1); // 输出类似 "aB3dE7gH9j"
 *
 * // 错误处理示例
 * const result2 = genRandStr('invalid');
 * if (result2 instanceof Error) {
 *   console.error(result2.message); // "Length must be a positive number"
 * }
 *
 * // 类型检查示例
 * const result3 = genRandStr(-5);
 * if (result3 instanceof Error) {
 *   console.error(result3.message); // "Length must be a positive number"
 * }
 *
 * // TypeScript类型推导
 * const result4 = genRandStr(8); // result4 的类型为 string
 * const result5 = genRandStr('test'); // result5 的类型为 Error
 * ```
 */
export function genRandStr<T>(length: T): GenRandStrResult<T> {
  // 参数验证
  if (typeof length !== "number" || length <= 0) {
    return new Error("Length must be a positive number") as GenRandStrResult<T>;
  }

  // 生成随机字符串
  let randomString = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * CHARACTERS.length);
    randomString += CHARACTERS.charAt(randomIndex);
  }
  return randomString as GenRandStrResult<T>;
}

/**
 * 截断字符串，超出最大长度时追加后缀
 * @public
 * @func 截断字符串
 * @memberof module:common/string
 *
 * @param str - 原始字符串
 * @param maxLength - 截断后的最大长度（包含后缀）
 * @param suffix - 省略后缀，默认为 "..."
 * @returns 截断后的字符串
 *
 * @example
 * ```typescript
 * truncate("这是一个很长的字符串", 6); // "这是一..."
 * truncate("hello world", 8); // "hello..."
 * truncate("short", 10); // "short"
 * ```
 */
export function truncate(
  str: string,
  maxLength: number,
  suffix: string = "..."
): string {
  if (maxLength <= 0) return "";
  if (str.length <= maxLength) return str;
  if (maxLength <= suffix.length) return suffix.slice(0, maxLength);
  return str.slice(0, maxLength - suffix.length) + suffix;
}

/**
 * 首字母大写
 * @public
 * @func 首字母大写
 * @memberof module:common/string
 *
 * @param str - 原始字符串
 * @returns 首字母大写后的字符串
 *
 * @example
 * ```typescript
 * capitalize("hello world"); // "Hello world"
 * capitalize(""); // ""
 * ```
 */
export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * 将字符串拆分为单词数组
 * @internal
 */
function splitWords(input: string): string[] {
  const normalized = input
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim();
  if (!normalized) return [];
  return normalized.split(/\s+/);
}

/**
 * 转换为小驼峰命名
 * @public
 * @func 小驼峰命名转换
 * @memberof module:common/string
 *
 * @param input - 原始字符串
 * @returns 小驼峰格式字符串
 *
 * @example
 * ```typescript
 * camelCase("hello-world"); // "helloWorld"
 * camelCase("Hello World"); // "helloWorld"
 * ```
 */
export function camelCase(input: string): string {
  const words = splitWords(input);
  if (words.length === 0) return "";
  return words
    .map((word, index) => {
      const lower = word.toLowerCase();
      if (index === 0) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join("");
}

/**
 * 转换为短横线命名
 * @public
 * @func 短横线命名转换
 * @memberof module:common/string
 *
 * @param input - 原始字符串
 * @returns 短横线格式字符串
 *
 * @example
 * ```typescript
 * kebabCase("helloWorld"); // "hello-world"
 * kebabCase("Hello World"); // "hello-world"
 * ```
 */
export function kebabCase(input: string): string {
  return splitWords(input)
    .map((word) => word.toLowerCase())
    .join("-");
}

/**
 * 转换为下划线命名
 * @public
 * @func 下划线命名转换
 * @memberof module:common/string
 *
 * @param input - 原始字符串
 * @returns 下划线格式字符串
 *
 * @example
 * ```typescript
 * snakeCase("helloWorld"); // "hello_world"
 * snakeCase("Hello World"); // "hello_world"
 * ```
 */
export function snakeCase(input: string): string {
  return splitWords(input)
    .map((word) => word.toLowerCase())
    .join("_");
}

const HTML_ESCAPE_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/**
 * 转义 HTML 特殊字符
 * @public
 * @func HTML 转义
 * @memberof module:common/string
 *
 * @param str - 原始字符串
 * @returns 转义后的字符串
 *
 * @example
 * ```typescript
 * escapeHtml('<div class="a">Tom & Jerry\'s</div>');
 * // '&lt;div class=&quot;a&quot;&gt;Tom &amp; Jerry&#39;s&lt;/div&gt;'
 * ```
 */
export function escapeHtml(str: string): string {
  return str.replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char]);
}

/**
 * 手机号脱敏
 * @public
 * @func 手机号脱敏
 * @memberof module:common/string
 *
 * @param phone - 手机号字符串
 * @param start - 保留开头位数，默认为 3
 * @param end - 保留结尾位数，默认为 4
 * @returns 脱敏后的字符串
 *
 * @example
 * ```typescript
 * maskPhone("13812345678"); // "138****5678"
 * ```
 */
export function maskPhone(
  phone: string,
  start: number = 3,
  end: number = 4
): string {
  if (phone.length <= start + end) return phone;
  return (
    phone.slice(0, start) +
    "*".repeat(phone.length - start - end) +
    phone.slice(phone.length - end)
  );
}

/**
 * 邮箱脱敏
 * @public
 * @func 邮箱脱敏
 * @memberof module:common/string
 *
 * @param email - 邮箱字符串
 * @returns 脱敏后的邮箱字符串
 *
 * @example
 * ```typescript
 * maskEmail("test@example.com"); // "t**t@example.com"
 * ```
 */
export function maskEmail(email: string): string {
  const atIndex = email.indexOf("@");
  if (atIndex <= 0) return email;
  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex);
  if (local.length <= 2) {
    return "*".repeat(local.length) + domain;
  }
  return local.charAt(0) + "*".repeat(local.length - 2) + local.charAt(local.length - 1) + domain;
}
