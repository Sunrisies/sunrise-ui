---
title: "simpleHash"
pageClass: "api-page function-page"
---


# simpleHash

<Badge type="tip" text="Function" color="purple" />

## 概述

simpleHash function

## 签名

```typescript
const simpleHash = (str: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| str | `string` | 待哈希的字符串 |

## 返回值

**Type**: `string`

> 哈希值（32位十六进制字符串）

## 案例1

```typescript
const hash = simpleHash('Hello, world!'); // '2ef7bde608ce5404e97d5f042f95f89f1c232871'
```
