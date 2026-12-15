---
title: "TileCacheConfig"
pageClass: "api-page interface-page"
---


# TileCacheConfig

<Badge type="tip" text="Interface" color="green" />

## 概述

TileCacheConfig interface

## 属性

| Property | 类型 | 描述 |
|----------|------|-------------|
| dbName | `string` | 数据库名称 |
| debug | `boolean` | 是否开启调试模式 |
| maxzoom | `number` | 最大缩放级别 |
| minzoom | `number` | 最小缩放级别 |
| tileSize | `number` | 瓦片大小 |
| urlTemplate | `string` | 瓦片URL模板，使用{z}、{x}、{y}作为占位符 |
