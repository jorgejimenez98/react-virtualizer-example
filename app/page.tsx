"use client"

import { useState } from "react"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { ExampleContent } from "@/components/examples/example-content"
import { generateUsers, generateProducts } from "@/lib/data-generator"

export default function VirtualizationGuide() {
  const [activeExample, setActiveExample] = useState("tanstack-cards")
  const [activeView, setActiveView] = useState<"preview" | "code">("preview")

  const users = generateUsers(50000)
  const products = generateProducts(25000)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Sidebar activeExample={activeExample} onExampleChange={setActiveExample} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeExample} onValueChange={setActiveExample}>
              <TabsContent value="tanstack-cards">
                <ExampleContent
                  activeExample="tanstack-cards"
                  activeView={activeView}
                  onViewChange={setActiveView}
                  usersCount={users.length}
                />
              </TabsContent>

              <TabsContent value="react-window-cards">
                <ExampleContent
                  activeExample="react-window-cards"
                  activeView={activeView}
                  onViewChange={setActiveView}
                  usersCount={users.length}
                />
              </TabsContent>

              <TabsContent value="virtualized-table">
                <ExampleContent
                  activeExample="virtualized-table"
                  activeView={activeView}
                  onViewChange={setActiveView}
                  usersCount={users.length}
                />
              </TabsContent>

              <TabsContent value="infinite-scroll">
                <ExampleContent
                  activeExample="infinite-scroll"
                  activeView={activeView}
                  onViewChange={setActiveView}
                  usersCount={users.length}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
