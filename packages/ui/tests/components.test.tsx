import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  Button,
  Card,
  CustomPagination,
  DataTable,
  Input,
  Password,
  Search,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  TextArea,
  type Column,
} from "../src/index";

afterEach(() => {
  cleanup();
});

describe("Button", () => {
  it("renders children and handles click", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>保存</Button>);
    const button = screen.getByRole("button", { name: "保存" });
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("supports variant / size classes and disabled state", () => {
    const onClick = vi.fn();
    render(
      <Button variant="destructive" size="lg" disabled onClick={onClick}>
        删除
      </Button>
    );
    const button = screen.getByRole("button", { name: "删除" }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.className).toContain("bg-red-500");
    expect(button.className).toContain("h-10");
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("Card", () => {
  it("renders title, extra and children", () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    render(
      <Card title="卡片标题" extra={<span>更多</span>}>
        <p>卡片内容</p>
      </Card>
    );
    expect(screen.getByText("卡片标题")).toBeTruthy();
    expect(screen.getByText("更多")).toBeTruthy();
    expect(screen.getByText("卡片内容")).toBeTruthy();
    logSpy.mockRestore();
  });

  it("supports bordered=false", () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    const { container } = render(
      <Card bordered={false} className="custom-card">
        body
      </Card>
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("custom-card");
    expect(root.className).not.toContain("border-gray-200");
    logSpy.mockRestore();
  });
});

describe("Input 系列", () => {
  it("支持输入、onChange 和回车回调", () => {
    const onChange = vi.fn();
    const onPressEnter = vi.fn();
    render(
      <Input
        placeholder="请输入"
        onChange={onChange}
        onPressEnter={onPressEnter}
      />
    );
    const input = screen.getByPlaceholderText("请输入") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "hello" } });
    expect(input.value).toBe("hello");
    expect(onChange).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(input, { key: "Enter" });
    expect(onPressEnter).toHaveBeenCalledTimes(1);
  });

  it("Password 支持切换显示/隐藏", () => {
    render(<Password placeholder="密码" />);
    const input = screen.getByPlaceholderText("密码") as HTMLInputElement;
    expect(input.type).toBe("password");
    fireEvent.click(screen.getByRole("button", { name: "Show" }));
    expect(input.type).toBe("text");
    fireEvent.click(screen.getByRole("button", { name: "Hide" }));
    expect(input.type).toBe("password");
  });

  it("Search 支持按钮搜索和回车搜索", () => {
    const onSearch = vi.fn();
    render(<Search placeholder="搜索" enterButton onSearch={onSearch} />);
    const input = screen.getByPlaceholderText("搜索");
    fireEvent.change(input, { target: { value: "cesium" } });
    fireEvent.click(screen.getByRole("button", { name: "Search" }));
    expect(onSearch).toHaveBeenCalledWith("cesium");

    fireEvent.change(input, { target: { value: "map" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSearch).toHaveBeenLastCalledWith("map");
  });

  it("TextArea 支持 showCount 计数展示", () => {
    render(<TextArea placeholder="描述" showCount maxLength={10} />);
    const textarea = screen.getByPlaceholderText("描述");
    fireEvent.change(textarea, { target: { value: "abc" } });
    expect(screen.getByText("3/10")).toBeTruthy();
  });
});

describe("Table 基础组件", () => {
  it("渲染表格结构与自定义 className", () => {
    const { container } = render(
      <Table className="my-table">
        <TableCaption>表格说明</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>列1</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>单元格</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>汇总</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    );
    expect(container.querySelector("table")?.className).toContain("my-table");
    expect(screen.getByText("表格说明")).toBeTruthy();
    expect(screen.getByText("列1")).toBeTruthy();
    expect(screen.getByText("单元格")).toBeTruthy();
    expect(screen.getByText("汇总")).toBeTruthy();
  });
});

interface Row {
  id: number;
  name: string;
  age: number;
}

const columns: Column<Row>[] = [
  { key: "name", title: "姓名", dataIndex: "name" },
  {
    key: "age",
    title: "年龄",
    dataIndex: "age",
    render: (value: number) => `${value}岁`,
  },
];

describe("DataTable", () => {
  const data: Row[] = [
    { id: 1, name: "张三", age: 20 },
    { id: 2, name: "李四", age: 30 },
    { id: 3, name: "王五", age: 40 },
  ];

  it("渲染表头、数据行和自定义 render", () => {
    render(<DataTable dataSource={data} columns={columns} rowKey="id" />);
    expect(screen.getByText("姓名")).toBeTruthy();
    expect(screen.getByText("年龄")).toBeTruthy();
    expect(screen.getByText("张三")).toBeTruthy();
    expect(screen.getByText("20岁")).toBeTruthy();
    expect(screen.getByText("王五")).toBeTruthy();
  });

  it("支持 loading 和空数据状态", () => {
    const { rerender } = render(
      <DataTable dataSource={data} columns={columns} loading />
    );
    expect(screen.getByText("加载中...")).toBeTruthy();

    rerender(
      <DataTable dataSource={[]} columns={columns} emptyText="没有数据" />
    );
    expect(screen.getByText("没有数据")).toBeTruthy();
  });

  it("支持分页切片与页码变更回调", () => {
    const onChange = vi.fn();
    render(
      <DataTable
        dataSource={data}
        columns={columns}
        rowKey={(row) => String(row.id)}
        pagination={{
          current: 1,
          pageSize: 2,
          total: 3,
          onChange,
        }}
      />
    );
    expect(screen.getByText("张三")).toBeTruthy();
    expect(screen.getByText("李四")).toBeTruthy();
    expect(screen.queryByText("王五")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "前往下一页" }));
    expect(onChange).toHaveBeenCalledWith(2, 2);
  });
});

describe("Pagination", () => {
  it("CustomPagination 支持上/下一页和页码点击", () => {
    const onPageChange = vi.fn();
    render(
      <CustomPagination
        currentPage={1}
        totalPages={5}
        onPageChange={onPageChange}
      />
    );

    const prev = screen.getByRole("button", { name: "前往上一页" }) as HTMLButtonElement;
    expect(prev.disabled).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "前往下一页" }));
    expect(onPageChange).toHaveBeenCalledWith(2);

    fireEvent.click(screen.getByRole("button", { name: "3" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("页数较多时显示省略号", () => {
    render(
      <CustomPagination currentPage={5} totalPages={10} onPageChange={() => {}} />
    );
    expect(screen.getAllByText("更多页面").length).toBeGreaterThan(0);
  });
});
