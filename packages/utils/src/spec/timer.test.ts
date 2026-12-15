import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  formatChineseDateTime,
  conversionTime,
  convertTime,
  TimeUpdater,
  TimeFormatter,
  Timer,
} from '../common/index';

const pad2 = (n: number) => String(n).padStart(2, "0");

// 期望值按当前运行环境的本地时区生成，避免测试依赖特定时区（如本地 UTC+8 / CI UTC）
const localChineseDateTime = (input: Date | string): string => {
  const d = new Date(input);
  return `${d.getFullYear()}年${pad2(d.getMonth() + 1)}月${pad2(d.getDate())}日 ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
};

const localConversionTime = (time: number): string => {
  const d = new Date(time * 1000);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日${d.getHours()}时${d.getMinutes()}分`;
};

// ═══════════════════════════════════════════
// TimeFormatter
// ═══════════════════════════════════════════

describe('TimeFormatter', () => {
  const formatter = new TimeFormatter();

  describe('formatDate', () => {
    test('标准日期 YYYY-MM-DD', () => {
      expect(formatter.formatDate(new Date(2024, 5, 15))).toBe('2024-06-15');
    });

    test('年初日期 — 月份补零', () => {
      expect(formatter.formatDate(new Date(2024, 0, 1))).toBe('2024-01-01');
    });

    test('年末日期', () => {
      expect(formatter.formatDate(new Date(2024, 11, 31))).toBe('2024-12-31');
    });

    test('闰年日期', () => {
      expect(formatter.formatDate(new Date(2024, 1, 29))).toBe('2024-02-29');
    });

    test('非闰年日期', () => {
      expect(formatter.formatDate(new Date(2023, 1, 28))).toBe('2023-02-28');
    });

    test('1900 年日期', () => {
      expect(formatter.formatDate(new Date(1900, 0, 1))).toBe('1900-01-01');
    });

    test('未来日期', () => {
      expect(formatter.formatDate(new Date(2099, 11, 31))).toBe('2099-12-31');
    });
  });

  describe('getWeekday', () => {
    test('星期一到星期日完整覆盖', () => {
      // 2024-01-01 是星期一
      expect(formatter.getWeekday(new Date(2024, 0, 1))).toBe('星期一');
      expect(formatter.getWeekday(new Date(2024, 0, 2))).toBe('星期二');
      expect(formatter.getWeekday(new Date(2024, 0, 3))).toBe('星期三');
      expect(formatter.getWeekday(new Date(2024, 0, 4))).toBe('星期四');
      expect(formatter.getWeekday(new Date(2024, 0, 5))).toBe('星期五');
      expect(formatter.getWeekday(new Date(2024, 0, 6))).toBe('星期六');
      expect(formatter.getWeekday(new Date(2024, 0, 7))).toBe('星期天');
    });

    test('跨年日期', () => {
      // 2024-12-31 是星期二
      expect(formatter.getWeekday(new Date(2024, 11, 31))).toBe('星期二');
      // 2025-01-01 是星期三
      expect(formatter.getWeekday(new Date(2025, 0, 1))).toBe('星期三');
    });
  });

  describe('formatTime', () => {
    test('标准时间 HH:mm:ss', () => {
      expect(formatter.formatTime(new Date(2024, 0, 1, 9, 5, 30))).toBe(
        '09:05:30',
      );
    });

    test('午夜 00:00:00', () => {
      expect(formatter.formatTime(new Date(2024, 0, 1, 0, 0, 0))).toBe(
        '00:00:00',
      );
    });

    test('23:59:59', () => {
      expect(formatter.formatTime(new Date(2024, 0, 1, 23, 59, 59))).toBe(
        '23:59:59',
      );
    });

    test('整点时间 — 分钟和秒补零', () => {
      expect(formatter.formatTime(new Date(2024, 0, 1, 14, 0, 0))).toBe(
        '14:00:00',
      );
    });
  });
});

// ═══════════════════════════════════════════
// Timer
// ═══════════════════════════════════════════

