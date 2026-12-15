---
title: "createAndDownloadFile"
pageClass: "api-page function-page"
---


# createAndDownloadFile

<Badge type="tip" text="Function" color="purple" />

## 概述

createAndDownloadFile function

## 签名

```typescript
const createAndDownloadFile = (content: string, filename: string, mimeType: string): void
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| content | `string` | 文件内容 |
| filename | `string` | 文件名 |
| mimeType | `string` | MIME类型，默认为'text/plain' |

## 返回值

**Type**: `void`

> ```typescript
// 下载文本文件
createAndDownloadFile('Hello, world!', 'hello.txt');

// 下载JSON文件
const data = { name: 'John', age: 30 };
createAndDownloadFile(JSON.stringify(data, null, 2), 'data.json', 'application/json');
```

## 案例1

```typescript
// 下载文本文件
createAndDownloadFile('Hello, world!', 'hello.txt');

// 下载JSON文件
const data = { name: 'John', age: 30 };
createAndDownloadFile(JSON.stringify(data, null, 2), 'data.json', 'application/json');
```
