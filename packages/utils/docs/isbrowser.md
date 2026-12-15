---
title: "isBrowser"
description: "检查是否在浏览器环境中运行"
module: "common/env"
pageClass: "api-page function-page"
---


# isBrowser

**模块**: `common/env`

<Badge type="tip" text="Function" color="purple" />

## 概述

检查是否在浏览器环境中运行

使用detectEnvironment()来判断当前环境是否为浏览器

## 签名

```typescript
const isBrowser = (): boolean
```

## 返回值

**Type**: `boolean`

> 如果当前在浏览器环境中返回true，否则返回false

## 案例1

```typescript
if (isBrowser()) {
  // 浏览器特定代码
  document.getElementById('app');
}
```
