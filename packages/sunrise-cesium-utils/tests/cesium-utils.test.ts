import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const store = {
    getCacheByKey: vi.fn(),
    setCacheToLocal: vi.fn(),
    clearCache: vi.fn(),
    getCacheSize: vi.fn(),
  };
  return {
    store,
    loadWithXhr: vi.fn(),
    fromDegrees: vi.fn((lon: number, lat: number, height = 0) => ({
      lon,
      lat,
      height,
    })),
    cartoFromDegrees: vi.fn((lon: number, lat: number) => ({ lon, lat })),
    distance: vi.fn(() => 123),
    fromCartesian: vi.fn(() => ({ longitude: Math.PI / 2, latitude: Math.PI / 4 })),
    rectFromDegrees: vi.fn((west: number, south: number, east: number, north: number) => ({
      west,
      south,
      east,
      north,
    })),
    computeWidth: vi.fn(() => 0.1),
    computeHeight: vi.fn(() => 0.2),
    worldToWindow: vi.fn(),
    sampleTerrain: vi.fn(),
    headingPitchRoll: vi.fn((h, p, r) => ({ h, p, r })),
    headingPitchRollToFixedFrame: vi.fn(() => ({ matrix: true })),
  };
});

vi.mock("cesium", () => {
  class Resource {
    static _Implementations = { loadWithXhr: mocks.loadWithXhr };
  }
  return {
    Cartesian2: class Cartesian2 {},
    Cartesian3: { fromDegrees: mocks.fromDegrees, distance: mocks.distance },
    Cartographic: {
      fromCartesian: mocks.fromCartesian,
      fromDegrees: mocks.cartoFromDegrees,
    },
    Math: {
      toDegrees: (rad: number) => (rad * 180) / Math.PI,
      toRadians: (deg: number) => (deg * Math.PI) / 180,
    },
    Rectangle: {
      fromDegrees: mocks.rectFromDegrees,
      computeWidth: mocks.computeWidth,
      computeHeight: mocks.computeHeight,
    },
    Ellipsoid: { WGS84: { maximumRadius: 6378137 } },
    defined: (value: unknown) => value !== undefined && value !== null,
    SceneTransforms: { worldToWindowCoordinates: mocks.worldToWindow },
    Viewer: class Viewer {},
    Resource,
    HeadingPitchRoll: { fromDegrees: mocks.headingPitchRoll },
    Transforms: { headingPitchRollToFixedFrame: mocks.headingPitchRollToFixedFrame },
    Matrix4: class Matrix4 {},
    sampleTerrain: mocks.sampleTerrain,
  };
});

vi.mock("sunrise-utils", () => ({
  useLocalStore: () => mocks.store,
}));

import { CoordinateUtils } from "../src/coordinate/index";
import { CameraUtils } from "../src/camera/index";
import { ScreenUtils } from "../src/screen/index";
import { jumpToPositions } from "../src/view/index";
import { ModelUtils } from "../src/model/index";

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

function createViewer() {
  return {
    camera: {
      position: { x: 1 },
      flyTo: vi.fn(),
      setView: vi.fn(),
      getPickRay: vi.fn(),
    },
    scene: {
      canvas: { width: 800, height: 600 },
      globe: { pick: vi.fn() },
      pick: vi.fn(),
    },
  } as any;
}

describe("CoordinateUtils", () => {
  it("cartesianToLonLat / cartographicToDegrees 转换角度", () => {
    expect(CoordinateUtils.cartesianToLonLat({} as any)).toEqual({
      Lon: 90,
      Lat: 45,
    });
    expect(
      CoordinateUtils.cartographicToDegrees({
        longitude: Math.PI / 2,
        latitude: Math.PI / 4,
      } as any)
    ).toEqual({ Lon: 90, Lat: 45 });
  });

  it("lonLatToCartesian 与 calculateDistance 委托给 Cesium", () => {
    expect(CoordinateUtils.lonLatToCartesian(116, 39, 10)).toEqual({
      lon: 116,
      lat: 39,
      height: 10,
    });
    expect(mocks.fromDegrees).toHaveBeenCalledWith(116, 39, 10);
    expect(CoordinateUtils.calculateDistance({} as any, {} as any)).toBe(123);
    expect(mocks.distance).toHaveBeenCalled();
  });
});

