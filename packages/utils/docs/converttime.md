---
title: "convertTime"
description: "转换时长"
module: "common/convertTime"
pageClass: "api-page function-page"
---


# convertTime

**模块**: `common/convertTime`

<Badge type="tip" text="Function" color="purple" />

## 概述

将秒数转换为易读的时长字符串

支持从秒到天的单位转换，自动选择最合适的单位组合
注意：超过24小时会显示天数，超过60分钟显示小时，以此类推

## 签名

```typescript
const convertTime = (duration: number, type: "en" | "zh"): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| duration | `number` | 以秒为单位的时长（必须为数字类型） |
| type | `"en" \| "zh"` | 输出语言类型，支持中文（zh）和英文（en） |

## 返回值

**Type**: `string`

> 格式化后的时长字符串（示例：3 天 2 时 5 分 / 46 秒）

## 案例1

```typescript
// 基本用法
convertTime(3661); // "1 时 1 分 1 秒"
```

## 案例2

```typescript
// 小数四舍五入到整数秒
convertTime(45.5); // "46 秒"
```

## 案例3

```typescript
// 英文显示
convertTime(100000, 'en'); // "1 d 3 h 46 m 40 s"
```
