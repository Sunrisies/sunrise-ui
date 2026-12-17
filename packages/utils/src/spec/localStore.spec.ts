import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

interface Record {
  key: string;
  value: Blob | ArrayBuffer | ImageBitmap | null;
  id?: number;
  expiresAt?: number;
  lastAccessed?: number;
}

const store = new Map<string, Record>();
let nextId = 1;

class FakeTable {
  where(query: { key: string }) {
    return {
      first: async () => {
        const record = store.get(query.key);
        return record ? { ...record } : undefined;
      },
    };
  }
  async put(record: Record) {
    const existing = store.get(record.key);
    const id = record.id ?? existing?.id ?? nextId++;
    store.set(record.key, { ...record, id });
    return id;
  }
  async add(record: Record) {
    if (store.has(record.key)) {
      throw new Error("ConstraintError: key already exists");
    }
    const id = nextId++;
    store.set(record.key, { ...record, id });
    return id;
  }
  async delete(id: number) {
    for (const [key, record] of store.entries()) {
      if (record.id === id) {
        store.delete(key);
        return;
      }
    }
  }
  async clear() {
    store.clear();
  }
  async toArray() {
    return [...store.values()];
  }
  async count() {
    return store.size;
  }
}

vi.mock("dexie", () => {
  return {
    default: class FakeDexie {
      cache = new FakeTable();
      version() {
        return { stores: () => this };
      }
      async transaction(
        _mode: string,
        _table: unknown,
        callback: () => Promise<unknown>
      ) {
        return callback();
      }
    },
  };
});

import { useLocalStore, formatMemorySize } from "../common/localStore";

describe("useLocalStore", () => {
  beforeEach(() => {
    store.clear();
    nextId = 1;
  });

  it("可以写入并读取多条不同 key 的缓存", async () => {
    const localStore = useLocalStore({ dbName: "test" });
    await localStore.setCacheToLocal("a", new Blob(["hello"]));
    await localStore.setCacheToLocal("b", new Blob(["world"]));

    expect(await localStore.getCacheCount()).toBe(2);
    const a = await localStore.getCacheByKey("a");
    expect(a).toBeInstanceOf(Blob);
    expect((a as Blob).size).toBe(5);
    expect(await localStore.getCacheByKey("b")).toBeInstanceOf(Blob);
  });

  it("相同 key 重复写入时覆盖而不是报错", async () => {
    const localStore = useLocalStore({ dbName: "test" });
    await localStore.setCacheToLocal("same", new Blob(["first"]));
    await localStore.setCacheToLocal("same", new Blob(["second-value"]));

    expect(await localStore.getCacheCount()).toBe(1);
    const value = await localStore.getCacheByKey("same");
    expect((value as Blob).size).toBe(12);
  });

  it("不存在的 key 返回 null", async () => {
    const localStore = useLocalStore({ dbName: "test" });
    expect(await localStore.getCacheByKey("missing")).toBeNull();
  });

  it("统计缓存大小并支持清空", async () => {
    const localStore = useLocalStore({ dbName: "test" });
    await localStore.setCacheToLocal("a", new Blob(["12345"]));
    expect(await localStore.getCacheSize()).toBe("5 B");

    await localStore.clearCache();
    expect(await localStore.getCacheCount()).toBe(0);
    expect(await localStore.getCacheSize()).toBe("0 B");
  });
});


describe("localStore 补充测试", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    store.clear();
    nextId = 1;
  });

  it("formatMemorySize 覆盖 B/KB/MB/GB", () => {
    expect(formatMemorySize(512)).toBe("512 B");
    expect(formatMemorySize(2048)).toBe("2.00 KB");
    expect(formatMemorySize(1024 * 1024 * 2)).toBe("2.00 MB");
    expect(formatMemorySize(1024 * 1024 * 1024)).toBe("1.00 GB");
  });

  it("getCacheSize 统计 ArrayBuffer、ImageBitmap 与未知值", async () => {
    const localStore = useLocalStore({ dbName: "test" });
    await localStore.setCacheToLocal("buffer", new ArrayBuffer(8));
    await localStore.setCacheToLocal("nil", null as any);

    class FakeImageBitmap {
      width = 10;
      height = 20;
    }
    vi.stubGlobal("ImageBitmap", FakeImageBitmap);
    await localStore.setCacheToLocal("bitmap", new FakeImageBitmap() as any);

    expect(await localStore.getCacheSize()).toBe("808 B");

    vi.stubGlobal("ImageBitmap", undefined);
    expect(await localStore.getCacheSize()).toBe("8 B");
  });

  it("getCacheSize 在 Blob 不可用时仍统计 ArrayBuffer", async () => {
    const localStore = useLocalStore({ dbName: "test" });
    await localStore.setCacheToLocal("buffer", new ArrayBuffer(4));
    vi.stubGlobal("Blob", undefined);
    expect(await localStore.getCacheSize()).toBe("4 B");
  });
});

