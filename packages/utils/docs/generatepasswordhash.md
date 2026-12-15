---
title: "generatePasswordHash"
pageClass: "api-page function-page"
---


# generatePasswordHash

<Badge type="tip" text="Function" color="purple" />

## 概述

generatePasswordHash function

## 签名

```typescript
const generatePasswordHash = (password: string, salt?: string, iterations: number, keyLength: number, hashAlgorithm: string): Promise<{ hash: string; salt: string }>
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| password | `string` | 密码 |
| salt | `string` | 盐值，如果不提供则随机生成 |
| iterations | `number` | 迭代次数，默认为10000 |
| keyLength | `number` | 密钥长度，默认为32 |
| hashAlgorithm | `string` | 哈希算法，默认为'SHA-256' |

## 返回值

**Type**: `Promise<{ hash: string; salt: string }>`

> 包含盐值和哈希值的对象

## 案例1

```typescript
// 生成密码哈希
const { salt, hash } = await generatePasswordHash('myPassword');

// 验证密码
const { hash: newHash } = await generatePasswordHash('myPassword', salt);
const isValid = hash === newHash; // true
```
