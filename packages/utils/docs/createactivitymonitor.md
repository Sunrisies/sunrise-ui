---
title: "createActivityMonitor"
description: "活动监控器"
module: "common/activity"
pageClass: "api-page function-page"
---


# createActivityMonitor

**模块**: `common/activity`

<Badge type="tip" text="Function" color="purple" />

## 概述

createActivityMonitor function

## 签名

```typescript
const createActivityMonitor = (options: ActivityMonitorOptions): ActivityMonitorController
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| options | `ActivityMonitorOptions` |  |

## 返回值

**Type**: `ActivityMonitorController`

> 用于监控用户活动状态，可以设置超时时间和各种回调函数。
支持自动启动、暂停恢复等功能，适用于会话超时、屏保等场景。

## 案例1

```typescript
// 基本用法
const monitor = createActivityMonitor({
  timeout: 5000,
  onTimeout: () => console.log('超时'),
  onActivity: () => console.log('检测到活动')
});

// 启动监控
monitor.start();

// 手动触发活动检查
monitor.check();

// 停止监控
monitor.stop();
```
