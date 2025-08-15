"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Grid, Zap, Table, Infinity } from "lucide-react"

interface Example {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  badge: string
}

interface SidebarProps {
  activeExample: string
  onExampleChange: (exampleId: string) => void
}

export function Sidebar({ activeExample, onExampleChange }: SidebarProps) {
  const examples: Example[] = [
    {
      id: "tanstack-cards",
      title: "@tanstack/react-virtual Cards",
      description: "Virtualized card list using TanStack Virtual",
      icon: <Grid className="w-4 h-4" />,
      badge: "Popular",
    },
    {
      id: "react-window-cards",
      title: "react-window Cards",
      description: "Alternative virtualization with react-window",
      icon: <Zap className="w-4 h-4" />,
      badge: "Alternative",
    },
    {
      id: "virtualized-table",
      title: "Virtualized Table",
      description: "Table with fixed columns and virtual scrolling",
      icon: <Table className="w-4 h-4" />,
      badge: "Advanced",
    },
    {
      id: "infinite-scroll",
      title: "Infinite Scroll",
      description: "Load data chunks with Intersection Observer",
      icon: <Infinity className="w-4 h-4" />,
      badge: "Progressive",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Examples</CardTitle>
        <CardDescription>Choose a virtualization technique to explore</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {examples.map((example) => (
          <Button
            key={example.id}
            variant={activeExample === example.id ? "default" : "ghost"}
            className={`w-full justify-start h-auto p-3 cursor-pointer transition-all duration-200 ${
              activeExample === example.id
                ? "bg-primary text-primary-foreground shadow-md border-2 border-primary/20"
                : "hover:bg-muted/50"
            }`}
            onClick={() => onExampleChange(example.id)}
          >
            <div className="flex items-start gap-3 text-left">
              {example.icon}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm truncate">{example.title}</span>
                  <Badge
                    variant={activeExample === example.id ? "outline" : "secondary"}
                    className={`text-xs ${
                      activeExample === example.id ? "border-primary-foreground/20 text-primary-foreground" : ""
                    }`}
                  >
                    {example.badge}
                  </Badge>
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    activeExample === example.id ? "text-primary-foreground/80" : "text-muted-foreground"
                  }`}
                >
                  {example.description}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
