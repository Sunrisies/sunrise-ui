---
title: "ActivityMonitorState"
module: "common/activity"
pageClass: "api-page interface-page"
---


# ActivityMonitorState

**模块**: `common/activity`

<Badge type="tip" text="Interface" color="green" />

## 概述

活动监控器状态接口

用于跟踪和监控活动状态的接口，包含活动状态、剩余时间和已运行时间等信息

## 属性

| Property | 类型 | 描述 |
|----------|------|-------------|
| elapsedTime | `number` | 活动已运行时间（毫秒） |
| isActive | `boolean` | 指示当前监控器是否处于活动状态 |
| remainingTime | `number` | 活动剩余时间（毫秒） |
