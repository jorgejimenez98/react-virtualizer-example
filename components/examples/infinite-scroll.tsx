"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { getPaginatedUsers, simulateApiDelay, type User } from "@/lib/data-generator"
import { Building2, Mail, MapPin, Calendar, DollarSign, Loader2, RefreshCw } from "lucide-react"

const ITEMS_PER_PAGE = 20

export function InfiniteScroll() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(0)
  const [error, setError] = useState<string | null>(null)

  // Ref for the loading trigger element
  const loadingRef = useRef<HTMLDivElement>(null)

  // Load more data function
  const loadMoreUsers = useCallback(async () => {
    if (loading || !hasMore) return

    setLoading(true)
    setError(null)

    try {
      // Simulate API delay
      await simulateApiDelay(500)

      const newUsers = getPaginatedUsers(page, ITEMS_PER_PAGE)

      if (newUsers.length === 0) {
        setHasMore(false)
      } else {
        setUsers((prev) => [...prev, ...newUsers])
        setPage((prev) => prev + 1)

        // Check if we've reached the end (50,000 total records)
        if ((page + 1) * ITEMS_PER_PAGE >= 50000) {
          setHasMore(false)
        }
      }
    } catch (err) {
      setError("Failed to load more users. Please try again.")
      console.error(" Error loading users:", err)
    } finally {
      setLoading(false)
    }
  }, [loading, hasMore, page])

  // Intersection Observer setup
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0]
        if (target.isIntersecting && hasMore && !loading) {
          console.log(" Loading more users...")
          loadMoreUsers()
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: "100px", // Start loading 100px before the element comes into view
      },
    )

    const currentRef = loadingRef.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [loadMoreUsers, hasMore, loading])

  // Initial load
  useEffect(() => {
    loadMoreUsers()
  }, []) // Only run once on mount

  const resetData = () => {
    setUsers([])
    setPage(0)
    setHasMore(true)
    setError(null)
    setLoading(false)
  }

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
      {/* Performance Stats & Controls */}
      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
        <div className="flex items-center gap-4 text-sm">
          <div>
            <span className="font-medium">Loaded Records:</span>
            <span className="ml-1 text-primary font-mono">{users.length.toLocaleString()}</span>
          </div>
          <div>
            <span className="font-medium">Page Size:</span>
            <span className="ml-1 text-primary font-mono">{ITEMS_PER_PAGE}</span>
          </div>
          <div>
            <span className="font-medium">Current Page:</span>
            <span className="ml-1 text-primary font-mono">{page}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">Intersection Observer</Badge>
          <Button variant="outline" size="sm" onClick={resetData} className="gap-2 bg-transparent">
            <RefreshCw className="w-4 h-4" />
            Reset
          </Button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {users.map((user, index) => (
          <Card key={`${user.id}-${index}`} className="h-full">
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
              <div className="grid grid-cols-1 gap-3 text-sm">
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
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="truncate">
                    {user.city}, {user.country}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
            <Card key={`skeleton-${index}`} className="h-full">
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <Skeleton className="w-12 h-12 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-2/3" />
                  <Skeleton className="h-3 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-3 w-4/5" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="flex items-center justify-center p-8">
          <div className="text-center">
            <p className="text-destructive mb-4">{error}</p>
            <Button onClick={loadMoreUsers} variant="outline" className="gap-2 bg-transparent">
              <RefreshCw className="w-4 h-4" />
              Try Again
            </Button>
          </div>
        </div>
      )}

      {/* Loading Trigger Element */}
      <div ref={loadingRef} className="flex items-center justify-center p-8">
        {hasMore ? (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading more users...</span>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-muted-foreground mb-2">
              You've reached the end! Loaded all {users.length.toLocaleString()} users.
            </p>
            <Button onClick={resetData} variant="outline" size="sm" className="gap-2 bg-transparent">
              <RefreshCw className="w-4 h-4" />
              Start Over
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