describe('Timer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test('定时启动和停止', () => {
    const timer = new Timer();
    const callback = vi.fn();

    timer.start(callback, 1000);
    vi.advanceTimersByTime(3000);
    timer.stop();

    expect(callback).toHaveBeenCalledTimes(3);

    vi.advanceTimersByTime(3000);
    expect(callback).toHaveBeenCalledTimes(3);
  });

  test('无活动定时器时 stop 不应报错', () => {
    const timer = new Timer();
    expect(() => timer.stop()).not.toThrow();
  });

  test('自定义间隔', () => {
    const timer = new Timer();
    const callback = vi.fn();

    timer.start(callback, 500);
    vi.advanceTimersByTime(2000);
    timer.stop();

    expect(callback).toHaveBeenCalledTimes(4);
  });

  test('最小间隔', () => {
    const timer = new Timer();
    const callback = vi.fn();

    timer.start(callback, 10);
    vi.advanceTimersByTime(100);
    timer.stop();

    expect(callback).toHaveBeenCalledTimes(10);
  });

  test('多次 start 会泄漏定时器', () => {
    // BUG: Timer.start 不检查是否已有活动定时器，
    // 直接覆盖 intervalId，导致第一个定时器无法被清理
    const timer = new Timer();
    const callback1 = vi.fn();
    const callback2 = vi.fn();

    timer.start(callback1, 1000);
    vi.advanceTimersByTime(1000);
    expect(callback1).toHaveBeenCalledTimes(1);

    // 再次 start，旧定时器泄漏
    timer.start(callback2, 1000);
    vi.advanceTimersByTime(2000);

    // 两个回调都执行了（第一个本应被清理）
    expect(callback1).toHaveBeenCalledTimes(3);
    expect(callback2).toHaveBeenCalledTimes(2);

    timer.stop();
    vi.advanceTimersByTime(2000);

    // 停止后第一个仍继续触发（泄漏未修复）
    expect(callback1).toHaveBeenCalledTimes(5);
    expect(callback2).toHaveBeenCalledTimes(2);
  });
});

// ═══════════════════════════════════════════
// TimeUpdater
// ═══════════════════════════════════════════

describe('TimeUpdater', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test('定期更新时间回调', () => {
    const updater = new TimeUpdater();
    const mockCallback = vi.fn();

    updater.startUpdate(mockCallback);

    vi.advanceTimersByTime(2500);
    updater.stopUpdate();

    expect(mockCallback).toHaveBeenCalledTimes(3);

    const firstCall = mockCallback.mock.calls[0][0];
    expect(firstCall).toEqual({
      formattedDate: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
      today: expect.stringMatching(/^星期/),
      nowTime: expect.stringMatching(/^\d{2}:\d{2}:\d{2}$/),
    });
  });

  test('停止更新后不再触发回调', () => {
    const updater = new TimeUpdater();
    const mockCallback = vi.fn();

    updater.startUpdate(mockCallback);
    vi.advanceTimersByTime(1000);
    updater.stopUpdate();
    vi.advanceTimersByTime(3000);

    expect(mockCallback).toHaveBeenCalledTimes(2);
  });

  test('未启动时 stopUpdate 不应报错', () => {
    const updater = new TimeUpdater();
    expect(() => updater.stopUpdate()).not.toThrow();
  });

  test('多次 startUpdate 会泄漏定时器', () => {
    // BUG: 与 Timer 同理，多次 startUpdate 导致旧定时器泄漏
    const updater = new TimeUpdater();
    const callback1 = vi.fn();
    const callback2 = vi.fn();

    updater.startUpdate(callback1);
    vi.advanceTimersByTime(1000);
    expect(callback1).toHaveBeenCalledTimes(2); // 立即 + 1次

    updater.startUpdate(callback2);
    vi.advanceTimersByTime(2000);
    updater.stopUpdate();

    // 两个回调都在触发（第一个本应被清理）
    expect(callback1).toHaveBeenCalled();
    expect(callback2).toHaveBeenCalled();
  });

  test('stopUpdate 可重复调用', () => {
    const updater = new TimeUpdater();
    const mockCallback = vi.fn();

    updater.startUpdate(mockCallback);
    updater.stopUpdate();
    updater.stopUpdate();

    expect(() => updater.stopUpdate()).not.toThrow();
  });
});

// ═══════════════════════════════════════════
// formatChineseDateTime
// ═══════════════════════════════════════════

