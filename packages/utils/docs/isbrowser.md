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

isBrowser function

## 签名

```typescript
const isBrowser = (): boolean
```

## 返回值

**Type**: `boolean`

> 检查是否在浏览器环境中运行

## 案例1

```typescript
if (isBrowser()) {
  // 浏览器特定代码
  document.getElementById('app');
}
```
