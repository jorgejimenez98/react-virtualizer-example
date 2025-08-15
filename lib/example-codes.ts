"use client"

export function getExampleCode(exampleId: string) {
  const codes = {
    "tanstack-cards": {
      title: "TanStack Virtual Implementation",
      description: "Complete implementation of virtualized cards using @tanstack/react-virtual",
      dependencies: ["@tanstack/react-virtual", "react"],
      code: `import { useVirtualizer } from "@tanstack/react-virtual"
import { useRef, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { generateUsers } from "@/lib/data-generator"

export function TanStackVirtualCards() {
  const users = useMemo(() => generateUsers(50000), [])
  const parentRef = useRef<HTMLDivElement>(null)

  const virtualizer = useVirtualizer({
    count: users.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 200,
    overscan: 5,
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {users.length.toLocaleString()} users
        </p>
      </div>
      
      <div
        ref={parentRef}
        className="h-[600px] overflow-auto border rounded-lg"
      >
        <div
          style={{
            height: \`\${virtualizer.getTotalSize()}px\`,
            width: '100%',
            position: 'relative',
          }}
        >
          {virtualizer.getVirtualItems().map((virtualItem) => {
            const user = users[virtualItem.index]
            return (
              <div
                key={virtualItem.key}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: \`\${virtualItem.size}px\`,
                  transform: \`translateY(\${virtualItem.start}px)\`,
                }}
              >
                <Card className="m-2 h-[184px]">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={user.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-2">
                        <div>
                          <h3 className="font-semibold">{user.name}</h3>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">{user.department}</Badge>
                          <Badge variant="outline">{user.role}</Badge>
                        </div>
                        <p className="text-sm">{user.bio}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}`,
    },
    "react-window-cards": {
      title: "React-Window Implementation",
      description: "Complete implementation using react-window with fixed item sizes",
      dependencies: ["react-window", "@types/react-window", "react"],
      code: `import { FixedSizeList as List } from "react-window"
import { useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { generateUsers } from "@/lib/data-generator"

interface ItemData {
  users: User[]
}

interface ListItemProps {
  index: number
  style: React.CSSProperties
  data: ItemData
}

function UserCard({ index, style, data }: ListItemProps) {
  const user = data.users[index]
  
  return (
    <div style={style}>
      <Card className="m-2 h-[184px]">
        <CardContent className="p-4">
          <div className="flex items-start gap-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src={user.avatar || "/placeholder.svg"} />
              <AvatarFallback>
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-2">
              <div>
                <h3 className="font-semibold">{user.name}</h3>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{user.department}</Badge>
                <Badge variant="outline">{user.role}</Badge>
              </div>
              <p className="text-sm">{user.bio}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function ReactWindowCards() {
  const users = useMemo(() => generateUsers(50000), [])
  const itemData = useMemo(() => ({ users }), [users])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {users.length.toLocaleString()} users
        </p>
      </div>
      
      <div className="border rounded-lg">
        <List
          height={600}
          itemCount={users.length}
          itemSize={200}
          itemData={itemData}
          overscanCount={5}
        >
          {UserCard}
        </List>
      </div>
    </div>
  )
}`,
    },
    "virtualized-table": {
      title: "Virtualized Table Implementation",
      description: "Complete implementation combining @tanstack/react-table with @tanstack/react-virtual",
      dependencies: ["@tanstack/react-table", "@tanstack/react-virtual", "react"],
      code: `import { useVirtualizer } from "@tanstack/react-virtual"
import { useReactTable, getCoreRowModel, getSortedRowModel, getFilteredRowModel, flexRender, createColumnHelper } from "@tanstack/react-table"
import { useRef, useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ArrowUpDown } from 'lucide-react'
import { generateUsers } from "@/lib/data-generator"

const columnHelper = createColumnHelper<User>()

export function VirtualizedTable() {
  const users = useMemo(() => generateUsers(50000), [])
  const [sorting, setSorting] = useState([])
  const [globalFilter, setGlobalFilter] = useState("")

  const columns = useMemo(() => [
    columnHelper.accessor('name', {
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-8 px-2"
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: info => info.getValue(),
      size: 200,
    }),
    columnHelper.accessor('email', {
      header: 'Email',
      cell: info => info.getValue(),
      size: 250,
    }),
    columnHelper.accessor('department', {
      header: 'Department',
      cell: info => info.getValue(),
      size: 150,
    }),
    columnHelper.accessor('role', {
      header: 'Role',
      cell: info => info.getValue(),
      size: 150,
    }),
    columnHelper.accessor('salary', {
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-8 px-2"
        >
          Salary
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: info => \`$\${info.getValue().toLocaleString()}\`,
      size: 120,
    }),
  ], [])

  const table = useReactTable({
    data: users,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  })

  const { rows } = table.getRowModel()
  const tableContainerRef = useRef(null)

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: () => 60,
    overscan: 10,
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Input
          placeholder="Search all columns..."
          value={globalFilter ?? ""}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="max-w-sm"
        />
        <p className="text-sm text-muted-foreground">
          {rows.length.toLocaleString()} of {users.length.toLocaleString()} users
        </p>
      </div>

      <div className="border rounded-lg">
        {/* Fixed Header */}
        <div className="border-b bg-muted/50">
          {table.getHeaderGroups().map(headerGroup => (
            <div key={headerGroup.id} className="flex">
              {headerGroup.headers.map(header => (
                <div
                  key={header.id}
                  className="px-4 py-3 text-left font-medium"
                  style={{ width: header.getSize() }}
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Virtualized Rows */}
        <div
          ref={tableContainerRef}
          className="h-[500px] overflow-auto"
        >
          <div
            style={{
              height: \`\${rowVirtualizer.getTotalSize()}px\`,
              width: '100%',
              position: 'relative',
            }}
          >
            {rowVirtualizer.getVirtualItems().map((virtualRow) => {
              const row = rows[virtualRow.index]
              return (
                <div
                  key={row.id}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: \`\${virtualRow.size}px\`,
                    transform: \`translateY(\${virtualRow.start}px)\`,
                  }}
                  className="flex items-center border-b hover:bg-muted/50"
                >
                  {row.getVisibleCells().map(cell => (
                    <div
                      key={cell.id}
                      className="px-4 py-2"
                      style={{ width: cell.column.getSize() }}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}`,
    },
    "infinite-scroll": {
      title: "Infinite Scroll Implementation",
      description: "Complete implementation using Intersection Observer API for progressive loading",
      dependencies: ["react"],
      code: `import { useState, useEffect, useRef, useCallback } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Loader2, AlertCircle } from 'lucide-react'
import { getPaginatedUsers, simulateApiDelay } from "@/lib/data-generator"

const ITEMS_PER_PAGE = 20

export function InfiniteScroll() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(0)
  const loadingRef = useRef(null)

  const loadMoreUsers = useCallback(async () => {
    if (loading || !hasMore) return

    setLoading(true)
    setError(null)
    
    try {
      await simulateApiDelay(500)
      const newUsers = getPaginatedUsers(page, ITEMS_PER_PAGE)
      
      if (newUsers.length === 0) {
        setHasMore(false)
      } else {
        setUsers(prev => [...prev, ...newUsers])
        setPage(prev => prev + 1)
      }
    } catch (err) {
      setError("Failed to load users. Please try again.")
      console.error("Error loading users:", err)
    } finally {
      setLoading(false)
    }
  }, [loading, hasMore, page])

  // Initial load
  useEffect(() => {
    loadMoreUsers()
  }, [])

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMoreUsers()
        }
      },
      { threshold: 0.1, rootMargin: "100px" }
    )

    if (loadingRef.current) {
      observer.observe(loadingRef.current)
    }

    return () => observer.disconnect()
  }, [loadMoreUsers, hasMore, loading])

  const retryLoad = () => {
    setError(null)
    loadMoreUsers()
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Loaded {users.length.toLocaleString()} users
        </p>
      </div>

      <div className="space-y-4 max-h-[600px] overflow-auto border rounded-lg p-4">
        {users.map((user, index) => (
          <Card key={\`\${user.id}-\${index}\`}>
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} />
                  <AvatarFallback>
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <div>
                    <h3 className="font-semibold">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{user.department}</Badge>
                    <Badge variant="outline">{user.role}</Badge>
                  </div>
                  <p className="text-sm">{user.bio}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Loading/Error States */}
        <div ref={loadingRef} className="flex justify-center py-4">
          {loading && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Loading more users...</span>
            </div>
          )}
          
          {error && (
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 text-destructive">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
              <Button variant="outline" size="sm" onClick={retryLoad}>
                Try Again
              </Button>
            </div>
          )}
          
          {!hasMore && !loading && (
            <p className="text-muted-foreground">No more users to load</p>
          )}
        </div>
      </div>
    </div>
  )
}`,
    },
  }

  return codes[exampleId as keyof typeof codes] || codes["tanstack-cards"]
}
