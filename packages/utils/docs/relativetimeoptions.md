---
title: "RelativeTimeOptions"
description: "相对时间描述工具"
module: "common/date"
pageClass: "api-page interface-page"
---


# RelativeTimeOptions

**模块**: `common/date`

<Badge type="tip" text="Interface" color="green" />

## 概述

相对时间格式化配置选项接口

用于配置相对时间显示的格式和行为

支持自定义时间参考点、语言设置和文案显示

## 属性

| Property | 类型 | 描述 |
|----------|------|-------------|
| locale | `"zh-CN" \| "en-US"` | 设置显示语言 |
| messages | `{ days?: string; future?: string; hours?: string; justNow?: string; minutes?: string; months?: string; past?: string; seconds?: string; weeks?: string; years?: string }` | 自定义文案配置 |
| now | `string \| number \| Date` | 设置当前时间的参考点 |
