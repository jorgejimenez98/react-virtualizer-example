"use client"

import type React from "react"

import { FixedSizeList as List } from "react-window"
import { useMemo } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { generateUsers, type User } from "@/lib/data-generator"
import { Building2, Mail, MapPin, Calendar, DollarSign } from "lucide-react"

interface ItemData {
  users: User[]
}

interface ListItemProps {
  index: number
  style: React.CSSProperties
  data: ItemData
}

// Individual card component for react-window
function UserCard({ index, style, data }: ListItemProps) {
  const user = data.users[index]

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
    <div style={style}>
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
}

export function ReactWindowCards() {
  // Generate 50,000 users - this will be cached after first generation
  const users = useMemo(() => generateUsers(50000), [])

  // Item data to pass to the List component
  const itemData: ItemData = useMemo(() => ({ users }), [users])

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
            <span className="font-medium">Item Height:</span>
            <span className="ml-1 text-primary font-mono">200px</span>
          </div>
          <div>
            <span className="font-medium">Overscan:</span>
            <span className="ml-1 text-primary font-mono">5 items</span>
          </div>
        </div>
        <Badge variant="secondary">react-window</Badge>
      </div>

      {/* React-Window List Container */}
      <div className="border rounded-lg bg-card overflow-hidden">
        <List
          height={600} // Fixed height for the scrollable area
          itemCount={users.length}
          itemSize={200} // Fixed height for each item
          itemData={itemData}
          overscanCount={5} // Number of items to render outside visible area
          className="scrollbar-thin scrollbar-thumb-muted-foreground/20 scrollbar-track-transparent"
        >
          {UserCard}
        </List>
      </div>
    </div>
  )
}
