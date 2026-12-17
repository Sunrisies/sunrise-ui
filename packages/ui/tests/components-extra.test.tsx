import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  Checkbox,
  DataTable,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Select,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Toast,
  ToastProvider,
  useToast,
  type Column,
} from "../src/index";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("Checkbox", () => {
  it("支持标签、点击切换、半选状态与受控属性", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Checkbox label="同意条款" indeterminate onChange={onChange} />
    );
    const checkbox = screen.getByRole("checkbox", { name: "同意条款" }) as HTMLInputElement;
    expect(checkbox.checked).toBe(false);
    expect(checkbox.indeterminate).toBe(true);

    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(1);

    rerender(<Checkbox label="同意条款" indeterminate={false} />);
    expect((screen.getByRole("checkbox") as HTMLInputElement).indeterminate).toBe(false);

    const { unmount } = render(<Checkbox>子元素标签</Checkbox>);
    expect(screen.getByRole("checkbox", { name: "子元素标签" })).toBeTruthy();
    unmount();

    const { container: disabledContainer } = render(<Checkbox disabled />);
    expect((disabledContainer.querySelector("input") as HTMLInputElement).disabled).toBe(true);
  });
});

describe("Switch", () => {
  it("支持非受控切换、尺寸和 preventDefault", () => {
    const onCheckedChange = vi.fn();
    const onClick = vi.fn();
    render(
      <Switch
        aria-label="开关"
        size="sm"
        onCheckedChange={onCheckedChange}
        onClick={onClick}
      />
    );
    const switchButton = screen.getByRole("switch", { name: "开关" });
    expect(switchButton.getAttribute("aria-checked")).toBe("false");
    expect(switchButton.className).toContain("h-4");

    fireEvent.click(switchButton);
    expect(switchButton.getAttribute("aria-checked")).toBe("true");
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(onClick).toHaveBeenCalledTimes(1);

    fireEvent.click(switchButton);
    expect(switchButton.getAttribute("aria-checked")).toBe("false");
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
  });

  it("受控模式与禁用、阻止默认行为", () => {
    const onCheckedChange = vi.fn();
    render(
      <Switch
        aria-label="受控开关"
        checked
        size="lg"
        onCheckedChange={onCheckedChange}
        onClick={(event) => event.preventDefault()}
      />
    );
    const controlled = screen.getByRole("switch", { name: "受控开关" });
    expect(controlled.getAttribute("aria-checked")).toBe("true");
    expect(controlled.className).toContain("h-6");
    fireEvent.click(controlled);
    expect(controlled.getAttribute("aria-checked")).toBe("true");
    expect(onCheckedChange).not.toHaveBeenCalled();

    render(<Switch aria-label="禁用开关" disabled defaultChecked />);
    const disabled = screen.getByRole("switch", { name: "禁用开关" }) as HTMLButtonElement;
    expect(disabled.disabled).toBe(true);
  });
});

describe("Select", () => {
  it("渲染占位项、选项并支持切换与错误样式", () => {
    const onChange = vi.fn();
    render(
      <Select
        aria-label="城市"
        placeholder="请选择城市"
        options={[
          { label: "北京", value: "bj" },
          { label: "上海", value: "sh" },
          { label: "广州", value: "gz", disabled: true },
        ]}
        onChange={onChange}
        error
        size="sm"
      />
    );
    const select = screen.getByRole("combobox", { name: "城市" }) as HTMLSelectElement;
    expect(select.className).toContain("border-red-500");
    expect(select.className).toContain("h-8");
    const placeholder = screen.getByText("请选择城市") as HTMLOptionElement;
    expect(placeholder.disabled).toBe(true);
    expect((screen.getByText("广州") as HTMLOptionElement).disabled).toBe(true);

    fireEvent.change(select, { target: { value: "sh" } });
    expect(select.value).toBe("sh");
    expect(onChange).toHaveBeenCalledTimes(1);

    const { rerender } = render(
      <Select aria-label="尺寸" options={[{ label: "A", value: "a" }]} size="lg" disabled />
    );
    expect((screen.getByRole("combobox", { name: "尺寸" }) as HTMLSelectElement).disabled).toBe(true);
    rerender(
      <Select aria-label="尺寸" options={[{ label: "A", value: "a" }]} size="default" />
    );
    expect(screen.getByRole("combobox", { name: "尺寸" }).className).toContain("h-9");
  });
});

