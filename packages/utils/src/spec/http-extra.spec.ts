import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { downloadFile, downloadLocalFile, URLSearchParamsUtils } from "../browser/http";

function mockResponse(contentType: string) {
  return {
    ok: true,
    statusText: "OK",
    headers: new Headers({ "content-type": contentType }),
    blob: vi.fn().mockResolvedValue(new Blob(["data"], { type: contentType })),
  } as unknown as Response;
}

describe("downloadFile 补充测试", () => {
  let anchor: { href: string; download: string; click: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    anchor = { href: "", download: "", click: vi.fn() };
    (URL as any).createObjectURL = vi.fn(() => "blob:mock-url");
    (URL as any).revokeObjectURL = vi.fn();
    vi.spyOn(document, "createElement").mockReturnValue(anchor as unknown as HTMLElement);
    vi.spyOn(document.body, "appendChild").mockImplementation((node) => node);
    vi.spyOn(document.body, "removeChild").mockImplementation((node) => node);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it.each([
    ["application/octet-stream"],
    ["application/zip"],
    ["image/png"],
  ])("允许下载文件类型 %s", async (contentType) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(mockResponse(contentType)));
    await expect(downloadFile("https://example.com/file", "file.bin")).resolves.toBeUndefined();
    expect(anchor.download).toBe("file.bin");
    expect(anchor.click).toHaveBeenCalled();
    expect(URL.revokeObjectURL).toHaveBeenCalled();
  });

  it("服务器返回非文件类型内容时抛出错误", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(mockResponse("text/html")));
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(downloadFile("https://example.com/page", "page.html")).rejects.toThrow(
      "下载失败：服务器返回非文件类型内容"
    );
    expect(errorSpy).toHaveBeenCalled();
  });

  it("content-type 缺失时抛出错误", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        headers: new Headers(),
        blob: vi.fn(),
      })
    );
    vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(downloadFile("https://example.com/x", "x.bin")).rejects.toThrow(
      "下载失败：服务器返回非文件类型内容"
    );
  });
});

describe("downloadLocalFile 补充测试", () => {
  let anchor: { href: string; download: string; click: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    anchor = { href: "", download: "", click: vi.fn() };
    (URL as any).createObjectURL = vi.fn(() => "blob:local-url");
    (URL as any).revokeObjectURL = vi.fn();
    vi.spyOn(document, "createElement").mockReturnValue(anchor as unknown as HTMLElement);
    vi.spyOn(document.body, "appendChild").mockImplementation((node) => node);
    vi.spyOn(document.body, "removeChild").mockImplementation((node) => node);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("下载本地 Blob 并释放 URL", async () => {
    const blob = new Blob(["local"], { type: "text/plain" });
    await downloadLocalFile(blob, "local.txt");

    expect(URL.createObjectURL).toHaveBeenCalledWith(blob);
    expect(anchor.href).toBe("blob:local-url");
    expect(anchor.download).toBe("local.txt");
    expect(anchor.click).toHaveBeenCalledTimes(1);
    expect(document.body.appendChild).toHaveBeenCalledWith(anchor);
    expect(document.body.removeChild).toHaveBeenCalledWith(anchor);
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:local-url");
  });

  it("创建 URL 失败时记录错误并抛出", async () => {
    (URL as any).createObjectURL = vi.fn(() => {
      throw new Error("create failed");
    });
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(downloadLocalFile(new Blob(["x"]), "x.txt")).rejects.toThrow("create failed");
    expect(errorSpy).toHaveBeenCalled();
  });
});

describe("URLSearchParamsUtils 补充测试", () => {
  it("undefined / null 输入返回空字符串", () => {
    expect(URLSearchParamsUtils(undefined as any)).toBe("");
    expect(URLSearchParamsUtils(null as any)).toBe("");
  });
});
