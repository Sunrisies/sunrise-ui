---
title: "camelCase"
description: "小驼峰命名转换"
module: "common/string"
pageClass: "api-page function-page"
---


# camelCase

**模块**: `common/string`

<Badge type="tip" text="Function" color="purple" />

## 概述

转换为小驼峰命名

## 签名

```typescript
const camelCase = (input: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| input | `string` | 原始字符串 |

## 返回值

**Type**: `string`

> 小驼峰格式字符串

## 案例1

```typescript
camelCase("hello-world"); // "helloWorld"
camelCase("Hello World"); // "helloWorld"
```