describe("Tabs", () => {
  it("非受控模式支持切换、禁用标签和纵向布局", () => {
    render(
      <Tabs defaultValue="one" orientation="vertical">
        <TabsList>
          <TabsTrigger value="one">标签一</TabsTrigger>
          <TabsTrigger value="two">标签二</TabsTrigger>
          <TabsTrigger value="three" disabled>
            标签三
          </TabsTrigger>
        </TabsList>
        <TabsContent value="one">内容一</TabsContent>
        <TabsContent value="two">内容二</TabsContent>
      </Tabs>
    );
    const tablist = screen.getByRole("tablist");
    expect(tablist.getAttribute("aria-orientation")).toBe("vertical");
    expect(screen.getByText("内容一")).toBeTruthy();
    expect(screen.queryByText("内容二")).toBeNull();

    const tabOne = screen.getByRole("tab", { name: "标签一" });
    const tabTwo = screen.getByRole("tab", { name: "标签二" });
    expect(tabOne.getAttribute("aria-selected")).toBe("true");

    fireEvent.click(tabTwo);
    expect(tabTwo.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByText("内容二")).toBeTruthy();
    expect(screen.queryByText("内容一")).toBeNull();

    fireEvent.click(screen.getByRole("tab", { name: "标签三" }));
    expect(screen.getByText("内容二")).toBeTruthy();
  });

  it("受控模式仅触发回调并保持受控值", () => {
    const onValueChange = vi.fn();
    render(
      <Tabs value="one" onValueChange={onValueChange}>
        <TabsList>
          <TabsTrigger value="one">标签一</TabsTrigger>
          <TabsTrigger value="two">标签二</TabsTrigger>
        </TabsList>
        <TabsContent value="one">内容一</TabsContent>
      </Tabs>
    );
    fireEvent.click(screen.getByRole("tab", { name: "标签二" }));
    expect(onValueChange).toHaveBeenCalledWith("two");
    expect(screen.getByText("内容一")).toBeTruthy();
  });
});

describe("Dialog", () => {
  it("支持打开、关闭、Esc、遮罩点击与内容结构", () => {
    render(
      <Dialog>
        <DialogTrigger>打开对话框</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>标题</DialogTitle>
            <DialogDescription>描述内容</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose>完成</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );

    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "打开对话框" }));
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getByText("标题")).toBeTruthy();
    expect(screen.getByText("描述内容")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "完成" }));
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "打开对话框" }));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "打开对话框" }));
    const dialog = screen.getByRole("dialog");
    fireEvent.mouseDown(dialog.parentElement as HTMLElement);
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "打开对话框" }));
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("受控模式与 showCloseButton=false", () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <Dialog open onOpenChange={onOpenChange}>
        <DialogContent showCloseButton={false}>
          <DialogTitle>受控标题</DialogTitle>
        </DialogContent>
      </Dialog>
    );
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "关闭" })).toBeNull();
    expect(onOpenChange).not.toHaveBeenCalled();
    fireEvent.keyDown(document, { key: "Enter" });
    fireEvent.mouseDown(screen.getByRole("dialog").parentElement as HTMLElement);
    expect(onOpenChange).toHaveBeenCalledWith(false);

    rerender(
      <Dialog open={false} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogTitle>受控标题</DialogTitle>
        </DialogContent>
      </Dialog>
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

function ToastDemo() {
  const { toast } = useToast();
  return (
    <button
      type="button"
      onClick={() =>
        toast({
          title: "保存成功",
          description: "数据已更新",
          variant: "success",
          duration: 1000,
        })
      }
    >
      显示通知
    </button>
  );
}

describe("Toast", () => {
  it("ToastProvider 显示通知、手动关闭并自动消失", () => {
    vi.useFakeTimers();
    render(
      <ToastProvider>
        <ToastDemo />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "显示通知" }));
    expect(screen.getByText("保存成功")).toBeTruthy();
    expect(screen.getByText("数据已更新")).toBeTruthy();
    expect(screen.getByRole("status")).toBeTruthy();
    expect(screen.getByRole("region", { name: "通知" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "关闭通知" }));
    expect(screen.queryByText("保存成功")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "显示通知" }));
    expect(screen.getByText("保存成功")).toBeTruthy();
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByText("保存成功")).toBeNull();
  });

  it("独立 Toast 支持错误状态、description 与不自动关闭", () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(
      <Toast
        title="出错了"
        description="请求失败"
        variant="error"
        duration={0}
        onDismiss={onDismiss}
      />
    );
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("请求失败")).toBeTruthy();
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(onDismiss).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "关闭通知" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);

    render(<Toast title="无关闭按钮" />);
    fireEvent.click(screen.getByText("无关闭按钮"));
    expect(screen.queryByRole("button", { name: "关闭通知" })).toBeTruthy();
  });
});

