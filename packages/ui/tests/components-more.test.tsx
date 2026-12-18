import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Skeleton,
  Tooltip,
} from "../src/index";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("Badge", () => {
  it("支持不同 variant 和原生属性", () => {
    render(
      <>
        <Badge>默认</Badge>
        <Badge variant="success" className="custom-badge" data-testid="badge">
          成功
        </Badge>
        <Badge variant="warning">警告</Badge>
        <Badge variant="outline">轮廓</Badge>
      </>
    );
    expect(screen.getByText("默认").className).toContain("bg-blue-500");
    const success = screen.getByTestId("badge");
    expect(success.className).toContain("bg-green-100");
    expect(success.className).toContain("custom-badge");
    expect(screen.getByText("警告").className).toContain("bg-yellow-100");
    expect(screen.getByText("轮廓").className).toContain("border-gray-300");
  });
});

describe("Skeleton", () => {
  it("支持矩形、圆形与自定义类名", () => {
    const { container } = render(
      <>
        <Skeleton className="h-4 w-20" />
        <Skeleton circle className="h-10 w-10" />
      </>
    );
    const skeletons = container.querySelectorAll("[aria-hidden='true']");
    expect(skeletons).toHaveLength(2);
    expect(skeletons[0].className).toContain("rounded-md");
    expect((skeletons[1] as HTMLElement).className).toContain("rounded-full");
  });
});

