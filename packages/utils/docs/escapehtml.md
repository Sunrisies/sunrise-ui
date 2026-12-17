---
title: "escapeHtml"
description: "HTML 转义"
module: "common/string"
pageClass: "api-page function-page"
---


# escapeHtml

**模块**: `common/string`

<Badge type="tip" text="Function" color="purple" />

## 概述

转义 HTML 特殊字符

## 签名

```typescript
const escapeHtml = (str: string): string
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| str | `string` | 原始字符串 |

## 返回值

**Type**: `string`

> 转义后的字符串

## 案例1

```typescript
escapeHtml('<div class="a">Tom & Jerry\'s</div>');
// '&lt;div class=&quot;a&quot;&gt;Tom &amp; Jerry&#39;s&lt;/div&gt;'
```
