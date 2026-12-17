---
title: "Cache"
pageClass: "api-page interface-page"
---


# Cache

<Badge type="tip" text="Interface" color="green" />

## 概述

本地缓存记录

## 属性

| Property | 类型 | 描述 |
|----------|------|-------------|
| expiresAt | `number` | 过期时间戳（毫秒），不设置表示永不过期 |
| id | `number` | 自增主键 |
| key | `string` | 缓存键 |
| lastAccessed | `number` | 最近访问时间戳（毫秒），用于 LRU 淘汰 |
| value | `CacheValue \| null` | 缓存值 |
