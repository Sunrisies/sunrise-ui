import { describe, expect, it } from "vitest";
import { pick, omit, mergeDeep, getPath, setPath } from "../common/object";

describe("object 扩展工具函数", () => {
  it("pick 选取属性并忽略不存在/继承属性", () => {
    const proto = { inherited: 1 };
    const obj = Object.assign(Object.create(proto), { a: 1, b: 2 });
    expect(pick(obj, ["a"])).toEqual({ a: 1 });
    expect(pick({ a: 1, b: 2 }, ["a", "b"] as const)).toEqual({ a: 1, b: 2 });
    expect(pick(obj, ["inherited", "missing"] as any)).toEqual({});
  });

  it("omit 排除属性且不修改原对象", () => {
    const original = { a: 1, b: 2, c: 3 };
    expect(omit(original, ["b"])).toEqual({ a: 1, c: 3 });
    expect(original).toEqual({ a: 1, b: 2, c: 3 });
    expect(omit(original, [])).toEqual(original);
  });

  it("mergeDeep 深度合并对象且不修改原对象", () => {
    const target = { a: 1, b: { c: 2, d: 2 }, f: [1] };
    const source = { b: { c: 3, e: 4 }, f: [2] };
    const merged = mergeDeep(target, source, null as any);
    expect(merged).toEqual({ a: 1, b: { c: 3, d: 2, e: 4 }, f: [2] });
    expect(target).toEqual({ a: 1, b: { c: 2, d: 2 }, f: [1] });
    expect(merged.f).not.toBe(source.f);

    expect(mergeDeep({ b: { c: 2 } }, { b: 5 })).toEqual({ b: 5 });
    expect(mergeDeep({ a: 1 }, { a: { x: 1 } })).toEqual({ a: { x: 1 } });
    expect(mergeDeep({ a: [1, 2] }, { a: [3] })).toEqual({ a: [3] });
    expect(mergeDeep({ a: { b: { c: 1 } } }, { a: { b: { d: 2 } } })).toEqual({
      a: { b: { c: 1, d: 2 } },
    });
  });

  it("getPath 按路径读取值", () => {
    const obj = { a: { b: [10, 20] }, nil: null, primitive: 1 };
    expect(getPath(obj, "a.b[1]")).toBe(20);
    expect(getPath(obj, ["a", "b", 0])).toBe(10);
    expect(getPath(obj, "")).toBe(obj);
    expect(getPath(obj, "a.missing", "fallback")).toBe("fallback");
    expect(getPath(obj, "nil.x", "fallback")).toBe("fallback");
    expect(getPath(obj, "primitive.x", "fallback")).toBe("fallback");
    expect(getPath(obj, "missing")).toBeUndefined();

    const fn = Object.assign(function () {}, { x: 1 });
    expect(getPath(fn, "x")).toBe(1);
  });

  it("setPath 按路径写入值并自动创建中间节点", () => {
    const empty = {};
    expect(setPath(empty, "", 1)).toBe(empty);
    expect(empty).toEqual({});

    const nested = { a: { b: 1 } };
    expect(setPath(nested, "a.b", 2)).toBe(nested);
    expect(nested).toEqual({ a: { b: 2 } });

    const created: Record<string, any> = {};
    setPath(created, "a.b[0].c", 1);
    expect(created).toEqual({ a: { b: [{ c: 1 }] } });

    const arr: Record<string, any> = {};
    setPath(arr, ["x", 0, "y"], 5);
    expect(arr).toEqual({ x: [{ y: 5 }] });

    const nullNode: Record<string, any> = { a: null };
    setPath(nullNode, "a.b", 1);
    expect(nullNode).toEqual({ a: { b: 1 } });

    const primitiveNode: Record<string, any> = { a: 1 };
    setPath(primitiveNode, "a.b", 2);
    expect(primitiveNode).toEqual({ a: { b: 2 } });

    const arrayNode: Record<string, any> = {};
    setPath(arrayNode, "a[1].b", 2);
    expect(arrayNode.a[1]).toEqual({ b: 2 });
  });
});