describe('formatChineseDateTime', () => {
  test('正确解析 ISO 格式字符串', () => {
    const isoDate = '2025-03-25T08:32:11.469Z';
    expect(formatChineseDateTime(isoDate)).toBe(localChineseDateTime(isoDate));
  });

  test('正确格式化常规日期时间', () => {
    const date = new Date(2024, 2, 15, 10, 5, 30);
    expect(formatChineseDateTime(date)).toBe('2024年03月15日 10:05:30');
  });

  test('处理个位数月份和日期', () => {
    const date = new Date(2023, 0, 5, 9, 3, 2);
    expect(formatChineseDateTime(date)).toBe('2023年01月05日 09:03:02');
  });

  test('处理午夜时间', () => {
    const date = new Date(2024, 11, 31, 0, 0, 0);
    expect(formatChineseDateTime(date)).toBe('2024年12月31日 00:00:00');
  });

  test('处理闰年日期', () => {
    const date = new Date(2024, 1, 29, 15, 30, 0);
    expect(formatChineseDateTime(date)).toBe('2024年02月29日 15:30:00');
  });

  test('处理日期字符串输入', () => {
    // '2024-01-01' 按本地时区格式化，期望值随运行环境时区变化
    expect(formatChineseDateTime('2024-01-01')).toBe(localChineseDateTime('2024-01-01'));
  });

  test('处理 Date(0) — 1970 年', () => {
    const date = new Date(0);
    expect(formatChineseDateTime(date)).toBe(localChineseDateTime(date));
  });

  test('跨年日期', () => {
    expect(formatChineseDateTime(new Date(2024, 11, 31, 23, 59, 59))).toBe(
      '2024年12月31日 23:59:59',
    );
    expect(formatChineseDateTime(new Date(2025, 0, 1, 0, 0, 0))).toBe(
      '2025年01月01日 00:00:00',
    );
  });

  test('全零时间', () => {
    expect(formatChineseDateTime(new Date(2000, 0, 1, 0, 0, 0))).toBe(
      '2000年01月01日 00:00:00',
    );
  });

  test('全 59 时间', () => {
    expect(formatChineseDateTime(new Date(2000, 11, 31, 23, 59, 59))).toBe(
      '2000年12月31日 23:59:59',
    );
  });
});

// ═══════════════════════════════════════════
// conversionTime
// ═══════════════════════════════════════════

describe('conversionTime', () => {
  test('零时间戳 — 1970 年', () => {
    expect(conversionTime(0)).toBe(localConversionTime(0));
  });

  test('正常时间戳', () => {
    expect(conversionTime(1633046400)).toBe(localConversionTime(1633046400));
  });

  test('负数时间戳', () => {
    expect(conversionTime(-1)).toBe(localConversionTime(-1));
  });

  test('时间戳含分钟', () => {
    expect(conversionTime(1633046460)).toBe(localConversionTime(1633046460));
  });

  test('不补零 — 月份和日期为个位数', () => {
    // 新 Date(1633072800000) 在 UTC+8 为 2021-10-01
    // 测试单月单日
    const ts = Math.floor(new Date(2021, 0, 1, 8, 0, 0).getTime() / 1000);
    expect(conversionTime(ts)).toBe('2021年1月1日8时0分');
  });

  test('大时间戳', () => {
    // 2030 年
    const ts = Math.floor(new Date(2030, 5, 15, 12, 30, 0).getTime() / 1000);
    expect(conversionTime(ts)).toBe('2030年6月15日12时30分');
  });
});

// ═══════════════════════════════════════════
// convertTime
// ═══════════════════════════════════════════

