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

import { Showcase } from "../src/components/showcase";

describe("Showcase 新组件与新函数演示", () => {
  it("展示新组件、utils 函数与增强 DataTable", () => {
    render(<Showcase />);
    expect(screen.getByRole("heading", { name: "新增组件示例" })).toBeTruthy();
    expect(screen.getByText("formatNumber: 1,234,567")).toBeTruthy();
    expect(screen.getByText("camelCase: helloWorld")).toBeTruthy();
    expect(screen.getByText("maskPhone: 138****5678")).toBeTruthy();
    expect(screen.getByText("pick: {\"a\":1}")).toBeTruthy();
  });

  it("支持新组件交互与 DataTable 筛选行选择", () => {
    render(<Showcase />);

    const switchButton = screen.getByRole("switch", { name: "暗色模式" });
    fireEvent.click(switchButton);
    expect(switchButton.getAttribute("aria-checked")).toBe("true");

    const checkbox = screen.getByRole("checkbox", { name: "启用通知" });
    fireEvent.click(checkbox);
    expect((checkbox as HTMLInputElement).checked).toBe(false);

    fireEvent.click(screen.getByRole("tab", { name: "设置" }));
    expect(screen.getByText("Tabs 设置内容")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "打开 Dialog" }));
    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("button", { name: "关闭" })[0]);
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "显示 Toast" }));
    expect(screen.getByText("操作成功")).toBeTruthy();

    fireEvent.change(screen.getByLabelText("筛选姓名"), { target: { value: "李四" } });
    expect(screen.getByText("李四")).toBeTruthy();
    expect(screen.queryByText("张三")).toBeNull();

    fireEvent.click(screen.getByRole("checkbox", { name: "选择 2" }));
    expect(screen.getByText("已选择: 2")).toBeTruthy();
  });
});
