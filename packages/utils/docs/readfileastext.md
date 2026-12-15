---
title: "readFileAsText"
pageClass: "api-page function-page"
---


# readFileAsText

<Badge type="tip" text="Function" color="purple" />

## 概述

readFileAsText function

## 签名

```typescript
const readFileAsText = (file: File): Promise<string>
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| file | `File` | 文件对象 |

## 返回值

**Type**: `Promise<string>`

> Promise&lt;string&gt; 文件内容

## 案例1

```typescript
const fileInput = document.getElementById('file-input') as HTMLInputElement;
const file = fileInput.files?.[0];
if (file) {
  const content = await readFileAsText(file);
  console.log(content); // 文件文本内容
}
```
