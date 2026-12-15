---
title: "TimeFormatter"
pageClass: "api-page class-page"
sidebar: "auto"
---


# TimeFormatter

<Badge type="tip" text="Class" color="blue" />

## 概述

TimeFormatter class

## Constructor

```typescript
new TimeFormatter()
```

## 方法

### formatDate

- 生成符合 ISO 8601 的短日期格式字符串

```typescript
function formatDate(date: Date): string
```

### formatTime

- 生成标准化时间字符串

```typescript
function formatTime(date: Date): string
```

### getWeekday

- 获取中文星期名称

```typescript
function getWeekday(date: Date): string
```
