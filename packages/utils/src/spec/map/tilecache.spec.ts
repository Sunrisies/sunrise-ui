import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { useTileCache } from "../../common/map/mapbox/TileCache";

const localStore = vi.hoisted(() => ({
  getCacheByKey: vi.fn(),
  setCacheToLocal: vi.fn(),
  clearCache: vi.fn(),
  getCacheSize: vi.fn(),
  getCacheCount: vi.fn(),
}));

vi.mock("../../common/localStore", () => ({
  useLocalStore: () => localStore,
}));

describe("useTileCache", () => {
  const tileUrl = "https://example.com/tiles/{z}/{x}/{y}.png";

  beforeEach(() => {
    vi.clearAllMocks();
    localStore.getCacheByKey.mockResolvedValue(null);
    localStore.setCacheToLocal.mockResolvedValue(undefined);
    localStore.clearCache.mockResolvedValue(undefined);
    localStore.getCacheSize.mockResolvedValue("0 B");
    localStore.getCacheCount.mockResolvedValue(0);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("根据坐标模板生成瓦片 URL", () => {
    const cache = useTileCache({ urlTemplate: tileUrl });
    expect(cache.getTileUrl({ z: 3, x: 4, y: 5 })).toBe(
      "https://example.com/tiles/3/4/5.png"
    );
  });

  it("缓存命中时直接返回 ImageBitmap，不发起网络请求", async () => {
    const cachedBlob = new Blob(["cached"]);
    localStore.getCacheByKey.mockResolvedValue(cachedBlob);
    const bitmap = { width: 256, height: 256 } as ImageBitmap;
    const createImageBitmap = vi.fn().mockResolvedValue(bitmap);
    vi.stubGlobal("createImageBitmap", createImageBitmap);
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const cache = useTileCache({ urlTemplate: tileUrl });
    const result = await cache.loadTile({ z: 1, x: 2, y: 3 });

    expect(result).toBe(bitmap);
    expect(localStore.getCacheByKey).toHaveBeenCalledWith(
      "https://example.com/tiles/1/2/3.png"
    );
    expect(fetchMock).not.toHaveBeenCalled();
    expect(createImageBitmap).toHaveBeenCalledWith(cachedBlob);
  });

  it("缓存未命中时请求网络并写入缓存", async () => {
    const blob = new Blob(["tile"]);
    const bitmap = { width: 256, height: 256 } as ImageBitmap;
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      blob: vi.fn().mockResolvedValue(blob),
    });
    vi.stubGlobal("fetch", fetchMock);
    vi.stubGlobal("createImageBitmap", vi.fn().mockResolvedValue(bitmap));

    const cache = useTileCache({ urlTemplate: tileUrl });
    const result = await cache.loadTile({ z: 1, x: 2, y: 3 });

    expect(result).toBe(bitmap);
    expect(fetchMock).toHaveBeenCalledWith(
      "https://example.com/tiles/1/2/3.png",
      expect.objectContaining({ signal: expect.anything() })
    );
    expect(localStore.setCacheToLocal).toHaveBeenCalledWith(
      "https://example.com/tiles/1/2/3.png",
      blob
    );
  });

  it("网络请求失败时抛出错误", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 404, statusText: "Not Found" })
    );
    const cache = useTileCache({ urlTemplate: tileUrl });
    await expect(cache.loadTile({ z: 1, x: 2, y: 3 })).rejects.toThrow(
      "Failed to load tile 1/2/3"
    );
  });

  it("请求被中止时不打印错误日志并透传 AbortError", async () => {
    const abortError = new Error("aborted");
    abortError.name = "AbortError";
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(abortError));
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const cache = useTileCache({ urlTemplate: tileUrl });

    await expect(cache.loadTile({ z: 1, x: 2, y: 3 })).rejects.toThrow("aborted");
    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });

  it("统计信息、清空缓存与自定义数据源", async () => {
    localStore.getCacheSize.mockResolvedValue("2.00 MB");
    localStore.getCacheCount.mockResolvedValue(3);
    const cache = useTileCache({
      urlTemplate: tileUrl,
      tileSize: 256,
      minzoom: 1,
      maxzoom: 12,
    });

    const stats = await cache.getCacheStats();
    expect(stats).toEqual({
      count: 3,
      size: 2 * 1024 * 1024,
      sizeInMB: "2.00 MB",
    });

    await cache.clearCache();
    expect(localStore.clearCache).toHaveBeenCalledTimes(1);

    const source = cache.createRasterSource();
    expect(source.id).toBe("custom-tile-source");
    expect(source.type).toBe("custom");
    expect(source.dataType).toBe("raster");
    expect(source.tileSize).toBe(256);
    expect(source.minzoom).toBe(1);
    expect(source.maxzoom).toBe(12);
    expect(() => source.onAdd?.({} as never)).not.toThrow();
    expect(() => source.onRemove?.({} as never)).not.toThrow();
    expect(() => cache.unloadTile({ z: 1, x: 2, y: 3 })).not.toThrow();
  });
});
