import { describe, it, expect } from "vitest";
import {
  unique,
  flatten,
  groupBy,
  chunk,
  difference,
  intersection,
  union,
  sortBy,
  find,
  findIndex,
  slice,
  move,
  replace,
  insert,
  remove,
  sum,
  average,
  max,
  min,
  shuffle,
  sample,
  compact,
  zip,
  transpose,
  join,
  range,
  repeat,
  pad,
  partition,
  uniqueBy,
  differenceBy,
  intersectionBy,
  unionBy,
} from "../common/array";

describe("array 工具函数", () => {
  it("unique / flatten / compact", () => {
    expect(unique([1, 2, 2, 3, 1])).toEqual([1, 2, 3]);
    expect(flatten([1, [2, [3, [4]]]])).toEqual([1, 2, 3, 4]);
    expect(compact([1, null, 2, undefined, 3, ""])).toEqual([1, 2, 3]);
  });

  it("groupBy / chunk / join", () => {
    expect(groupBy([{ type: "a" }, { type: "b" }, { type: "a" }], "type")).toEqual({
      a: [{ type: "a" }, { type: "a" }],
      b: [{ type: "b" }],
    });
    expect(groupBy([1.2, 2.8, 3.5], (n) => Math.floor(n))).toEqual({
      1: [1.2],
      2: [2.8],
      3: [3.5],
    });
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(() => chunk([1], 0)).toThrow("Size must be a positive number");
    expect(join([1, 2, 3], "-")).toBe("1-2-3");
    expect(join(["a", "b"])).toBe("a,b");
  });

  it("集合运算：difference / intersection / union 及 By 版本", () => {
    expect(difference([1, 2, 3], [2, 3, 4])).toEqual([1]);
    expect(intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    expect(union([1, 2, 3], [2, 3, 4])).toEqual([1, 2, 3, 4]);

    const a = [{ id: 1 }, { id: 2 }];
    const b = [{ id: 2 }, { id: 3 }];
    expect(uniqueBy(a, "id")).toEqual([{ id: 1 }, { id: 2 }]);
    expect(differenceBy(a, b, "id")).toEqual([{ id: 1 }]);
    expect(intersectionBy(a, b, "id")).toEqual([{ id: 2 }]);
    expect(unionBy(a, b, "id")).toEqual([{ id: 1 }, { id: 2 }, { id: 3 }]);
    expect(uniqueBy([1, 1, 2])).toEqual([1, 2]);
  });

  it("sortBy 支持比较器、字段和多字段排序", () => {
    expect(sortBy([3, 1, 2])).toEqual([1, 2, 3]);
    expect(sortBy([3, 1, 2], (a, b) => b - a)).toEqual([3, 2, 1]);
    expect(sortBy([{ age: 25 }, { age: 18 }], "age")).toEqual([
      { age: 18 },
      { age: 25 },
    ]);
    expect(
      sortBy(
        [
          { name: "b", age: 20 },
          { name: "a", age: 20 },
          { name: "c", age: 18 },
        ],
        [
          { field: "age", order: "asc" },
          { field: "name", order: "desc" },
        ]
      )
    ).toEqual([
      { name: "c", age: 18 },
      { name: "b", age: 20 },
      { name: "a", age: 20 },
    ]);
  });

  it("find / findIndex 支持值、谓词和部分对象匹配", () => {
    expect(find([1, 2, 3], 2)).toBe(2);
    expect(find([1, 2, 3], (n) => n > 1)).toBe(2);
    expect(find([{ id: 1 }, { id: 2 }], { id: 2 })).toEqual({ id: 2 });
    expect(find([1, 2, 3], 9)).toBeNull();
    expect(findIndex([1, 2, 3], (n) => n > 1)).toBe(1);
    expect(findIndex([{ id: 1 }, { id: 2 }], { id: 2 })).toBe(1);
    expect(findIndex([1, 2, 3], 9)).toBe(-1);
  });

  it("slice / move / replace / insert / remove", () => {
    expect(slice([1, 2, 3, 4, 5], 1, 3)).toEqual([2, 3]);
    expect(slice([1, 2, 3, 4, 5], -3)).toEqual([3, 4, 5]);
    expect(slice([], 0)).toEqual([]);
    expect(move([1, 2, 3, 4], 0, 2)).toEqual([2, 3, 1, 4]);
    expect(() => move([1, 2], 5, 0)).toThrow("Index out of bounds");
    expect(replace([1, 2, 3], 1, 99)).toEqual([1, 99, 3]);
    expect(() => replace([1], 2, 0)).toThrow("Index out of bounds");
    expect(insert([1, 2, 3], 1, 99)).toEqual([1, 99, 2, 3]);
    expect(insert([1, 2], 2, 3)).toEqual([1, 2, 3]);
    expect(() => insert([1], 5, 0)).toThrow("Index out of bounds");
    expect(remove([1, 2, 3], 1)).toEqual([1, 3]);
    expect(() => remove([1], 5)).toThrow("Index out of bounds");
  });

  it("sum / average / max / min", () => {
    expect(sum([1, 2, 3])).toBe(6);
    expect(average([1, 2, 3])).toBe(2);
    expect(max([1, 5, 3])).toBe(5);
    expect(min([1, 5, -3])).toBe(-3);
  });

  it("shuffle / sample 不修改原数组并返回合法结果", () => {
    const input = [1, 2, 3, 4, 5];
    const shuffled = shuffle(input);
    expect(shuffled).not.toBe(input);
    expect([...shuffled].sort((a, b) => a - b)).toEqual(input);
    expect(input).toEqual([1, 2, 3, 4, 5]);

    expect(sample(input, 0)).toEqual([]);
    expect(sample(input, 10)).toEqual(input);
    expect(sample(input, 3)).toHaveLength(3);
  });

  it("zip / transpose / partition", () => {
    expect(zip([1, 2], ["a", "b"])).toEqual([
      [1, "a"],
      [2, "b"],
    ]);
    expect(transpose([[1, 2], [3, 4]])).toEqual([
      [1, 3],
      [2, 4],
    ]);
    expect(partition([1, 2, 3, 4], (n) => n % 2 === 0)).toEqual([
      [2, 4],
      [1, 3],
    ]);
  });

  it("range / repeat / pad", () => {
    expect(range(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(range(5, 1)).toEqual([5, 4, 3, 2, 1]);
    expect(range(0, 10, 2)).toEqual([0, 2, 4, 6, 8, 10]);
    expect(() => range(0, 1, 0)).toThrow("Step cannot be zero");
    expect(repeat([1, 2], 2)).toEqual([1, 2, 1, 2]);
    expect(repeat([1], 0)).toEqual([]);
    expect(() => repeat([1], -1)).toThrow("Times must be non-negative");
    expect(pad([1, 2], 5, 0)).toEqual([1, 2, 0, 0, 0]);
    expect(pad([1, 2, 3], 2, 0)).toEqual([1, 2, 3]);
  });
});

describe('array 工具函数 补充测试', () => {
  it('排序相等值与大小比较分支', () => {
    expect(sortBy([2, 2, 1])).toEqual([1, 2, 2]);
    expect(sortBy([1, 2, 3])).toEqual([1, 2, 3]);
    expect(sortBy([3, 2, 1])).toEqual([1, 2, 3]);
    expect(sortBy([{ age: 20 }, { age: 20 }], 'age')).toEqual([{ age: 20 }, { age: 20 }]);
    expect(sortBy([{ age: 25 }, { age: 18 }], 'age')).toEqual([{ age: 18 }, { age: 25 }]);
    expect(sortBy([{ age: 18 }, { age: 25 }], 'age')).toEqual([{ age: 18 }, { age: 25 }]);
    expect(
      sortBy([{ age: 20 }, { age: 20 }], [{ field: 'age', order: 'asc' }])
    ).toEqual([{ age: 20 }, { age: 20 }]);
    expect(
      sortBy([{ age: 18 }, { age: 25 }], [{ field: 'age', order: 'asc' }])
    ).toEqual([{ age: 18 }, { age: 25 }]);
  });

  it('find / findIndex 未命中谓词与对象条件', () => {
    expect(find([1, 2, 3], (n) => n > 5)).toBeNull();
    expect(find([{ id: 1 }], { id: 9 })).toBeNull();
    expect(find([1, 2, 3], 9)).toBeNull();
    expect(findIndex([1, 2, 3], (n) => n > 5)).toBe(-1);
    expect(findIndex([{ id: 1 }], { id: 9 })).toBe(-1);
  });

  it('slice 覆盖缺省参数、负结束索引和越界分支', () => {
    expect(slice([1, 2, 3])).toEqual([1, 2, 3]);
    expect(slice([1, 2, 3], 0, -1)).toEqual([1, 2]);
    expect(slice([1, 2, 3], 5)).toEqual([]);
    expect(slice([1, 2, 3], 0, 10)).toEqual([1, 2, 3]);
    expect(slice([1, 2, 3], 2, 1)).toEqual([]);
    expect(slice(null as any, 0)).toEqual([]);
  });

  it('average / max / min / transpose 空数组', () => {
    expect(average([])).toBe(0);
    expect(max([])).toBe(-Infinity);
    expect(min([])).toBe(Infinity);
    expect(transpose([])).toEqual([]);
  });

  it('By 系列在无 key 或重复 key 时的分支', () => {
    expect(uniqueBy([{ id: 1 }, { id: 1 }, { id: 2 }], 'id')).toEqual([
      { id: 1 },
      { id: 2 },
    ]);
    expect(differenceBy([1, 2, 3], [2])).toEqual([1, 3]);
    expect(intersectionBy([1, 2, 3], [2, 4])).toEqual([2]);
    expect(unionBy([1, 2], [2, 3])).toEqual([1, 2, 3]);
  });
});
