"use client"

import { useVirtualizer } from "@tanstack/react-virtual"
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table"
import { useRef, useMemo, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { generateUsers, type User } from "@/lib/data-generator"
import { ArrowUpDown, Search, Filter } from "lucide-react"

export function VirtualizedTable() {
  // Generate 50,000 users - this will be cached after first generation
  const users = useMemo(() => generateUsers(50000), [])

  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState("")

  // Define table columns
  const columns = useMemo<ColumnDef<User>[]>(
    () => [
      {
        accessorKey: "name",
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 font-medium"
          >
            Name
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarImage src={row.original.avatar || "/placeholder.svg"} alt={row.original.name} />
              <AvatarFallback className="text-xs">
                {row.original.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="font-medium truncate">{row.getValue("name")}</div>
              <div className="text-sm text-muted-foreground truncate">{row.original.email}</div>
            </div>
          </div>
        ),
        size: 250,
      },
      {
        accessorKey: "jobTitle",
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 font-medium"
          >
            Job Title
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => (
          <div className="min-w-0">
            <div className="font-medium truncate">{row.getValue("jobTitle")}</div>
            <div className="text-sm text-muted-foreground truncate">{row.original.company}</div>
          </div>
        ),
        size: 200,
      },
      {
        accessorKey: "department",
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 font-medium"
          >
            Department
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => (
          <Badge variant="secondary" className="font-mono text-xs">
            {row.getValue("department")}
          </Badge>
        ),
        size: 120,
      },
      {
        accessorKey: "salary",
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 font-medium"
          >
            Salary
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => {
          const salary = row.getValue("salary") as number
          return (
            <div className="font-mono text-sm">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }).format(salary)}
            </div>
          )
        },
        size: 120,
      },
      {
        accessorKey: "city",
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 font-medium"
          >
            Location
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => (
          <div className="min-w-0">
            <div className="truncate">{row.getValue("city")}</div>
            <div className="text-sm text-muted-foreground truncate">{row.original.country}</div>
          </div>
        ),
        size: 150,
      },
      {
        accessorKey: "isActive",
        header: "Status",
        cell: ({ row }) => (
          <Badge variant={row.getValue("isActive") ? "default" : "secondary"} className="text-xs">
            {row.getValue("isActive") ? "Active" : "Inactive"}
          </Badge>
        ),
        size: 100,
      },
    ],
    [],
  )

  // Create table instance
  const table = useReactTable({
    data: users,
    columns,
    state: {
      sorting,
      globalFilter,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    debugTable: false,
  })

  // Get filtered/sorted rows
  const { rows } = table.getRowModel()

  // Virtualization setup
  const tableContainerRef = useRef<HTMLDivElement>(null)

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: () => 60, // Row height
    overscan: 10,
  })

  return (
    <div className="space-y-4">
      {/* Performance Stats & Controls */}
      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
        <div className="flex items-center gap-4 text-sm">
          <div>
            <span className="font-medium">Total Records:</span>
            <span className="ml-1 text-primary font-mono">{users.length.toLocaleString()}</span>
          </div>
          <div>
            <span className="font-medium">Filtered:</span>
            <span className="ml-1 text-primary font-mono">{rows.length.toLocaleString()}</span>
          </div>
          <div>
            <span className="font-medium">Rendered Rows:</span>
            <span className="ml-1 text-primary font-mono">{rowVirtualizer.getVirtualItems().length}</span>
          </div>
        </div>
        <Badge variant="secondary">@tanstack/react-table + @tanstack/react-virtual</Badge>
      </div>

      {/* Search and Filter Controls */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search all columns..."
            value={globalFilter ?? ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Filter className="w-4 h-4" />
          <span>Global search across all fields</span>
        </div>
      </div>

      {/* Virtualized Table */}
      <div className="border rounded-lg bg-card overflow-hidden">
        {/* Table Header */}
        <div className="border-b bg-muted/50">
          {table.getHeaderGroups().map((headerGroup) => (
            <div key={headerGroup.id} className="flex">
              {headerGroup.headers.map((header) => (
                <div
                  key={header.id}
                  className="flex items-center px-4 py-3 text-left font-medium border-r last:border-r-0"
                  style={{ width: header.getSize() }}
                >
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Virtualized Table Body */}
        <div
          ref={tableContainerRef}
          className="h-[500px] overflow-auto"
          style={{
            contain: "strict",
          }}
        >
          <div
            style={{
              height: `${rowVirtualizer.getTotalSize()}px`,
              width: "100%",
              position: "relative",
            }}
          >
            {rowVirtualizer.getVirtualItems().map((virtualRow) => {
              const row = rows[virtualRow.index]
              return (
                <div
                  key={row.id}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: `${virtualRow.size}px`,
                    transform: `translateY(${virtualRow.start}px)`,
                  }}
                >
                  <div className="flex items-center h-full border-b hover:bg-muted/50 transition-colors">
                    {row.getVisibleCells().map((cell) => (
                      <div
                        key={cell.id}
                        className="flex items-center px-4 py-2 border-r last:border-r-0 min-w-0"
                        style={{ width: cell.column.getSize() }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
