import Dexie, { type EntityTable } from "dexie";

/**
 * 可缓存的值的类型
 * @public
 */
export type CacheValue = Blob | ArrayBuffer | ImageBitmap;

/**
 * 本地缓存记录
 * @public
 */
export interface Cache {
  /** 缓存值 */
  value: CacheValue | null;
  /** 缓存键 */
  key: string;
  /** 自增主键 */
  id?: number;
}

/**
 * 本地存储配置
 * @public
 */
export interface Config {
  /** IndexedDB 数据库名称 */
  dbName: string;
}

interface UseLocalStoreReturn {
  getCacheByKey: (key: string) => Promise<CacheValue | null>;
  setCacheToLocal: (key: string, value: CacheValue) => Promise<void>;
  clearCache: () => Promise<void>;
  getCacheSize: () => Promise<string>;
  getCacheCount: () => Promise<number>;
}

/**
 * 格式化使用的内存大小
 * @param size - 内存大小（字节）
 * @returns 格式化后的内存大小字符串
 */
export const formatMemorySize = (size: number): string => {
  if (size < 1024) {
    return `${size} B`;
  }
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(2)} KB`;
  }
  if (size < 1024 * 1024 * 1024) {
    return `${(size / 1024 / 1024).toFixed(2)} MB`;
  }
  return `${(size / 1024 / 1024 / 1024).toFixed(2)} GB`;
};

/**
 * 本地存储工具类，基于 IndexedDB 实现
 * @public
 * @author 朝阳
 * @version 1.0.0
 */
export function useLocalStore(
  config: Config = { dbName: "LocalStore" }
): UseLocalStoreReturn {
  const { dbName = "LocalStore" } = config;
  const db = new Dexie(dbName) as Dexie & {
    cache: EntityTable<Cache, "id">;
  };
  db.version(1).stores({
    cache: "++id, &key", // id 自动生成主键，key 唯一索引
  });

  /**
   * 通过 key 获取缓存数据
   * @param key - 缓存键
   * @returns 缓存的数据，不存在时返回 null
   */
  const getCacheByKey = async (key: string): Promise<CacheValue | null> => {
    const record = await db.cache.where({ key }).first();
    return record?.value ?? null;
  };

  /**
   * 将数据存储到本地数据库（key 已存在时覆盖）
   * @param key - 缓存键
   * @param value - 要缓存的数据
   */
  const setCacheToLocal = async (
    key: string,
    value: CacheValue
  ): Promise<void> => {
    await db.transaction("rw", db.cache, async () => {
      const existing = await db.cache.where({ key }).first();
      if (existing?.id !== undefined) {
        await db.cache.put({ ...existing, value });
      } else {
        await db.cache.add({ key, value });
      }
    });
  };

  /**
   * 清除所有缓存数据
   */
  const clearCache = async (): Promise<void> => {
    await db.cache.clear();
  };

  /**
   * 获取已使用的缓存大小
   * @returns 格式化后的缓存大小
   */
  const getCacheSize = async (): Promise<string> => {
    const cache = await db.cache.toArray();
    const size = cache.reduce((total: number, item: Cache) => {
      if (typeof Blob !== "undefined" && item.value instanceof Blob) {
        return total + item.value.size;
      }
      if (item.value instanceof ArrayBuffer) {
        return total + item.value.byteLength;
      }
      if (
        typeof ImageBitmap !== "undefined" &&
        item.value instanceof ImageBitmap
      ) {
        return total + item.value.width * item.value.height * 4;
      }
      return total;
    }, 0);
    return formatMemorySize(size);
  };

  /**
   * 获取缓存条目数量
   */
  const getCacheCount = async (): Promise<number> => {
    return db.cache.count();
  };

  // 暴露接口
  return {
    getCacheByKey,
    setCacheToLocal,
    clearCache,
    getCacheSize,
    getCacheCount,
  };
}