describe("CameraUtils", () => {
  it("flyTo / flyToLonLat / setView / getCurrentPosition", () => {
    const viewer = createViewer();
    const complete = vi.fn();
    const cancel = vi.fn();

    CameraUtils.flyTo(viewer, { x: 1 } as any, { duration: 5, complete, cancel });
    expect(viewer.camera.flyTo).toHaveBeenCalledWith(
      expect.objectContaining({
        destination: { x: 1 },
        duration: 5,
        complete,
        cancel,
        orientation: expect.objectContaining({
          heading: 0,
          pitch: -Math.PI / 2,
          roll: 0,
        }),
      })
    );

    CameraUtils.flyToLonLat(viewer, 120, 30);
    expect(mocks.fromDegrees).toHaveBeenCalledWith(120, 30, 1000);

    CameraUtils.setView(viewer, { x: 2 } as any);
    expect(viewer.camera.setView).toHaveBeenCalledWith(
      expect.objectContaining({ destination: { x: 2 } })
    );

    expect(CameraUtils.getCurrentPosition(viewer)).toEqual({ x: 1 });
  });
});

describe("ScreenUtils", () => {
  it("screenToLonLat: 无射线 / 无交点 / 正常转换", () => {
    const viewer = createViewer();
    viewer.camera.getPickRay.mockReturnValue(undefined);
    expect(ScreenUtils.screenToLonLat(viewer, {} as any)).toBeNull();

    viewer.camera.getPickRay.mockReturnValue({});
    viewer.scene.globe.pick.mockReturnValue(undefined);
    expect(ScreenUtils.screenToLonLat(viewer, {} as any)).toBeNull();

    viewer.scene.globe.pick.mockReturnValue({});
    expect(ScreenUtils.screenToLonLat(viewer, {} as any)).toEqual({
      Lon: 90,
      Lat: 45,
    });
  });

  it("lonLatToScreen / worldToScreen / 画布范围判断", () => {
    const viewer = createViewer();
    mocks.worldToWindow.mockReturnValue({ x: 100, y: 100 });
    expect(ScreenUtils.lonLatToScreen(viewer, 116, 39)).toEqual({ x: 100, y: 100 });
    expect(ScreenUtils.worldToScreen(viewer, {} as any)).toEqual({ x: 100, y: 100 });

    mocks.worldToWindow.mockReturnValue({ x: 900, y: 100 });
    expect(ScreenUtils.lonLatToScreen(viewer, 116, 39)).toBeNull();
    expect(ScreenUtils.worldToScreen(viewer, {} as any)).toBeNull();

    expect(ScreenUtils.isInCanvas(viewer, { x: 799, y: 599 } as any)).toBe(true);
    expect(ScreenUtils.isInCanvas(viewer, { x: 801, y: 0 } as any)).toBe(false);
  });

  it("getEarthPosition / pickEntity", () => {
    const viewer = createViewer();
    viewer.camera.getPickRay.mockReturnValue({});
    viewer.scene.globe.pick.mockReturnValue({ picked: true });
    viewer.scene.pick.mockReturnValue({ id: "entity-1" });

    expect(ScreenUtils.getEarthPosition(viewer, {} as any)).toEqual({ picked: true });
    viewer.camera.getPickRay.mockReturnValue(undefined);
    expect(ScreenUtils.getEarthPosition(viewer, {} as any)).toBeUndefined();

    expect(ScreenUtils.pickEntity(viewer, {} as any)).toBe("entity-1");
  });
});

describe("jumpToPositions", () => {
  it("参数无效时返回失败", () => {
    expect(jumpToPositions([], {} as any).success).toBe(false);
    expect(jumpToPositions(null as any, {} as any).success).toBe(false);
  });

  it("根据包围盒计算中心点与相机高度", () => {
    const result = jumpToPositions(
      [
        [100, 20],
        [110, 30],
      ],
      {} as any,
      { rangeFactor: 1.5, minHeight: 1000 }
    );
    const expectedHeight = Math.max(0.2 * 6378137 * 1.5, 1000);
    expect(result.success).toBe(true);
    expect(result.longitude).toBe(105);
    expect(result.latitude).toBe(25);
    expect(result.height).toBeCloseTo(expectedHeight);
    expect(result.destination).toEqual({
      lon: 105,
      lat: 25,
      height: expectedHeight,
    });
  });
});

