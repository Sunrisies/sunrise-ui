import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

interface Record {
  key: string;
  value: Blob | ArrayBuffer | ImageBitmap | null;
  id?: number;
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
