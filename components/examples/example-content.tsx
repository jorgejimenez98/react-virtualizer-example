import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TanStackVirtualCards } from "@/components/examples/tanstack-virtual-cards"
import { ReactWindowCards } from "@/components/examples/react-window-cards"
import { VirtualizedTable } from "@/components/examples/virtualized-table"
import { InfiniteScroll } from "@/components/examples/infinite-scroll"
import { CodePanel } from "@/components/examples/code-panel"
import { ViewToggle } from "@/components/layout/view-toggle"
import { getExampleCode } from "@/lib/example-codes"

interface ExampleContentProps {
  activeExample: string
  activeView: "preview" | "code"
  onViewChange: (view: "preview" | "code") => void
  usersCount: number
}

export function ExampleContent({ activeExample, activeView, onViewChange, usersCount }: ExampleContentProps) {
  const renderPreview = () => {
    switch (activeExample) {
      case "tanstack-cards":
        return (
          <Card>
            <CardHeader>
              <CardTitle>@tanstack/react-virtual Cards</CardTitle>
              <CardDescription>
                Efficiently render {usersCount.toLocaleString()} user cards with smooth scrolling performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TanStackVirtualCards />
            </CardContent>
          </Card>
        )
      case "react-window-cards":
        return (
          <Card>
            <CardHeader>
              <CardTitle>react-window Cards</CardTitle>
              <CardDescription>
                Alternative virtualization approach with smaller bundle size and simpler API
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ReactWindowCards />
            </CardContent>
          </Card>
        )
      case "virtualized-table":
        return (
          <Card>
            <CardHeader>
              <CardTitle>Virtualized Table</CardTitle>
              <CardDescription>
                Advanced table with sorting, filtering, and virtualization for {usersCount.toLocaleString()}+ records
              </CardDescription>
            </CardHeader>
            <CardContent>
              <VirtualizedTable />
            </CardContent>
          </Card>
        )
      case "infinite-scroll":
        return (
          <Card>
            <CardHeader>
              <CardTitle>Infinite Scroll</CardTitle>
              <CardDescription>
                Progressive loading with Intersection Observer API for natural browsing experience
              </CardDescription>
            </CardHeader>
            <CardContent>
              <InfiniteScroll />
            </CardContent>
          </Card>
        )
      default:
        return null
    }
  }

  const renderCode = () => {
    const { code, title, description, dependencies } = getExampleCode(activeExample)
    return <CodePanel title={title} description={description} code={code} dependencies={dependencies} />
  }

  return (
    <div className="space-y-4">
      <ViewToggle activeView={activeView} onViewChange={onViewChange} />
      {activeView === "preview" ? renderPreview() : renderCode()}
    </div>
  )
}
