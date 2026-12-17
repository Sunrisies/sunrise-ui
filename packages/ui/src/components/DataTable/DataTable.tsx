import * as React from "react"
import { cn } from "@/utils/utils"
import {
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/Table/Table"
import { CustomPagination } from "@/components/Pagination/Pagination"
import { Checkbox } from "@/components/Checkbox/Checkbox"

// 列定义接口
export interface Column<T = any> {
  key: string
  title: string
  dataIndex?: string
  render?: (value: any, record: T, index: number) => React.ReactNode
  width?: string | number
  align?: "left" | "center" | "right"
  className?: string
  /** 是否支持点击表头排序 */
  sortable?: boolean
  /** 自定义排序比较函数（升序） */
  sorter?: (a: T, b: T) => number
  /** 是否支持列筛选 */
  filterable?: boolean
  /** 自定义筛选函数 */
  filterFn?: (value: any, record: T, filterValue: string) => boolean
}

/** 表格排序状态 */
export interface DataTableSortOrder {
  key: string
  order: "asc" | "desc"
}

/** 表格行选择配置 */
export interface DataTableRowSelection<T = any> {
  /** 受控的已选行 key */
  selectedRowKeys?: string[]
  /** 非受控默认选中的行 key */
  defaultSelectedRowKeys?: string[]
  /** 选中项变化回调 */
  onChange?: (selectedRowKeys: string[], selectedRows: T[]) => void
  /** 返回行的 Checkbox 配置 */
  getCheckboxProps?: (record: T) => { disabled?: boolean }
}

// 数据表格属性接口
export interface DataTableProps<T = any> {
  // 数据相关
  dataSource: T[]
  columns: Column<T>[]

  // 分页相关
  pagination?: {
    current: number
    pageSize: number
    total: number
    onChange: (page: number, pageSize: number) => void
    showSizeChanger?: boolean
    pageSizeOptions?: number[]
    showTotal?: boolean
    simple?: boolean
  }

  // 样式相关
  className?: string
  tableClassName?: string
  paginationClassName?: string

  // 排序 / 筛选
  /** 受控排序状态 */
  sortOrder?: DataTableSortOrder | null
  /** 排序状态变化回调 */
  onSortChange?: (sortOrder: DataTableSortOrder | null) => void
  /** 受控筛选条件，key 为列 key */
  filters?: Record<string, string>
  /** 筛选条件变化回调 */
  onFiltersChange?: (filters: Record<string, string>) => void

  // 行选择
  /** 行选择配置 */
  rowSelection?: DataTableRowSelection<T>

  // 其他
  loading?: boolean
  emptyText?: React.ReactNode
  rowKey?: string | ((record: T) => string)
  onRow?: (record: T, index: number) => React.HTMLAttributes<HTMLTableRowElement>
  scroll?: { x?: number | string; y?: number | string }
}

// 获取行键值
const getRowKey = <T,>(record: T, index: number, rowKey?: string | ((record: T) => string)): string => {
  if (typeof rowKey === "function") {
    return rowKey(record)
  }
  if (typeof rowKey === "string" && record[rowKey as keyof T]) {
    return String(record[rowKey as keyof T])
  }
  return `row-${index}`
}

// 获取单元格对齐方式
const getAlignClass = (align?: "left" | "center" | "right") => {
  switch (align) {
    case "center":
      return "text-center"
    case "right":
      return "text-right"
    default:
      return "text-left"
  }
}

// 获取单元格值
const getCellValue = <T,>(column: Column<T>, record: T): any =>
  column.dataIndex ? record[column.dataIndex as keyof T] : record

// 默认比较函数
const compareValues = (a: any, b: any): number => {
  if (a === b) return 0
  if (a === null || a === undefined) return -1
  if (b === null || b === undefined) return 1
  if (typeof a === "number" && typeof b === "number") return a - b
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime()
  return String(a).localeCompare(String(b))
}

// 数据表格组件
export function DataTable<T extends Record<string, any>>({
  dataSource,
  columns,
  pagination,
  className,
  tableClassName,
  paginationClassName,
  sortOrder,
  onSortChange,
  filters,
  onFiltersChange,
  rowSelection,
  loading = false,
  emptyText = "暂无数据",
  rowKey,
  onRow,
  scroll,
}: DataTableProps<T>) {
  const [internalSortOrder, setInternalSortOrder] = React.useState<DataTableSortOrder | null>(null)
  const [internalFilters, setInternalFilters] = React.useState<Record<string, string>>({})
  const [internalSelectedKeys, setInternalSelectedKeys] = React.useState<string[]>(
    () => rowSelection?.defaultSelectedRowKeys ?? []
  )

  const currentSortOrder = sortOrder !== undefined ? sortOrder : internalSortOrder
  const currentFilters = filters !== undefined ? filters : internalFilters
  const selectedKeys =
    rowSelection?.selectedRowKeys !== undefined
      ? rowSelection.selectedRowKeys
      : internalSelectedKeys

  const filteredData = React.useMemo(() => {
    const activeFilters = Object.entries(currentFilters).filter(([, value]) => value.trim() !== "")
    if (activeFilters.length === 0) return dataSource

    return dataSource.filter((record) =>
      activeFilters.every(([columnKey, filterValue]) => {
        const column = columns.find((item) => item.key === columnKey)
        if (!column) return true
        const rawValue = getCellValue(column, record)
        if (column.filterFn) {
          return column.filterFn(rawValue, record, filterValue)
        }
        return String(rawValue ?? "")
          .toLowerCase()
          .includes(filterValue.toLowerCase())
      })
    )
  }, [dataSource, columns, currentFilters])

  const sortedData = React.useMemo(() => {
    if (!currentSortOrder) return filteredData
    const column = columns.find((item) => item.key === currentSortOrder.key)
    if (!column) return filteredData
    const factor = currentSortOrder.order === "desc" ? -1 : 1
    return [...filteredData].sort((a, b) => {
      if (column.sorter) {
        return column.sorter(a, b) * factor
      }
      return compareValues(getCellValue(column, a), getCellValue(column, b)) * factor
    })
  }, [filteredData, columns, currentSortOrder])

  const rowSelectionEnabled = Boolean(rowSelection)
  const totalColumns = columns.length + (rowSelectionEnabled ? 1 : 0)
  const selectedKeySet = new Set(selectedKeys)

  const processedRows = sortedData.map((record, index) => {
    const key = getRowKey(record, index, rowKey)
    const disabled = rowSelection?.getCheckboxProps?.(record)?.disabled ?? false
    return { record, key, disabled }
  })
  const paginatedRows = pagination
    ? processedRows.slice(
        (pagination.current - 1) * pagination.pageSize,
        pagination.current * pagination.pageSize
      )
    : processedRows
  const selectableRows = processedRows.filter((item) => !item.disabled)
  const allSelected =
    selectableRows.length > 0 && selectableRows.every((item) => selectedKeySet.has(item.key))
  const someSelected = selectableRows.some((item) => selectedKeySet.has(item.key))

  const emitSelectionChange = (nextKeys: string[]) => {
    if (rowSelection?.selectedRowKeys === undefined) {
      setInternalSelectedKeys(nextKeys)
    }
    if (rowSelection?.onChange) {
      const selectedRows = dataSource.filter((record, index) =>
        nextKeys.includes(getRowKey(record, index, rowKey))
      )
      rowSelection.onChange(nextKeys, selectedRows)
    }
  }

  const handleSelectAll = (checked: boolean) => {
    const nextKeys = new Set(selectedKeys)
    for (const item of selectableRows) {
      if (checked) {
        nextKeys.add(item.key)
      } else {
        nextKeys.delete(item.key)
      }
    }
    emitSelectionChange(Array.from(nextKeys))
  }

  const handleSelectRow = (key: string, checked: boolean) => {
    const nextKeys = new Set(selectedKeys)
    if (checked) {
      nextKeys.add(key)
    } else {
      nextKeys.delete(key)
    }
    emitSelectionChange(Array.from(nextKeys))
  }

  const handleSort = (column: Column<T>) => {
    if (!column.sortable) return
    let nextSortOrder: DataTableSortOrder | null
    if (currentSortOrder?.key === column.key) {
      nextSortOrder =
        currentSortOrder.order === "asc"
          ? { key: column.key, order: "desc" }
          : null
    } else {
      nextSortOrder = { key: column.key, order: "asc" }
    }
    if (sortOrder === undefined) {
      setInternalSortOrder(nextSortOrder)
    }
    onSortChange?.(nextSortOrder)
  }

  const handleFilterChange = (columnKey: string, value: string) => {
    const nextFilters = { ...currentFilters, [columnKey]: value }
    if (filters === undefined) {
      setInternalFilters(nextFilters)
    }
    onFiltersChange?.(nextFilters)
  }

  // 渲染表格内容
  const renderTable = () => {
    if (loading) {
      return (
        <TableBody>
          <TableRow>
            <TableCell colSpan={totalColumns} className="h-24 text-center">
              加载中...
            </TableCell>
          </TableRow>
        </TableBody>
      )
    }

    if (paginatedRows.length === 0) {
      return (
        <TableBody>
          <TableRow>
            <TableCell colSpan={totalColumns} className="h-24 text-center">
              {emptyText}
            </TableCell>
          </TableRow>
        </TableBody>
      )
    }

    return (
      <TableBody>
        {paginatedRows.map(({ record, key, disabled }, index) => {
          const rowProps = onRow ? onRow(record, index) : {}

          return (
            <TableRow key={key} {...rowProps}>
              {rowSelectionEnabled && (
                <TableCell className="w-10">
                  <Checkbox
                    aria-label={`选择 ${key}`}
                    checked={selectedKeySet.has(key)}
                    disabled={disabled}
                    onChange={(event) => handleSelectRow(key, event.target.checked)}
                  />
                </TableCell>
              )}
              {columns.map((column) => {
                const value = column.dataIndex ? record[column.dataIndex] : record
                const content = column.render
                  ? column.render(value, record, index)
                  : value

                return (
                  <TableCell
                    key={column.key}
                    className={cn(
                      getAlignClass(column.align),
                      column.className
                    )}
                    style={{ width: column.width }}
                  >
                    {content}
                  </TableCell>
                )
              })}
            </TableRow>
          )
        })}
      </TableBody>
    )
  }

  const hasFilterableColumns = columns.some((column) => column.filterable)

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "relative overflow-auto rounded-lg border border-gray-200",
          tableClassName
        )}
        style={scroll ? { overflowX: scroll.x ? "auto" : undefined, overflowY: scroll.y ? "auto" : undefined, maxWidth: scroll.x, maxHeight: scroll.y } : undefined}
      >
        <table className="w-full caption-bottom text-sm border-collapse">
          {columns.length > 0 && (
            <TableHeader>
              <TableRow>
                {rowSelectionEnabled && (
                  <TableHead className="w-10">
                    <Checkbox
                      aria-label="全选"
                      checked={allSelected}
                      indeterminate={!allSelected && someSelected}
                      disabled={selectableRows.length === 0}
                      onChange={(event) => handleSelectAll(event.target.checked)}
                    />
                  </TableHead>
                )}
                {columns.map((column) => {
                  const isSorted = currentSortOrder?.key === column.key
                  const ariaSort = column.sortable
                    ? isSorted
                      ? currentSortOrder.order === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                    : undefined
                  return (
                    <TableHead
                      key={column.key}
                      aria-sort={ariaSort}
                      className={cn(
                        getAlignClass(column.align),
                        column.className
                      )}
                      style={{ width: column.width }}
                    >
                      {column.sortable ? (
                        <button
                          type="button"
                          onClick={() => handleSort(column)}
                          className="inline-flex items-center gap-1 font-medium hover:text-gray-900"
                        >
                          {column.title}
                          <span aria-hidden="true" className="text-xs text-gray-400">
                            {isSorted ? (currentSortOrder.order === "asc" ? "↑" : "↓") : "↕"}
                          </span>
                        </button>
                      ) : (
                        column.title
                      )}
                    </TableHead>
                  )
                })}
              </TableRow>
              {hasFilterableColumns && (
                <TableRow>
                  {rowSelectionEnabled && <TableHead className="w-10" />}
                  {columns.map((column) => (
                    <TableHead key={`${column.key}-filter`}>
                      {column.filterable ? (
                        <input
                          type="text"
                          aria-label={`筛选${column.title}`}
                          placeholder={`筛选${column.title}`}
                          value={currentFilters[column.key] ?? ""}
                          onChange={(event) => handleFilterChange(column.key, event.target.value)}
                          className="h-8 w-full rounded-md border border-gray-300 px-2 text-xs font-normal focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                        />
                      ) : null}
                    </TableHead>
                  ))}
                </TableRow>
              )}
            </TableHeader>
          )}
          {renderTable()}
        </table>
      </div>

      {pagination && (
        <div className={cn("mt-4 flex justify-end", paginationClassName)}>
          <CustomPagination
            currentPage={pagination.current}
            totalPages={Math.ceil(pagination.total / pagination.pageSize)}
            onPageChange={(page) => pagination.onChange(page, pagination.pageSize)}
          />
        </div>
      )}
    </div>
  )
}

// 默认导出
export default DataTable
