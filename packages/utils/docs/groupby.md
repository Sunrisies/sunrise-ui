---
title: "groupBy"
pageClass: "api-page function-page"
---


# groupBy

<Badge type="tip" text="Function" color="purple" />

## 概述

数组分组

根据指定的键或回调函数对数组元素进行分组

## 签名

```typescript
const groupBy = (array: T[], keyOrFn: keyof T | (item: T) => string | number): Record<string, T[]>
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| array | `T[]` | 待分组的数组 |
| keyOrFn | `keyof T \| (item: T) => string \| number` | 分组键名或分组回调函数 |

## 返回值

**Type**: `Record<string, T[]>`

> 分组后的对象，键为分组标识，值为对应元素数组

## 案例1

```typescript
// 按键名分组
groupBy([{type: 'A'}, {type: 'B'}, {type: 'A'}], 'type')
// {A: [{type: 'A'}, {type: 'A'}], B: [{type: 'B'}]}

// 按回调函数分组
groupBy([1.2, 2.8, 3.5], n => Math.floor(n))
// {1: [1.2], 2: [2.8], 3: [3.5]}
```