describe("localStore TTL / LRU / 批量接口", () => {
  beforeEach(() => {
    store.clear();
    nextId = 1;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    store.clear();
    nextId = 1;
  });

  it("支持默认配置与无限制配置", async () => {
    const defaultStore = useLocalStore();
    await defaultStore.setCacheToLocal("a", new Blob(["a"]));
    expect(await defaultStore.getCacheCount()).toBe(1);

    const emptyConfigStore = useLocalStore({} as any);
    await emptyConfigStore.setCacheToLocal("b", new Blob(["b"]));
    expect(await emptyConfigStore.getCacheByKey("b")).toBeInstanceOf(Blob);

    store.clear();
    nextId = 1;
    const unlimited = useLocalStore({ dbName: "test", maxEntries: 0 });
    await unlimited.setCacheToLocal("x", new Blob(["x"]));
    await unlimited.setCacheToLocal("y", new Blob(["y"]));
    expect(await unlimited.getCacheCount()).toBe(2);
  });

  it("TTL 过期后可读取为 null，并支持非过期与零 TTL", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00Z"));
    const localStore = useLocalStore({ dbName: "test" });

    await localStore.setCacheToLocal("ttl", new Blob(["ttl"]), 1000);
    await localStore.setCacheToLocal("eternal", new Blob(["eternal"]), 0);
    expect(await localStore.getCacheByKey("ttl")).toBeInstanceOf(Blob);
    expect(await localStore.getCacheByKey("eternal")).toBeInstanceOf(Blob);

    vi.advanceTimersByTime(1001);
    expect(await localStore.getCacheByKey("ttl")).toBeNull();
    expect(await localStore.getCacheByKey("eternal")).toBeInstanceOf(Blob);
    expect(await localStore.getCacheCount()).toBe(1);
  });

  it("cleanupExpired 清理过期缓存并返回数量", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00Z"));
    const localStore = useLocalStore({ dbName: "test" });

    await localStore.setCacheToLocal("expired", new Blob(["old"]), 100);
    await localStore.setCacheToLocal("valid", new Blob(["new"]), 10000);
    await localStore.setCacheToLocal("no-ttl", new Blob(["forever"]));

    vi.advanceTimersByTime(200);
    expect(await localStore.cleanupExpired()).toBe(1);
    expect(await localStore.getCacheCount()).toBe(2);
    expect(await localStore.getMany(["expired", "valid", "no-ttl", "missing"])).toEqual({
      expired: null,
      valid: expect.any(Blob),
      "no-ttl": expect.any(Blob),
      missing: null,
    });
  });

  it("LRU 超出 maxEntries 时淘汰最久未访问条目", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00Z"));
    const localStore = useLocalStore({ dbName: "test", maxEntries: 2 });

    await localStore.setCacheToLocal("a", new Blob(["a"]));
    vi.advanceTimersByTime(1000);
    await localStore.setCacheToLocal("b", new Blob(["b"]));
    vi.advanceTimersByTime(1000);
    await localStore.getCacheByKey("a"); // a 变为最近访问
    vi.advanceTimersByTime(1000);
    await localStore.setCacheToLocal("c", new Blob(["c"]));

    expect(await localStore.getCacheByKey("a")).toBeInstanceOf(Blob);
    expect(await localStore.getCacheByKey("b")).toBeNull();
    expect(await localStore.getCacheByKey("c")).toBeInstanceOf(Blob);
  });

  it("LRU 排序兼容缺少 lastAccessed 的历史记录", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00Z"));
    store.set("seeded", {
      key: "seeded",
      value: new Blob(["seeded"]),
      id: 998,
      lastAccessed: 1000,
    });
    store.set("legacy", { key: "legacy", value: new Blob(["legacy"]), id: 999 });
    store.set("legacy-2", { key: "legacy-2", value: new Blob(["legacy-2"]), id: 1000 });
    const localStore = useLocalStore({ dbName: "test", maxEntries: 2 });
    await localStore.setCacheToLocal("c", new Blob(["c"]));

    expect(await localStore.getCacheByKey("legacy")).toBeNull();
    expect(await localStore.getCacheByKey("c")).toBeInstanceOf(Blob);
    expect(await localStore.getCacheCount()).toBe(2);
  });

  it("deleteCacheByKey / deleteMany / setMany 批量操作", async () => {
    const localStore = useLocalStore({ dbName: "test" });
    await localStore.setMany([
      { key: "a", value: new Blob(["a"]) },
      { key: "b", value: new Blob(["b"]), ttl: 10000 },
    ]);
    expect(await localStore.getCacheCount()).toBe(2);

    await localStore.setMany([{ key: "c", value: new Blob(["c"]) }], 20000);
    expect(await localStore.getCacheCount()).toBe(3);

    await localStore.deleteCacheByKey("missing");
    await localStore.deleteCacheByKey("a");
    expect(await localStore.getCacheByKey("a")).toBeNull();

    await localStore.deleteMany(["b", "c", "missing"]);
    expect(await localStore.getCacheCount()).toBe(0);
  });

  it("getCacheByKey 可处理存储的 null 值", async () => {
    const localStore = useLocalStore({ dbName: "test" });
    await localStore.setCacheToLocal("null-value", null as any);
    expect(await localStore.getCacheByKey("null-value")).toBeNull();
  });
});
