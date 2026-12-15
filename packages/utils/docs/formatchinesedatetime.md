---
title: "formatChineseDateTime"
description: "格式化中文日期时间"
module: "common/formatChineseDateTime"
pageClass: "api-page function-page"
---


# formatChineseDateTime

**模块**: `common/formatChineseDateTime`

<Badge type="tip" text="Function" color="purple" />

## 概述

将时间值格式化为中文长日期时间字符串

支持 Date 实例和 ISO 格式字符串解析，统一按北京时间（Asia/Shanghai，UTC+8）格式化
注意：月份显示会自动加 1（Date 对象月份从 0 开始计数）

## 签名

```typescript
const formatChineseDateTime = (date: string | Date): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| date | `string \| Date` | 可解析的时间值（Date 实例或 ISO 字符串） |

## 返回值

**Type**: `string`

> 中文格式的日期时间字符串（YYYY年MM月DD日 HH:mm:ss）

## 案例1

```typescript
// 格式化当前时间
formatChineseDateTime(new Date());

@example
// 处理跨年日期
formatChineseDateTime('2024-01-01T00:00:00'); // "2024年01月01日 00:00:00"
```
