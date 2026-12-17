---
title: "useLocalStore"
pageClass: "api-page function-page"
---


# useLocalStore

<Badge type="tip" text="Function" color="purple" />

## 概述

本地存储工具类，基于 IndexedDB 实现

支持 TTL 过期、LRU 容量淘汰以及批量读写操作

## 签名

```typescript
const useLocalStore = (config: Config): UseLocalStoreReturn
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| config | `Config` |  |

## 返回值

**Type**: `UseLocalStoreReturn`
