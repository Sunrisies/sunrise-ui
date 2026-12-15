---
title: "ensureEnvironment"
description: "确保代码在特定环境中运行"
module: "common/env"
pageClass: "api-page function-page"
---


# ensureEnvironment

**模块**: `common/env`

<Badge type="tip" text="Function" color="purple" />

## 概述

ensureEnvironment function

## 签名

```typescript
const ensureEnvironment = (env: RuntimeEnvironment, feature: string): void
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| env | `RuntimeEnvironment` | 期望的运行环境 |
| feature | `string` | 功能名称，用于错误提示 |

## 返回值

**Type**: `void`

> 用于环境检查，如果当前环境不符合要求则抛出错误

## 案例1

```typescript
// 确保只在浏览器环境中执行
ensureEnvironment('browser', 'DOM操作');

// 确保只在Node.js环境中执行
ensureEnvironment('node', '文件系统操作');
```
