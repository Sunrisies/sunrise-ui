---
title: "kebabCase"
description: "短横线命名转换"
module: "common/string"
pageClass: "api-page function-page"
---


# kebabCase

**模块**: `common/string`

<Badge type="tip" text="Function" color="purple" />

## 概述

转换为短横线命名

## 签名

```typescript
const kebabCase = (input: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| input | `string` | 原始字符串 |

## 返回值

**Type**: `string`

> 短横线格式字符串

## 案例1

```typescript
kebabCase("helloWorld"); // "hello-world"
kebabCase("Hello World"); // "hello-world"
```
