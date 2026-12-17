import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

vi.mock("sunrise-cesium-utils", () => ({
  useCesiumCache: vi.fn(() => ({
    clear: vi.fn(),
    getCacheSize: vi.fn(),
  })),
}));

import App from "../src/App";
import { Pagination } from "../src/components/customPagination";
import { DataTableDemo } from "../src/components/dataTable";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("react-ui demo app", () => {
  it("App 能正常渲染主要区块", () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    render(<App />);

    expect(screen.getByRole("heading", { name: "Sunrise UI 组件示例" })).toBeTruthy();
    expect(screen.getByText("Button 组件")).toBeTruthy();
    expect(screen.getAllByText("默认按钮").length).toBeGreaterThan(0);
    expect(screen.getByText("卡片标题")).toBeTruthy();
    expect(screen.getByText("DataTable 组件示例")).toBeTruthy();
    logSpy.mockRestore();
  });

  it("DataTableDemo 渲染数据并支持翻页", () => {
    render(<DataTableDemo />);
    expect(screen.getByText("姓名")).toBeTruthy();
    expect(screen.getByText("用户 1")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "前往下一页" }));
    expect(screen.getByText("用户 6")).toBeTruthy();
  });

  it("Pagination 示例支持切换页码", () => {
    render(<Pagination />);
    expect(screen.getByRole("button", { name: "1" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "前往下一页" }));
    expect(screen.getByRole("button", { name: "2" })).toBeTruthy();
  });
});
