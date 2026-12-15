---
title: "TimeUpdater"
description: "时间更新管理"
module: "common/TimeUpdater"
pageClass: "api-page class-page"
sidebar: "auto"
---


# TimeUpdater

**模块**: `common/TimeUpdater`

<Badge type="tip" text="Class" color="blue" />

## 概述

时间更新管理器

提供自动更新时间数据的能力，通过回调函数传递格式化后的时间信息。
内置定时器每秒钟更新一次时间数据，需手动调用启动/停止方法

## Constructor

```typescript
new TimeUpdater()
```

## 方法

### startUpdate

- 开始定期更新时间

```typescript
function startUpdate(callback: (result: UpTimeType) => void): void
```

### stopUpdate

- 停止定期更新时间

```typescript
function stopUpdate(): void
```

## 案例1

```typescript
const updater = new TimeUpdater();

// 启动时间更新
updater.startUpdate(({ nowTime }) => {
  console.log('当前时间:', nowTime);
});

// 停止更新时间
updater.stopUpdate();
```