interface TableRowData {
  id: number;
  name: string;
  age: number | null;
  joined: Date;
}

const extraColumns: Column<TableRowData>[] = [
  { key: "name", title: "姓名", dataIndex: "name", sortable: true, filterable: true },
  { key: "age", title: "年龄", dataIndex: "age", sortable: true, filterable: true },
  {
    key: "joined",
    title: "入职",
    dataIndex: "joined",
    sortable: true,
    render: (value: Date) => value.getFullYear(),
  },
];

describe("DataTable 增强", () => {
  const data: TableRowData[] = [
    { id: 1, name: "张三", age: 30, joined: new Date("2024-03-01") },
    { id: 2, name: "李四", age: null, joined: new Date("2022-01-01") },
    { id: 3, name: "王五", age: 20, joined: new Date("2023-01-01") },
  ];

  it("支持列排序、排序循环与受控回调", () => {
    const onSortChange = vi.fn();
    const { container } = render(
      <DataTable
        dataSource={data}
        columns={extraColumns}
        rowKey="id"
        onSortChange={onSortChange}
      />
    );
    const ageHeader = () => screen.getByRole("columnheader", { name: /年龄/ });
    expect(ageHeader().getAttribute("aria-sort")).toBe("none");

    fireEvent.click(screen.getByRole("button", { name: /年龄/ }));
    expect(onSortChange).toHaveBeenLastCalledWith({ key: "age", order: "asc" });
    expect(
      Array.from(container.querySelectorAll("tbody tr")).map((row) => row.textContent)
    ).toEqual([
      expect.stringContaining("李四"),
      expect.stringContaining("王五"),
      expect.stringContaining("张三"),
    ]);

    fireEvent.click(screen.getByRole("button", { name: /年龄/ }));
    expect(onSortChange).toHaveBeenLastCalledWith({ key: "age", order: "desc" });
    expect(Array.from(container.querySelectorAll("tbody tr")).map((row) => row.textContent)[0]).toContain("张三");

    fireEvent.click(screen.getByRole("button", { name: /年龄/ }));
    expect(onSortChange).toHaveBeenLastCalledWith(null);
    expect(ageHeader().getAttribute("aria-sort")).toBe("none");
  });

  it("支持日期/字符串默认比较、自定义 sorter 与受控排序", () => {
    const onSortChange = vi.fn();
    const { rerender } = render(
      <DataTable
        dataSource={data}
        columns={extraColumns}
        rowKey="id"
        sortOrder={{ key: "joined", order: "asc" }}
        onSortChange={onSortChange}
      />
    );
    expect(screen.getByRole("columnheader", { name: /入职/ }).getAttribute("aria-sort")).toBe("ascending");
    fireEvent.click(screen.getByRole("button", { name: /入职/ }));
    expect(onSortChange).toHaveBeenCalledWith({ key: "joined", order: "desc" });

    const sorterColumns: Column<TableRowData>[] = [
      {
        key: "name",
        title: "姓名",
        dataIndex: "name",
        sortable: true,
        sorter: (a, b) => a.name.localeCompare(b.name),
      },
    ];
    rerender(
      <DataTable
        dataSource={data}
        columns={sorterColumns}
        rowKey="id"
        sortOrder={{ key: "name", order: "desc" }}
      />
    );
    expect(screen.getByRole("button", { name: /姓名/ })).toBeTruthy();
  });

  it("支持列筛选、默认筛选函数和自定义 filterFn", () => {
    const onFiltersChange = vi.fn();
    const { rerender } = render(
      <DataTable
        dataSource={data}
        columns={extraColumns}
        rowKey="id"
        onFiltersChange={onFiltersChange}
      />
    );
    const nameFilter = screen.getByLabelText("筛选姓名") as HTMLInputElement;
    fireEvent.change(nameFilter, { target: { value: "张" } });
    expect(screen.getByText("张三")).toBeTruthy();
    expect(screen.queryByText("李四")).toBeNull();
    expect(onFiltersChange).toHaveBeenLastCalledWith({ name: "张" });
    fireEvent.change(nameFilter, { target: { value: "  " } });
    expect(screen.getByText("李四")).toBeTruthy();

    const customColumns: Column<TableRowData>[] = [
      {
        key: "age",
        title: "年龄",
        dataIndex: "age",
        filterable: true,
        filterFn: (value, _record, filterValue) => String(value ?? "").includes(filterValue),
      },
    ];
    rerender(
      <DataTable
        dataSource={data}
        columns={customColumns}
        rowKey="id"
        filters={{ age: "20" }}
      />
    );
    expect(screen.getByText("20")).toBeTruthy();
    expect(screen.queryByText("30")).toBeNull();
    expect(screen.queryByText("姓名")).toBeNull();
  });

  it("受控 filters 触发回调和未知列筛选不报错", () => {
    const onFiltersChange = vi.fn();
    render(
      <DataTable
        dataSource={data}
        columns={extraColumns}
        rowKey="id"
        filters={{ unknown: "x", name: "" }}
        onFiltersChange={onFiltersChange}
      />
    );
    expect(screen.getByText("张三")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("筛选姓名"), { target: { value: "李" } });
    expect(onFiltersChange).toHaveBeenCalledWith({ unknown: "x", name: "李" });
  });

  it("支持行选择、全选、半选和禁用行", () => {
    const onChange = vi.fn();
    render(
      <DataTable
        dataSource={data}
        columns={extraColumns}
        rowKey="id"
        rowSelection={{
          onChange,
          getCheckboxProps: (record) => ({ disabled: record.id === 2 }),
        }}
      />
    );

    const selectAll = screen.getByRole("checkbox", { name: "全选" }) as HTMLInputElement;
    const rowOne = screen.getByRole("checkbox", { name: "选择 1" }) as HTMLInputElement;
    const rowTwo = screen.getByRole("checkbox", { name: "选择 2" }) as HTMLInputElement;
    expect(rowTwo.disabled).toBe(true);

    fireEvent.click(rowOne);
    expect(rowOne.checked).toBe(true);
    expect(selectAll.indeterminate).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(["1"], [data[0]]);

    fireEvent.click(selectAll);
    expect(selectAll.checked).toBe(true);
    expect(selectAll.indeterminate).toBe(false);
    expect(onChange).toHaveBeenLastCalledWith(["1", "3"], [data[0], data[2]]);

    fireEvent.click(selectAll);
    expect(selectAll.checked).toBe(false);
    expect(onChange).toHaveBeenLastCalledWith([], []);
  });

  it("受控行选择与默认选中行", () => {
    const onChange = vi.fn();
    const { unmount } = render(
      <DataTable
        dataSource={data}
        columns={extraColumns}
        rowKey="id"
        rowSelection={{ selectedRowKeys: ["1"], onChange }}
      />
    );
    const rowTwo = screen.getByRole("checkbox", { name: "选择 2" }) as HTMLInputElement;
    fireEvent.click(rowTwo);
    expect(onChange).toHaveBeenCalledWith(["1", "2"], [data[0], data[1]]);
    expect((screen.getByRole("checkbox", { name: "选择 1" }) as HTMLInputElement).checked).toBe(true);
    unmount();

    render(
      <DataTable
        dataSource={data}
        columns={extraColumns}
        rowKey="id"
        rowSelection={{ defaultSelectedRowKeys: ["3"] }}
      />
    );
    expect((screen.getByRole("checkbox", { name: "选择 3" }) as HTMLInputElement).checked).toBe(true);
  });

  it("无 rowKey 时使用索引 key，分页/加载/空状态包含选择列", () => {
    const onChange = vi.fn();
    render(
      <DataTable
        dataSource={data}
        columns={extraColumns}
        rowSelection={{ onChange }}
        loading
      />
    );
    expect(screen.getByText("加载中...").getAttribute("colspan")).toBe("4");

    const { rerender } = render(
      <DataTable
        dataSource={data.slice(0, 1)}
        columns={extraColumns}
        pagination={{ current: 1, pageSize: 1, total: 1, onChange: vi.fn() }}
        rowSelection={{}}
      />
    );
    fireEvent.click(screen.getByRole("checkbox", { name: "选择 row-0" }));
    expect(screen.getByRole("checkbox", { name: "选择 row-0" })).toBeTruthy();
    expect(screen.queryByText("王五")).toBeNull();

    rerender(
      <DataTable
        dataSource={[]}
        columns={extraColumns}
        emptyText="没有数据"
        rowSelection={{}}
      />
    );
    expect(screen.getByText("没有数据").getAttribute("colspan")).toBe("4");
  });

  it("默认排序/筛选/选择为空时分页与空数据正常", () => {
    render(
      <DataTable
        dataSource={[]}
        columns={extraColumns}
        sortOrder={{ key: "name", order: "asc" }}
        filters={{ name: "x" }}
        pagination={{ current: 1, pageSize: 10, total: 0, onChange: vi.fn() }}
      />
    );
    expect(screen.getByText("暂无数据")).toBeTruthy();
  });
});
