---
title: "truncate"
description: "截断字符串"
module: "common/string"
pageClass: "api-page function-page"
---


# truncate

**模块**: `common/string`

<Badge type="tip" text="Function" color="purple" />

## 概述

截断字符串，超出最大长度时追加后缀

## 签名

```typescript
const truncate = (str: string, maxLength: number, suffix: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| str | `string` | 原始字符串 |
| maxLength | `number` | 截断后的最大长度（包含后缀） |
| suffix | `string` | 省略后缀，默认为 "..." |

## 返回值

**Type**: `string`

> 截断后的字符串

## 案例1

```typescript
truncate("这是一个很长的字符串", 6); // "这是一..."
truncate("hello world", 8); // "hello..."
truncate("short", 10); // "short"
```
