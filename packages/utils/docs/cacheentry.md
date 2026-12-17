---
title: "CacheEntry"
pageClass: "api-page interface-page"
---


# CacheEntry

<Badge type="tip" text="Interface" color="green" />

## 概述

批量写入缓存条目

## 属性

| Property | 类型 | 描述 |
|----------|------|-------------|
| key | `string` | 缓存键 |
| ttl | `number` | 过期时间（毫秒），不传时使用批量操作的默认 TTL |
| value | `CacheValue` | 缓存值 |
