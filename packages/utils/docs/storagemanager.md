---
title: "StorageManager"
pageClass: "api-page class-page"
sidebar: "auto"
---


# StorageManager

<Badge type="tip" text="Class" color="blue" />

## 概述

存储管理类，提供面向对象的存储操作方式

## Constructor

```typescript
new StorageManager(prefix: string, type: StorageType)
```

## 方法

### clear

- 清空所有带前缀的存储项

```typescript
function clear(): void
```

### get

- 获取存储项

```typescript
function get(key: string): T | null
```

### keys

- 获取所有带前缀的键

```typescript
function keys(): string[]
```

### remove

- 删除存储项

```typescript
function remove(key: string): void
```

### set

- 设置存储项

```typescript
function set(key: string, value: T, expire?: number): void
```
