---
title: "TileCacheConfig"
pageClass: "api-page interface-page"
---


# TileCacheConfig

<Badge type="tip" text="Interface" color="green" />

## 概述

瓦片缓存配置接口

## 属性

| Property | 类型 | 描述 |
|----------|------|-------------|
| dbName | `string` | 数据库名称 |
| debug | `boolean` | 是否开启调试模式 |
| maxEntries | `number` | 最大缓存条目数，超出后按 LRU 策略淘汰 |
| maxzoom | `number` | 最大缩放级别 |
| minzoom | `number` | 最小缩放级别 |
| tileSize | `number` | 瓦片大小 |
| ttl | `number` | 缓存过期时间（毫秒），不设置表示永不过期 |
| urlTemplate | `string` | 瓦片URL模板，使用{z}、{x}、{y}作为占位符 |
