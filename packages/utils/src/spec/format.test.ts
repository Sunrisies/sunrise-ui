import { describe, it, expect } from 'vitest'
import { formatBytes } from '../common/index'

describe('formatBytes', () => {
  // 基本功能测试
  it('应正确格式化基本字节值', () => {
    expect(formatBytes(0)).toBe('0 B')
    expect(formatBytes(1024)).toBe('1 KB')
    expect(formatBytes(1234567)).toBe('1.18 MB')
  })

  // 二进制单位测试
  it('应正确处理IEC二进制单位', () => {
    expect(formatBytes(1024, { useIECUnits: true })).toBe('1 KiB')
    expect(formatBytes(1048576, { useIECUnits: true })).toBe('1 MiB')
  })

  // 十进制基数测试
  it('应正确处理十进制基数', () => {
    expect(formatBytes(1000, { base: 1000 })).toBe('1 KB')
    expect(formatBytes(1000000, { base: 1000 })).toBe('1 MB')
  })

  // 本地化测试
  it('应正确处理本地化', () => {
    expect(formatBytes(1234.56, { locale: 'de-DE' })).toBe('1,21 KB')
    expect(formatBytes(1234.56, { locale: 'zh-CN' })).toBe('1.21 KB')
  })

  // 自定义单位测试
  it('应正确处理自定义单位', () => {
    const customUnits = ['字节', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
    expect(formatBytes(1024, { units: customUnits })).toBe('1 KB')
    expect(formatBytes(0, { units: customUnits })).toBe('0 字节')
  })

  // 精度控制测试
  it('应正确处理精度', () => {
    expect(formatBytes(1234, { digits: 2 })).toBe('1.21 KB')
    expect(formatBytes(1234, { digits: 0 })).toBe('1 KB')
  })

  // 错误处理测试
  it('应正确处理错误', () => {
    // 无效输入
    expect(() => formatBytes(NaN)).toThrow(TypeError)
    expect(() => formatBytes(Number.POSITIVE_INFINITY)).toThrow(TypeError)

    // 负值
    expect(() => formatBytes(-1)).toThrow(RangeError)

    // 自定义错误消息
    const errorMessages = {
      invalidNumber: '无效数字',
      negativeValue: '不能为负数'
    }
    expect(() => formatBytes(NaN, { errorMessages }))
      .toThrow(errorMessages.invalidNumber)
  })

  // 边界值测试
  it('应正确处理边缘情况', () => {
    // 极大值
    expect(formatBytes(Number.MAX_SAFE_INTEGER)).toMatch(/^[\d,.]+ [KMGTPEZY]B$/)

    // 极小值
    expect(formatBytes(0.1)).toBe('0.10 B')

    // 接近单位边界值
    expect(formatBytes(1023)).toBe('1,023 B')
    expect(formatBytes(1024)).toBe('1 KB')
  })

  // ---- 新增测试 ----

  // units 数组长度校验
  it('应校验 units 数组长度', () => {
    expect(() => formatBytes(0, { units: ['B', 'KB'] })).toThrow(TypeError)
    expect(() => formatBytes(0, { units: ['B', 'KB', 'MB'] })).toThrow(TypeError)
  })

  // 无效 locale 降级处理
  it('应处理无效 locale 并降级', () => {
    // 无效 locale 不应抛出异常，而是降级到 'en'
    expect(() => formatBytes(1024, { locale: 'xxx-invalid' })).not.toThrow()
    expect(formatBytes(1024, { locale: 'xxx-invalid' })).toBe('1 KB')
  })

  // digits 参数校验
  it('应校验 digits 参数', () => {
    expect(() => formatBytes(1024, { digits: -1 })).toThrow(TypeError)
    expect(() => formatBytes(1024, { digits: 1.5 })).toThrow(TypeError)
  })

  // useIECUnits + base 交互
  it('IEC 模式忽略 base 参数', () => {
    // base: 1000 但 useIECUnits: true，应始终按 1024 计算
    expect(formatBytes(1024, { base: 1000, useIECUnits: true })).toBe('1 KiB')
    expect(formatBytes(1048576, { base: 1000, useIECUnits: true })).toBe('1 MiB')
  })

  // 极大值精确断言
  it('应正确格式化极大值', () => {
    expect(formatBytes(1024 ** 2)).toBe('1 MB')
    expect(formatBytes(1024 ** 3)).toBe('1 GB')
    expect(formatBytes(1024 ** 4)).toBe('1 TB')
    expect(formatBytes(1024 ** 5)).toBe('1 PB')
  })

  // digits: 0 应被视为有效值（非 undefined）
  it('digits: 0 应正确处理', () => {
    expect(formatBytes(1234, { digits: 0 })).toBe('1 KB')
  })

  // IEC 模式下 0 值
  it('IEC 模式下 0 值应正确显示', () => {
    expect(formatBytes(0, { useIECUnits: true })).toBe('0 Bytes')
  })

  // 十进制基数下的极大值
  it('十进制基数下应正确格式化', () => {
    expect(formatBytes(1000 ** 2, { base: 1000 })).toBe('1 MB')
    expect(formatBytes(1000 ** 3, { base: 1000 })).toBe('1 GB')
  })
})

import { vi } from 'vitest'

describe('formatBytes 补充测试', () => {
  it('Intl 格式化抛错时降级到英文 locale', () => {
    const spy = vi.spyOn(Intl, 'NumberFormat').mockImplementationOnce(function () {
      throw new RangeError('invalid locale');
    } as any)
    try {
      expect(formatBytes(1024, { locale: 'invalid-locale-fallback-test' })).toBe('1 KB')
      expect(spy).toHaveBeenCalled()
    } finally {
      spy.mockRestore()
    }
  })
})
