---
title: "range"
pageClass: "api-page function-page"
---


# range

<Badge type="tip" text="Function" color="purple" />

## 概述

range function

## 签名

```typescript
const range = (start: number, end: number, step: number): number[]
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| start | `number` | 开始数字（包含） |
| end | `number` | 结束数字（包含） |
| step | `number` | 步长，默认为1 |

## 返回值

**Type**: `number[]`

> 生成指定范围的数字数组

## 案例1

```typescript
range(1, 5) // [1, 2, 3, 4, 5]
range(5, 1) // [5, 4, 3, 2, 1]
range(0, 10, 2) // [0, 2, 4, 6, 8, 10]
```
