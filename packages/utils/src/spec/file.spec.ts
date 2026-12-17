import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const downloadFileMock = vi.hoisted(() => vi.fn().mockResolvedValue(undefined));

vi.mock("../browser/http", () => ({
  downloadFile: downloadFileMock,
}));

import {
  getFileExtension,
  getFileName,
  formatFileSize,
  readFileAsDataURL,
  readFileAsText,
  createAndDownloadFile,
  isAllowedFileType,
  isFileSizeExceeded,
} from "../browser/file";

let readerMode: "string" | "non-string" | "error" = "string";

class MockFileReader {
  result: string | ArrayBuffer | null = null;
  error: Error | null = null;
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;

  readAsDataURL = vi.fn(() => {
    if (readerMode === "error") {
      this.error = new Error("read error");
      this.onerror?.();
      return;
    }
    this.result = readerMode === "non-string" ? new ArrayBuffer(2) : "data:text/plain;base64,b2s=";
    this.onload?.();
  });

  readAsText = vi.fn(() => {
    if (readerMode === "error") {
      this.error = new Error("read error");
      this.onerror?.();
      return;
    }
    this.result = readerMode === "non-string" ? new ArrayBuffer(2) : "hello text";
    this.onload?.();
  });
}

describe("file 工具函数", () => {
  beforeEach(() => {
    readerMode = "string";
    vi.stubGlobal("FileReader", MockFileReader);
    (URL as any).createObjectURL = vi.fn(() => "blob:mock-url");
    (URL as any).revokeObjectURL = vi.fn();
    downloadFileMock.mockClear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  afterAll(() => {
    vi.unstubAllGlobals();
  });

  it("getFileExtension 获取扩展名", () => {
    expect(getFileExtension("document.pdf")).toBe("pdf");
    expect(getFileExtension("image.jpeg")).toBe("jpeg");
    expect(getFileExtension("archive.tar.gz")).toBe("gz");
    expect(getFileExtension("README")).toBe("");
    expect(getFileExtension(".gitignore")).toBe("");
  });

  it("getFileName 获取不带扩展名的文件名", () => {
    expect(getFileName("document.pdf")).toBe("document");
    expect(getFileName("path/to/image.jpeg")).toBe("image");
    expect(getFileName("README")).toBe("README");
    expect(getFileName("")).toBe("");
    expect(getFileName("dir/")).toBe("");
  });

  it("formatFileSize 格式化文件大小", () => {
    expect(formatFileSize(0)).toBe("0 Bytes");
    expect(formatFileSize(1024)).toBe("1 KB");
    expect(formatFileSize(1048576)).toBe("1 MB");
    expect(formatFileSize(123456789)).toBe("117.74 MB");
    expect(formatFileSize(1500, 0)).toBe("1 KB");
    expect(formatFileSize(1500, -1)).toBe("1 KB");
    expect(formatFileSize(1500, 2)).toBe("1.46 KB");
  });

  it("readFileAsDataURL 成功读取字符串", async () => {
    await expect(readFileAsDataURL(new File(["x"], "x.txt"))).resolves.toBe(
      "data:text/plain;base64,b2s="
    );
  });

  it("readFileAsDataURL 结果不是字符串时 reject", async () => {
    readerMode = "non-string";
    await expect(readFileAsDataURL(new File(["x"], "x.txt"))).rejects.toThrow(
      "Failed to read file as DataURL"
    );
  });

  it("readFileAsDataURL 读取错误时 reject", async () => {
    readerMode = "error";
    await expect(readFileAsDataURL(new File(["x"], "x.txt"))).rejects.toThrow("read error");
  });

  it("readFileAsText 成功读取字符串", async () => {
    await expect(readFileAsText(new File(["x"], "x.txt"))).resolves.toBe("hello text");
  });

  it("readFileAsText 结果不是字符串时 reject", async () => {
    readerMode = "non-string";
    await expect(readFileAsText(new File(["x"], "x.txt"))).rejects.toThrow(
      "Failed to read file as text"
    );
  });

  it("readFileAsText 读取错误时 reject", async () => {
    readerMode = "error";
    await expect(readFileAsText(new File(["x"], "x.txt"))).rejects.toThrow("read error");
  });

  it("createAndDownloadFile 创建 Blob 并触发下载与释放 URL", () => {
    createAndDownloadFile('{"a":1}', "data.json", "application/json");

    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
    const blob = (URL.createObjectURL as any).mock.calls[0][0] as Blob;
    expect(blob.type).toBe("application/json");
    expect(blob.size).toBeGreaterThan(0);
    expect(downloadFileMock).toHaveBeenCalledWith("blob:mock-url", "data.json");
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:mock-url");

    createAndDownloadFile("plain", "a.txt");
    const defaultBlob = (URL.createObjectURL as any).mock.calls[1][0] as Blob;
    expect(defaultBlob.type).toBe("text/plain");
  });

  it("isAllowedFileType 判断 MIME 类型", () => {
    const file = { type: "image/png" } as File;
    expect(isAllowedFileType(file, ["image/jpeg", "image/png"])).toBe(true);
    expect(isAllowedFileType(file, ["application/pdf"])).toBe(false);
    expect(isAllowedFileType(file, [])).toBe(false);
  });

  it("isFileSizeExceeded 判断文件大小", () => {
    const exactlyLimit = { size: 5 * 1024 * 1024 } as File;
    const overLimit = { size: 5 * 1024 * 1024 + 1 } as File;
    expect(isFileSizeExceeded(exactlyLimit, 5)).toBe(false);
    expect(isFileSizeExceeded(overLimit, 5)).toBe(true);
    expect(isFileSizeExceeded({ size: 0 } as File, 0)).toBe(false);
  });
});