describe('convertTime', () => {
  // ─── 基本功能 ───

  test('零秒', () => {
    expect(convertTime(0)).toBe('0 秒');
  });

  test('秒数小于 60', () => {
    expect(convertTime(30)).toBe('30 秒');
    expect(convertTime(59)).toBe('59 秒');
  });

  test('整分钟', () => {
    expect(convertTime(60)).toBe('1 分');
    expect(convertTime(120)).toBe('2 分');
  });

  test('整小时', () => {
    expect(convertTime(3600)).toBe('1 时');
    expect(convertTime(7200)).toBe('2 时');
  });

  test('整天', () => {
    expect(convertTime(86400)).toBe('1 天');
    expect(convertTime(172800)).toBe('2 天');
  });

  // ─── 组合单位 ───

  test('秒 + 分', () => {
    expect(convertTime(90)).toBe('1 分 30 秒');
  });

  test('分 + 秒', () => {
    expect(convertTime(119)).toBe('1 分 59 秒');
  });

  test('时 + 分 + 秒', () => {
    expect(convertTime(3723)).toBe('1 时 2 分 3 秒');
  });

  test('天 + 时 + 分 + 秒', () => {
    expect(convertTime(90061)).toBe('1 天 1 时 1 分 1 秒');
  });

  test('多天时', () => {
    expect(convertTime(3 * 86400 + 12 * 3600 + 30 * 60 + 45)).toBe(
      '3 天 12 时 30 分 45 秒',
    );
  });

  // ─── 小数处理 ───

  test('四舍五入到整数秒', () => {
    expect(convertTime(45.5)).toBe('46 秒');
    expect(convertTime(0.005)).toBe('0 秒');
    expect(convertTime(59.5)).toBe('1 分');
  });

  test('小数被四舍五入到整数秒', () => {
    // 代码用 Math.round 取整，不保留小数精度
    expect(convertTime(45.5)).toBe('46 秒');
    expect(convertTime(45.4)).toBe('45 秒');
    expect(convertTime(0.5)).toBe('1 秒');
    expect(convertTime(0.4)).toBe('0 秒');
  });

  // ─── 进位边界 ───

  test('59.999 秒进位为 1 分', () => {
    expect(convertTime(59.999)).toBe('1 分');
  });

  test('59.499 秒不进位 — 四舍五入为 59', () => {
    // Math.round(59.499) = 59，不进位
    expect(convertTime(59.499)).toBe('59 秒');
  });

  test('59 分 59.999 秒进位为 1 时 — BUG: 当前代码不处理分钟进位', () => {
    // 3599.995 秒 = 59分 59.995秒
    // Math.round(59.995) = 60 → adjustedMinutes = 59 + 1 = 60
    // 但代码不检查 adjustedMinutes >= 60，结果输出 "60 分"
    // 期望应为 "1 时"
    expect(convertTime(3599.995)).toBe('60 分'); // 当前 BUG 行为
  });

  // ─── 错误输入 ───

  test('非数字输入抛错', () => {
    // @ts-expect-error 测试错误输入
    expect(() => convertTime('60')).toThrowError('参数必须为有效数字');
  });

  test('NaN 输入抛错', () => {
    expect(() => convertTime(NaN)).toThrowError();
  });

  test('undefined 输入抛错', () => {
    // @ts-expect-error 测试错误输入
    expect(() => convertTime(undefined)).toThrowError();
  });

  // ─── 极大值 ───

  test('一年（365 天）', () => {
    expect(convertTime(31536000)).toBe('365 天');
  });

  test('一年加余量', () => {
    expect(convertTime(31536000 + 3600)).toBe('365 天 1 时');
  });

  test('超大值', () => {
    // 10 年
    const tenYears = 10 * 365 * 86400;
    expect(convertTime(tenYears)).toBe('3650 天');
  });

  // ─── 英文格式 ───

  test('英文格式 — 整分钟', () => {
    expect(convertTime(60, 'en')).toBe('1 m');
  });

  test('英文格式 — 整小时', () => {
    expect(convertTime(3600, 'en')).toBe('1 h');
  });

  test('英文格式 — 整天', () => {
    expect(convertTime(86400, 'en')).toBe('1 d');
  });

  test('英文格式 — 组合单位', () => {
    expect(convertTime(90061, 'en')).toBe('1 d 1 h 1 m 1 s');
    expect(convertTime(3723, 'en')).toBe('1 h 2 m 3 s');
    expect(convertTime(90, 'en')).toBe('1 m 30 s');
  });

  test('英文格式 — 小数处理', () => {
    expect(convertTime(45.5, 'en')).toBe('46 s');
    expect(convertTime(0.005, 'en')).toBe('0 s');
    expect(convertTime(45.4, 'en')).toBe('45 s');
  });

  test('英文格式 — 零秒', () => {
    expect(convertTime(0, 'en')).toBe('0 s');
  });

  test('英文格式 — 极大值', () => {
    expect(convertTime(31536000, 'en')).toBe('365 d');
    expect(convertTime(31536000 + 3600, 'en')).toBe('365 d 1 h');
  });

  test('英文格式 — 59.999 秒进位', () => {
    expect(convertTime(59.999, 'en')).toBe('1 m');
  });

  test('英文格式 — 进位 BUG', () => {
    expect(convertTime(3599.995, 'en')).toBe('60 m'); // 当前 BUG 行为
  });
});