describe("ModelUtils", () => {
  it("calculateLocationMatrix 采样地形并生成矩阵", async () => {
    mocks.sampleTerrain.mockResolvedValue([{ height: 100 }]);
    const matrix = await ModelUtils.calculateLocationMatrix({
      longitude: 116,
      latitude: 39,
      terrainProvider: {} as any,
    });
    expect(matrix).toEqual({ matrix: true });
    expect(mocks.cartoFromDegrees).toHaveBeenCalledWith(116, 39);
    expect(mocks.sampleTerrain).toHaveBeenCalled();
    expect(mocks.fromDegrees).toHaveBeenCalledWith(116, 39, 102);
    expect(mocks.headingPitchRollToFixedFrame).toHaveBeenCalledWith(
      { lon: 116, lat: 39, height: 102 },
      expect.anything()
    );
  });

  it("采样失败时抛出带原因的错误", async () => {
    mocks.sampleTerrain.mockRejectedValue(new Error("terrain failed"));
    await expect(
      ModelUtils.calculateLocationMatrix({
        longitude: 116,
        latitude: 39,
        terrainProvider: {} as any,
      })
    ).rejects.toThrow("计算位置矩阵失败: terrain failed");
  });
});

describe("useCesiumCache", () => {
  async function loadModule() {
    vi.resetModules();
    const mod = await import("../src/cache/index");
    return mod.useCesiumCache;
  }

  function createResource() {
    return {
      _Implementations: {
        loadWithXhr: vi.fn(),
      },
    };
  }

  it("clear / getCacheSize 委托给本地存储", async () => {
    const useCesiumCache = await loadModule();
    mocks.store.clearCache.mockResolvedValue(undefined);
    mocks.store.getCacheSize.mockResolvedValue("1.00 KB");

    const cache = useCesiumCache({ debug: false }, createResource() as any);
    cache.clear();
    expect(mocks.store.clearCache).toHaveBeenCalled();
    expect(await cache.getCacheSize()).toBe("1.00 KB");
  });

  it("缓存命中时直接 resolve 缓存数据", async () => {
    const useCesiumCache = await loadModule();
    const resource = createResource();
    const originalLoad = resource._Implementations.loadWithXhr;
    const cached = new Blob(["cached"]);
    mocks.store.getCacheByKey.mockResolvedValue(cached);

    useCesiumCache({ debug: false }, resource as any);
    const deferred = {
      promise: Promise.resolve(),
      resolve: vi.fn(),
      reject: vi.fn(),
    };
    resource._Implementations.loadWithXhr("tile.png", "blob", "GET", undefined, undefined, deferred, undefined);
    await Promise.resolve();
    await Promise.resolve();

    expect(deferred.resolve).toHaveBeenCalledWith(cached);
    expect(originalLoad).not.toHaveBeenCalled();
  });

  it("缓存未命中时请求网络并在 resolve 时写入缓存", async () => {
    const useCesiumCache = await loadModule();
    const resource = createResource();
    const originalLoad = vi.fn();
    resource._Implementations.loadWithXhr = originalLoad;
    mocks.store.getCacheByKey.mockResolvedValue(null);
    mocks.store.setCacheToLocal.mockResolvedValue(undefined);

    useCesiumCache({ debug: false }, resource as any);
    const deferred = {
      promise: Promise.resolve(),
      resolve: vi.fn(),
      reject: vi.fn(),
    };
    const originalResolve = deferred.resolve;
    resource._Implementations.loadWithXhr("tile.png", "blob", "GET", undefined, undefined, deferred as any, undefined);
    await Promise.resolve();
    await Promise.resolve();

    expect(originalLoad).toHaveBeenCalledTimes(1);
    const passedDeferred = originalLoad.mock.calls[0][5];
    const data = new Blob(["network"]);
    passedDeferred.resolve(data);
    expect(originalResolve).toHaveBeenCalledWith(data);
    expect(mocks.store.setCacheToLocal).toHaveBeenCalledWith("tile.png", data);
  });

  it("非缓存类型与空 key 直接透传给原始请求方法", async () => {
    const useCesiumCache = await loadModule();
    const resource = createResource();
    const originalLoad = vi.fn();
    resource._Implementations.loadWithXhr = originalLoad;

    useCesiumCache({ debug: false }, resource as any);
    resource._Implementations.loadWithXhr("data.json", "json", "GET", undefined, undefined, {} as any, undefined);
    expect(originalLoad).toHaveBeenCalledTimes(1);
    expect(mocks.store.getCacheByKey).not.toHaveBeenCalled();
  });
});
