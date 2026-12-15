---
title: "join"
pageClass: "api-page function-page"
---


# join

<Badge type="tip" text="Function" color="purple" />

## 概述

数组分隔

使用分隔符将数组元素连接成字符串

## 签名

```typescript
const join = (array: T[], separator: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待连接的数组 |
| separator | `string` | 分隔符，默认为逗号 |

## 返回值

**Type**: `string`

> 连接后的字符串

## 案例1

```typescript
join([1, 2, 3]) // "1,2,3"
join(['a', 'b', 'c'], ' - ') // "a - b - c"
join([1, 2, 3], '') // "123"
```
