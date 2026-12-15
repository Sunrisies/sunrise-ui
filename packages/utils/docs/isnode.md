---
title: "isNode"
description: "检查是否在 Node.js 环境中运行"
module: "common/env"
pageClass: "api-page function-page"
---


# isNode

**模块**: `common/env`

<Badge type="tip" text="Function" color="purple" />

## 概述

isNode function

## 签名

```typescript
const isNode = (): boolean
```

## 返回值

**Type**: `boolean`

> 检查是否在 Node.js 环境中运行

## 案例1

```typescript
if (isNode()) {
  // Node.js特定代码
  const fs = require('fs');
}
```
