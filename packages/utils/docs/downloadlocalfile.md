---
title: "downloadLocalFile"
description: "下载本地文件"
module: "browser/downloadLocalFile"
pageClass: "api-page function-page"
---


# downloadLocalFile

**模块**: `browser/downloadLocalFile`

<Badge type="tip" text="Function" color="purple" />

## 概述

downloadLocalFile function

## 签名

```typescript
const downloadLocalFile = (file: Blob | File, filename: string): Promise<void>
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| file | `Blob \| File` | 要下载的文件（File 或 Blob 对象） |
| filename | `string` | 保存时使用的文件名（需包含扩展名） |

## 返回值

**Type**: `Promise<void>`

> module:browser/downloadLocalFile

## 案例1

```typescript
// 从文件输入获取文件并下载
const input = document.querySelector('input[type="file"]');
const file = input.files[0];
await downloadLocalFile(file, 'backup-file.pdf');

// 直接下载 Blob 数据
const blob = new Blob(['Hello World'], { type: 'text/plain' });
await downloadLocalFile(blob, 'hello.txt');
```
