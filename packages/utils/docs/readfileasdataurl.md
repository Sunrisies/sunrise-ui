---
title: "readFileAsDataURL"
pageClass: "api-page function-page"
---


# readFileAsDataURL

<Badge type="tip" text="Function" color="purple" />

## 概述

readFileAsDataURL function

## 签名

```typescript
const readFileAsDataURL = (file: File): Promise<string>
```

## 参数

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| file | `File` | 文件对象 |

## 返回值

**Type**: `Promise<string>`

> Promise&lt;DataURL&gt; DataURL字符串

## 案例1

```typescript
const fileInput = document.getElementById('file-input') as HTMLInputElement;
const file = fileInput.files?.[0];
if (file) {
  const dataUrl = await readFileAsDataURL(file);
  console.log(dataUrl); // "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ..."
}
```