describe("Tooltip", () => {
  it("支持 hover / focus 显示与离开隐藏", () => {
    render(
      <Tooltip content="提示内容">
        <button type="button">悬停我</button>
      </Tooltip>
    );
    const button = screen.getByRole("button", { name: "悬停我" });
    const wrapper = button.parentElement as HTMLElement;
    expect(screen.queryByRole("tooltip")).toBeNull();

    fireEvent.mouseEnter(wrapper);
    expect(screen.getByRole("tooltip").textContent).toBe("提示内容");
    expect(button.getAttribute("aria-describedby")).toBe(screen.getByRole("tooltip").id);

    fireEvent.mouseLeave(wrapper);
    expect(screen.queryByRole("tooltip")).toBeNull();

    fireEvent.focus(button);
    expect(screen.getByRole("tooltip")).toBeTruthy();
    fireEvent.blur(button);
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("支持方向、延迟显示与卸载清理", () => {
    vi.useFakeTimers();
    const { unmount } = render(
      <Tooltip content="延迟提示" side="bottom" delay={300}>
        <span>触发内容</span>
      </Tooltip>
    );
    const trigger = screen.getByText("触发内容");
    fireEvent.mouseEnter(trigger.parentElement as HTMLElement);
    expect(screen.queryByRole("tooltip")).toBeNull();

    act(() => {
      vi.advanceTimersByTime(300);
    });
    const tooltip = screen.getByRole("tooltip");
    expect(tooltip.className).toContain("top-full");
    fireEvent.mouseLeave(trigger.parentElement as HTMLElement);
    expect(screen.queryByRole("tooltip")).toBeNull();

    fireEvent.mouseEnter(trigger.parentElement as HTMLElement);
    unmount();
  });

  it("支持 left / right 方向", () => {
    const { rerender } = render(
      <Tooltip content="左侧" side="left">
        <button type="button">左</button>
      </Tooltip>
    );
    fireEvent.mouseEnter(screen.getByRole("button").parentElement as HTMLElement);
    expect(screen.getByRole("tooltip").className).toContain("right-full");

    rerender(
      <Tooltip content="右侧" side="right">
        <button type="button">右</button>
      </Tooltip>
    );
    fireEvent.mouseEnter(screen.getByRole("button").parentElement as HTMLElement);
    expect(screen.getByRole("tooltip").className).toContain("left-full");
  });
});

describe("Breadcrumb", () => {
  it("渲染导航、链接、当前页与分隔符", () => {
    render(
      <Breadcrumb className="my-breadcrumb">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/home">首页</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/docs">文档</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>组件</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    );

    const nav = screen.getByRole("navigation", { name: "面包屑" });
    expect(nav.className).toContain("my-breadcrumb");
    expect(screen.getByRole("link", { name: "首页" }).getAttribute("href")).toBe("/home");
    const current = screen.getByText("组件");
    expect(current.getAttribute("aria-current")).toBe("page");
    expect(screen.getByText("/")).toBeTruthy();
  });
});

function AccordionDemo({
  collapsible = true,
  type = "single",
  onValueChange,
}: {
  collapsible?: boolean;
  type?: "single" | "multiple";
  onValueChange?: (value: string | string[] | undefined) => void;
}) {
  return (
    <Accordion type={type} collapsible={collapsible} onValueChange={onValueChange}>
      <AccordionItem value="one">
        <AccordionTrigger>第一项</AccordionTrigger>
        <AccordionContent>第一项内容</AccordionContent>
      </AccordionItem>
      <AccordionItem value="two">
        <AccordionTrigger>第二项</AccordionTrigger>
        <AccordionContent>第二项内容</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

describe("Accordion", () => {
  it("single 模式支持切换、收起与 preventDefault", () => {
    const onValueChange = vi.fn();
    render(<AccordionDemo onValueChange={onValueChange} />);
    const one = screen.getByRole("button", { name: "第一项" });
    const two = screen.getByRole("button", { name: "第二项" });
    expect(one.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("第一项内容")).toBeNull();

    fireEvent.click(one);
    expect(one.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("第一项内容")).toBeTruthy();
    expect(onValueChange).toHaveBeenLastCalledWith("one");

    fireEvent.click(two);
    expect(one.getAttribute("aria-expanded")).toBe("false");
    expect(two.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("第二项内容")).toBeTruthy();
    expect(onValueChange).toHaveBeenLastCalledWith("two");

    fireEvent.click(two);
    expect(two.getAttribute("aria-expanded")).toBe("false");
    expect(onValueChange).toHaveBeenLastCalledWith(undefined);

    cleanup();
    render(
      <Accordion>
        <AccordionItem value="prevent">
          <AccordionTrigger onClick={(event) => event.preventDefault()}>
            阻止切换
          </AccordionTrigger>
          <AccordionContent>阻止内容</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const preventTrigger = screen.getByRole("button", { name: "阻止切换" });
    fireEvent.click(preventTrigger);
    expect(preventTrigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("single 模式 collapsible=false 时保持展开", () => {
    render(<AccordionDemo collapsible={false} />);
    const one = screen.getByRole("button", { name: "第一项" });
    fireEvent.click(one);
    expect(one.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(one);
    expect(one.getAttribute("aria-expanded")).toBe("true");
  });

  it("multiple 模式可同时展开多项并收起", () => {
    const onValueChange = vi.fn();
    render(<AccordionDemo type="multiple" onValueChange={onValueChange} />);
    const one = screen.getByRole("button", { name: "第一项" });
    const two = screen.getByRole("button", { name: "第二项" });

    fireEvent.click(one);
    fireEvent.click(two);
    expect(screen.getByText("第一项内容")).toBeTruthy();
    expect(screen.getByText("第二项内容")).toBeTruthy();
    expect(onValueChange).toHaveBeenLastCalledWith(["one", "two"]);

    fireEvent.click(one);
    expect(screen.queryByText("第一项内容")).toBeNull();
    expect(onValueChange).toHaveBeenLastCalledWith(["two"]);
  });

  it("受控模式与默认展开", () => {
    const onValueChange = vi.fn();
    const { rerender } = render(
      <Accordion defaultValue="two" onValueChange={onValueChange}>
        <AccordionItem value="one">
          <AccordionTrigger>第一项</AccordionTrigger>
          <AccordionContent>第一项内容</AccordionContent>
        </AccordionItem>
        <AccordionItem value="two">
          <AccordionTrigger>第二项</AccordionTrigger>
          <AccordionContent>第二项内容</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    expect(screen.getByText("第二项内容")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "第一项" }));
    expect(screen.getByText("第一项内容")).toBeTruthy();

    rerender(
      <Accordion value={["two"]} type="multiple">
        <AccordionItem value="one">
          <AccordionTrigger>第一项</AccordionTrigger>
          <AccordionContent>第一项内容</AccordionContent>
        </AccordionItem>
        <AccordionItem value="two">
          <AccordionTrigger>第二项</AccordionTrigger>
          <AccordionContent>第二项内容</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    expect(screen.getByText("第二项内容")).toBeTruthy();
    expect(screen.queryByText("第一项内容")).toBeNull();
  });
});
