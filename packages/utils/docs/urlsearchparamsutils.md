---
title: "URLSearchParamsUtils"
description: "将请求参数对象转换为 URL 查询字符串。"
module: "browser/URLSearchParamsUtils"
pageClass: "api-page function-page"
---


# URLSearchParamsUtils

**模块**: `browser/URLSearchParamsUtils`

<Badge type="tip" text="Function" color="purple" />

## 概述

将请求参数对象转换为 URL 查询字符串

支持数组和基本类型处理，自动进行 URI 组件编码。注意嵌套对象会被转换为字符串形式（如 [object Object]），
建议使用扁平数据结构。本实现基于 URLSearchParams 标准 API，与 `qs` 等库的嵌套处理机制不同

## 签名

```typescript
const URLSearchParamsUtils = (data: object): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| data | `object` | 包含查询参数的对象（支持 Record&amp;lt;string, any&amp;gt; 类型） |

## 返回值

**Type**: `string`

> 经过 URL 编码的查询字符串（不带问号前缀）

## 案例1

```typescript
// 处理嵌套对象（实际开发中应避免）
URLSearchParamsUtils({ filter: { type: 'video', resolution: '1080p' } });
// 返回 'filter=[object%20Object]'
```

## 案例2

```typescript
// 处理数字和布尔值
URLSearchParamsUtils({ active: true, count: 42 });
// 返回 'active=true&count=42'
```
