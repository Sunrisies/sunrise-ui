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
  /** 过期时间戳（毫秒），不设置表示永不过期 */
  expiresAt?: number;
  /** 最近访问时间戳（毫秒），用于 LRU 淘汰 */
  lastAccessed?: number;
}

/**
 * 本地存储配置
 * @public
 */
export interface Config {
  /** IndexedDB 数据库名称 */
  dbName: string;
  /**
   * 最大缓存条目数
   * @description 超出后会按最近最少使用（LRU）策略淘汰旧记录；不设置或小于等于 0 表示不限制
   */
  maxEntries?: number;
}

/**
 * 批量写入缓存条目
 * @public
 */
export interface CacheEntry {
  /** 缓存键 */
  key: string;
  /** 缓存值 */
  value: CacheValue;
  /** 过期时间（毫秒），不传时使用批量操作的默认 TTL */
  ttl?: number;
}

interface UseLocalStoreReturn {
  getCacheByKey: (key: string) => Promise<CacheValue | null>;
  setCacheToLocal: (key: string, value: CacheValue, ttl?: number) => Promise<void>;
  deleteCacheByKey: (key: string) => Promise<void>;
  cleanupExpired: () => Promise<number>;
  setMany: (entries: CacheEntry[], ttl?: number) => Promise<void>;
  getMany: (keys: string[]) => Promise<Record<string, CacheValue | null>>;
  deleteMany: (keys: string[]) => Promise<void>;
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
 * @description 支持 TTL 过期、LRU 容量淘汰以及批量读写操作
 * @public
 * @author 朝阳
 * @version 1.0.0
 */
export function useLocalStore(
  config: Config = { dbName: "LocalStore" }
): UseLocalStoreReturn {
  const { dbName = "LocalStore", maxEntries } = config;
  const db = new Dexie(dbName) as Dexie & {
    cache: EntityTable<Cache, "id">;
  };
  db.version(1).stores({
    cache: "++id, &key", // id 自动生成主键，key 唯一索引
  });

  const isExpired = (record: Cache): boolean =>
    record.expiresAt !== undefined && record.expiresAt <= Date.now();

  const cleanupExpired = async (): Promise<number> => {
    const records = await db.cache.toArray();
    const now = Date.now();
    const expired = records.filter(
      (record) => record.expiresAt !== undefined && record.expiresAt <= now
    );
    for (const record of expired) {
      await db.cache.delete(record.id as number);
    }
    return expired.length;
  };

  const enforceLimit = async (): Promise<void> => {
    if (maxEntries === undefined || maxEntries <= 0) return;
    const records = await db.cache.toArray();
    if (records.length <= maxEntries) return;
    const sorted = [...records].sort(
      (a, b) => (a.lastAccessed ?? 0) - (b.lastAccessed ?? 0)
    );
    const removeCount = records.length - maxEntries;
    for (const record of sorted.slice(0, removeCount)) {
      await db.cache.delete(record.id as number);
    }
  };

  /**
   * 通过 key 获取缓存数据
   * @param key - 缓存键
   * @returns 缓存的数据，不存在或已过期时返回 null
   */
  const getCacheByKey = async (key: string): Promise<CacheValue | null> => {
    const record = await db.cache.where({ key }).first();
    if (!record) return null;
    if (isExpired(record)) {
      await db.cache.delete(record.id as number);
      return null;
    }
    record.lastAccessed = Date.now();
    await db.cache.put(record);
    return record.value ?? null;
  };

  /**
   * 将数据存储到本地数据库（key 已存在时覆盖）
   * @param key - 缓存键
   * @param value - 要缓存的数据
   * @param ttl - 过期时间（毫秒），不传或小于等于 0 表示不过期
   */
  const setCacheToLocal = async (
    key: string,
    value: CacheValue,
    ttl?: number
  ): Promise<void> => {
    const now = Date.now();
    const expiresAt = ttl !== undefined && ttl > 0 ? now + ttl : undefined;
    await db.transaction("rw", db.cache, async () => {
      const existing = await db.cache.where({ key }).first();
      if (existing?.id !== undefined) {
        await db.cache.put({ ...existing, value, expiresAt, lastAccessed: now });
      } else {
        await db.cache.add({ key, value, expiresAt, lastAccessed: now });
      }
    });
    await enforceLimit();
  };

  /**
   * 根据 key 删除缓存
   * @param key - 缓存键
   */
  const deleteCacheByKey = async (key: string): Promise<void> => {
    const record = await db.cache.where({ key }).first();
    if (record) {
      await db.cache.delete(record.id as number);
    }
  };

  /**
   * 清理已过期的缓存
   * @returns 被清理的缓存条目数量
   */
  const cleanupExpiredEntries = cleanupExpired;

  /**
   * 批量写入缓存
   * @param entries - 缓存条目列表
   * @param ttl - 默认过期时间（毫秒），条目自身设置了 ttl 时优先使用条目 ttl
   */
  const setMany = async (entries: CacheEntry[], ttl?: number): Promise<void> => {
    for (const entry of entries) {
      await setCacheToLocal(entry.key, entry.value, entry.ttl ?? ttl);
    }
  };

  /**
   * 批量读取缓存
   * @param keys - 缓存键列表
   * @returns 以 key 为键、缓存值为值的对象
   */
  const getMany = async (
    keys: string[]
  ): Promise<Record<string, CacheValue | null>> => {
    const result: Record<string, CacheValue | null> = {};
    for (const key of keys) {
      result[key] = await getCacheByKey(key);
    }
    return result;
  };

  /**
   * 批量删除缓存
   * @param keys - 缓存键列表
   */
  const deleteMany = async (keys: string[]): Promise<void> => {
    for (const key of keys) {
      await deleteCacheByKey(key);
    }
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
    await cleanupExpired();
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
    await cleanupExpired();
    return db.cache.count();
  };

  // 暴露接口
  return {
    getCacheByKey,
    setCacheToLocal,
    deleteCacheByKey,
    cleanupExpired: cleanupExpiredEntries,
    setMany,
    getMany,
    deleteMany,
    clearCache,
    getCacheSize,
    getCacheCount,
  };
}
