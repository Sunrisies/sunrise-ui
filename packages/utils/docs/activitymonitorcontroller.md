---
title: "ActivityMonitorController"
description: "活动监控器控制接口"
module: "common/activity"
pageClass: "api-page interface-page"
---


# ActivityMonitorController

**模块**: `common/activity`

<Badge type="tip" text="Interface" color="green" />

## 概述

活动监控器控制接口

定义活动监控器实例提供的所有控制方法和状态访问接口

此接口定义了活动监控器的完整控制API，包括：
- 状态管理方法：启动、停止、暂停、恢复
- 状态查询方法：获取当前监控状态
- 活动检测方法：手动触发活动检查

## 属性

| Property | 类型 | 描述 |
|----------|------|-------------|
| check | `any` |  |
| getState | `any` |  |
| pause | `any` |  |
| resume | `any` |  |
| start | `any` |  |
| stop | `any` |  |
