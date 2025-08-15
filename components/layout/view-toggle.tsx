"use client"

import { Button } from "@/components/ui/button"
import { Eye, Code } from "lucide-react"

interface ViewToggleProps {
  activeView: "preview" | "code"
  onViewChange: (view: "preview" | "code") => void
}

export function ViewToggle({ activeView, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-2 p-1 bg-muted rounded-lg w-fit">
      <Button
        variant={activeView === "preview" ? "default" : "ghost"}
        size="sm"
        onClick={() => onViewChange("preview")}
        className="gap-2 cursor-pointer"
      >
        <Eye className="w-4 h-4" />
        Preview
      </Button>
      <Button
        variant={activeView === "code" ? "default" : "ghost"}
        size="sm"
        onClick={() => onViewChange("code")}
        className="gap-2 cursor-pointer"
      >
        <Code className="w-4 h-4" />
        Code
      </Button>
    </div>
  )
}
