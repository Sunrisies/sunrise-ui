import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getAllStorageKeys, getStorageSize, StorageManager } from "../browser/storage";

function createStorage() {
  const data = new Map<string, string>();
  return {
    data,
    mock: {
      getItem: vi.fn((key: string) => (data.has(key) ? data.get(key)! : null)),
      setItem: vi.fn((key: string, value: string) => {
        data.set(key, value);
      }),
      removeItem: vi.fn((key: string) => {
        data.delete(key);
      }),
      clear: vi.fn(() => {
        data.clear();
      }),
      key: vi.fn((index: number) => [...data.keys()][index] ?? null),
      get length() {
        return data.size;
      },
    },
  };
}

describe("storage 补充测试", () => {
  let localData: Map<string, string>;
  let localMock: ReturnType<typeof createStorage>["mock"];

  beforeEach(() => {
    const created = createStorage();
    localData = created.data;
    localMock = created.mock;
    Object.defineProperty(window, "localStorage", {
      value: localMock,
      configurable: true,
    });
    Object.defineProperty(window, "sessionStorage", {
      value: createStorage().mock,
      configurable: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("getAllStorageKeys 跳过空 key", () => {
    localData.set("", "empty-key");
    expect(getAllStorageKeys()).toEqual([]);
    localData.set("real", "value");
    expect(getAllStorageKeys()).toEqual(["real"]);
  });

  it("getStorageSize 跳过空 key 和空值", () => {
    localData.set("", "ignored");
    expect(getStorageSize()).toBe(0);

    localData.clear();
    localData.set("key", "");
    expect(getStorageSize()).toBe(3);

    localData.set("other", "value");
    expect(getStorageSize()).toBe(3 + 5 + 5);
    expect(localMock.getItem).toHaveBeenCalledWith("key");
  });

  it("StorageManager.clear 只清空带前缀的键", () => {
    localData.set("app:a", "1");
    localData.set("app:b", "2");
    localData.set("other:c", "3");

    new StorageManager("app").clear();
    expect([...localData.keys()]).toEqual(["other:c"]);

    localData.set("app:d", "4");
    new StorageManager().clear();
    expect([...localData.keys()]).toEqual(["other:c", "app:d"]);
  });

  it("StorageManager.keys 返回去除前缀的键并支持空前缀", () => {
    localData.set("app:a", "1");
    localData.set("app:b", "2");
    localData.set("other:c", "3");

    expect(new StorageManager("app").keys()).toEqual(["a", "b"]);
    expect(new StorageManager().keys()).toEqual([]);
    expect(new StorageManager("missing").keys()).toEqual([]);
  });
});
