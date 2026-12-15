---
title: "formatBytes"
description: "文件大小格式化工具"
module: "common/format"
pageClass: "api-page function-page"
---


# formatBytes

**模块**: `common/format`

<Badge type="tip" text="Function" color="purple" />

## 概述

文件大小格式化工具

智能格式化文件大小，支持以下特性：
- 支持二进制（1024）和十进制（1000）计算方式
- 支持国际化数字和单位显示
- 智能处理数字精度
- 支持自定义单位系统
- 处理极限值和边界情况

## 签名

```typescript
const formatBytes = (bytes: number, options?: FormatBytesOptions): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| bytes | `number` | 文件大小（字节数） |
| options | `FormatBytesOptions` | 格式化配置选项 |

## 返回值

**Type**: `string`

> 格式化后的文件大小字符串，格式为"数字 单位"

## 案例1

```typescript
// 基本用法
formatBytes(1024) // "1 KB"

// 使用二进制单位
formatBytes(1024, { base: 1024, useIECUnits: true }) // "1 KiB"

// 本地化显示（中文）
formatBytes(1024, {
  locale: 'zh-CN',
  units: ['字节', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'],
  errorMessages: {
    invalidNumber: '必须传入有效数字',
    negativeValue: '文件大小不能为负数'
  }
}) // "1 KB"

// 自定义精度
formatBytes(1234, { digits: 2 }) // "1.21 KB"

// 处理极限值
formatBytes(0) // "0 B"
formatBytes(Number.MAX_SAFE_INTEGER) // 最大可表示值
```
