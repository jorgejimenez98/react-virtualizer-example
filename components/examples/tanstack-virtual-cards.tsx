"use client"

import { useVirtualizer } from "@tanstack/react-virtual"
import { useRef, useMemo } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { generateUsers, type User } from "@/lib/data-generator"
import { Building2, Mail, MapPin, Calendar, DollarSign } from "lucide-react"

export function TanStackVirtualCards() {
  // Generate 50,000 users - this will be cached after first generation
  const users = useMemo(() => generateUsers(50000), [])

  // Ref for the scrollable container
  const parentRef = useRef<HTMLDivElement>(null)

  // Create the virtualizer
  const virtualizer = useVirtualizer({
    count: users.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 200, // Estimated height of each card
    overscan: 5, // Render 5 extra items outside viewport for smooth scrolling
  })

  const formatSalary = (salary: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(salary)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
    }).format(date)
  }

  return (
    <div className="space-y-4">
      {/* Performance Stats */}
      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
        <div className="flex items-center gap-4 text-sm">
          <div>
            <span className="font-medium">Total Records:</span>
            <span className="ml-1 text-primary font-mono">{users.length.toLocaleString()}</span>
          </div>
          <div>
            <span className="font-medium">Rendered Items:</span>
            <span className="ml-1 text-primary font-mono">{virtualizer.getVirtualItems().length}</span>
          </div>
          <div>
            <span className="font-medium">Estimated Size:</span>
            <span className="ml-1 text-primary font-mono">200px</span>
          </div>
        </div>
        <Badge variant="secondary">@tanstack/react-virtual</Badge>
      </div>

      {/* Virtualized Container */}
      <div
        ref={parentRef}
        className="h-[600px] overflow-auto border rounded-lg bg-card"
        style={{
          contain: "strict", // CSS containment for better performance
        }}
      >
        <div
          style={{
            height: `${virtualizer.getTotalSize()}px`,
            width: "100%",
            position: "relative",
          }}
        >
          {virtualizer.getVirtualItems().map((virtualItem) => {
            const user = users[virtualItem.index] as User

            return (
              <div
                key={virtualItem.key}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: `${virtualItem.size}px`,
                  transform: `translateY(${virtualItem.start}px)`,
                }}
              >
                <div className="p-3">
                  <Card className="h-full">
                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-3">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                          <AvatarFallback>
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold truncate">{user.name}</h3>
                            <Badge variant={user.isActive ? "default" : "secondary"} className="text-xs">
                              {user.isActive ? "Active" : "Inactive"}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground truncate">{user.jobTitle}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-muted-foreground" />
                          <span className="truncate">{user.company}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-muted-foreground" />
                          <span className="font-mono">{formatSalary(user.salary)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-muted-foreground" />
                          <span className="truncate">{user.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span>{formatDate(user.joinDate)}</span>
                        </div>
                        <div className="flex items-center gap-2 col-span-2">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span className="truncate">
                            {user.city}, {user.country}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
