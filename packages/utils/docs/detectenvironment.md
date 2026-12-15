---
title: "detectEnvironment"
description: "检测当前运行环境"
module: "common/env"
pageClass: "api-page function-page"
---


# detectEnvironment

**模块**: `common/env`

<Badge type="tip" text="Function" color="purple" />

## 概述

检测当前运行环境

通过检查全局对象的存在性来判断当前运行环境

## 签名

```typescript
const detectEnvironment = (): RuntimeEnvironment
```

## 返回值

**Type**: `RuntimeEnvironment`

> 返回当前运行环境类型

## 案例1

```typescript
const env = detectEnvironment();
if (env === 'browser') {
  console.log('Running in browser');
}
```
