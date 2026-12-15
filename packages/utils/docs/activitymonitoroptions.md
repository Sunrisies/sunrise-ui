---
title: "ActivityMonitorOptions"
module: "common/activity"
pageClass: "api-page interface-page"
---


# ActivityMonitorOptions

**模块**: `common/activity`

<Badge type="tip" text="Interface" color="green" />

## 概述

活动监控器配置选项接口

用于配置活动监控器的行为，包括超时设置、回调函数和自动控制选项

## 属性

| Property | 类型 | 描述 |
|----------|------|-------------|
| autoStart | `boolean` | 是否在创建监控器实例时自动启动监控 |
| onActivity | `() => void` | 检测到活动时执行的回调函数 |
| onStart | `() => void` | 监控器首次启动时执行的回调函数 |
| onStop | `() => void` | 监控器停止时执行的回调函数 |
| onTimeout | `() => void` | 超时时执行的回调函数 |
| pauseOnBlur | `boolean` | 是否在窗口失去焦点时暂停监控 |
| resumeOnFocus | `boolean` | 是否在窗口重新获得焦点时恢复监控 |
| timeout | `number` | 设置活动超时时间（毫秒） |
