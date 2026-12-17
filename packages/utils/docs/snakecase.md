---
title: "snakeCase"
description: "下划线命名转换"
module: "common/string"
pageClass: "api-page function-page"
---


# snakeCase

**模块**: `common/string`

<Badge type="tip" text="Function" color="purple" />

## 概述

转换为下划线命名

## 签名

```typescript
const snakeCase = (input: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| input | `string` | 原始字符串 |

## 返回值

**Type**: `string`

> 下划线格式字符串

## 案例1

```typescript
snakeCase("helloWorld"); // "hello_world"
snakeCase("Hello World"); // "hello_world"
```
