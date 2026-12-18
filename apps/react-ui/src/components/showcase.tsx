import * as React from "react"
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
  Button,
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
  Skeleton,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToastProvider,
  Tooltip,
  useToast,
  type Column,
} from "sunrise-ui-plus"
import {
  camelCase,
  formatCurrency,
  formatNumber,
  maskPhone,
  pick,
  truncate,
} from "sunrise-utils"

interface ShowcaseRow {
  id: number
  name: string
  department: string
  score: number
}

const showcaseColumns: Column<ShowcaseRow>[] = [
  { key: "name", title: "姓名", dataIndex: "name", sortable: true, filterable: true },
  { key: "department", title: "部门", dataIndex: "department", sortable: true, filterable: true },
  { key: "score", title: "评分", dataIndex: "score", sortable: true },
]

const showcaseData: ShowcaseRow[] = [
  { id: 1, name: "张三", department: "研发", score: 92 },
  { id: 2, name: "李四", department: "设计", score: 85 },
  { id: 3, name: "王五", department: "产品", score: 78 },
]

function ToastTrigger() {
  const { toast } = useToast()
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast({
          title: "操作成功",
          description: "已保存示例数据",
          variant: "success",
        })
      }
    >
      显示 Toast
    </Button>
  )
}

export function Showcase() {
  const [checked, setChecked] = React.useState(true)
  const [enabled, setEnabled] = React.useState(false)
  const [selectedKeys, setSelectedKeys] = React.useState<string[]>([])

  return (
    <div className="showcase-section" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <h2>新增组件示例</h2>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
        <Badge variant="success">运行中</Badge>
        <Tooltip content="这是一段提示文字">
          <Button variant="outline">悬停查看 Tooltip</Button>
        </Tooltip>
        <Skeleton className="h-4 w-24" />
        <Select
          aria-label="部门选择"
          placeholder="请选择部门"
          options={[
            { label: "研发", value: "rd" },
            { label: "设计", value: "design" },
            { label: "产品", value: "product" },
          ]}
        />
        <Checkbox
          label="启用通知"
          checked={checked}
          onChange={(event) => setChecked(event.target.checked)}
        />
        <Switch aria-label="暗色模式" checked={enabled} onCheckedChange={setEnabled} />
      </div>

      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">首页</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>新增组件</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">概览</TabsTrigger>
          <TabsTrigger value="settings">设置</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Tabs 概览内容</TabsContent>
        <TabsContent value="settings">Tabs 设置内容</TabsContent>
      </Tabs>

      <Accordion type="single" collapsible>
        <AccordionItem value="one">
          <AccordionTrigger>Accordion 第一项</AccordionTrigger>
          <AccordionContent>Accordion 内容</AccordionContent>
        </AccordionItem>
      </Accordion>

      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <Dialog>
          <DialogTrigger>打开 Dialog</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Dialog 标题</DialogTitle>
              <DialogDescription>这是一个示例对话框。</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose>关闭</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      </div>

      <div>
        <h3>utils 新函数</h3>
        <p>formatNumber: {formatNumber(1234567)}</p>
        <p>formatCurrency: {formatCurrency(1234.5)}</p>
        <p>truncate: {truncate("这是一个很长的字符串", 6)}</p>
        <p>camelCase: {camelCase("hello-world")}</p>
        <p>maskPhone: {maskPhone("13812345678")}</p>
        <p>pick: {JSON.stringify(pick({ a: 1, b: 2 }, ["a"]))}</p>
      </div>

      <div>
        <h3>DataTable 排序 / 筛选 / 行选择</h3>
        <DataTable
          dataSource={showcaseData}
          columns={showcaseColumns}
          rowKey="id"
          rowSelection={{
            selectedRowKeys: selectedKeys,
            onChange: (keys) => setSelectedKeys(keys),
          }}
        />
        <p>已选择: {selectedKeys.join(", ") || "无"}</p>
      </div>
    </div>
  )
}
