"use client"

import * as React from "react"
import { FoundationShowcase } from "@/components/elevate/showcase/foundation-showcase"
import { BackgroundParticles } from "@/components/elevate/ui/background-particles"
import { TabPills, TabPillItem } from "@/components/elevate/ui/tab-pills"

import { NavigationShowcase } from "@/components/elevate/showcase/navigation-showcase"
import { PlayerShowcase } from "@/components/elevate/showcase/player-showcase"
import { GamificationShowcase } from "@/components/elevate/showcase/gamification-showcase"
import { ContentShowcase } from "@/components/elevate/showcase/content-showcase"
import { LayoutsShowcase } from "@/components/elevate/showcase/layouts-showcase"
import { OnboardingShowcase } from "@/components/elevate/showcase/onboarding-showcase"

export default function Home() {
  const [activeTab, setActiveTab] = React.useState("foundation")
  const [activeSystem, setActiveSystem] = React.useState<"elevate" | "queiroz">("elevate")

  const tabs: TabPillItem[] = [
    { id: "foundation", label: "Foundation" },
    { id: "player", label: "Player" },
    { id: "onboarding", label: "Onboarding" },
    { id: "gamification", label: "Gamification" },
    { id: "navigation", label: "Navigation" },
    { id: "content", label: "Content" },
    { id: "layouts", label: "Layouts" },
  ]

  const systems = [
    { id: "elevate", label: "Elevate DS", class: "" },
    { id: "queiroz", label: "Queiroz CRM", class: "theme-queiroz" }
  ]

  return (
    <main className={`relative min-h-screen overflow-x-hidden pt-12 transition-colors duration-500 bg-background ${activeSystem === 'queiroz' ? 'theme-queiroz' : ''}`}>
      <BackgroundParticles />
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <header className="mb-8 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div className="flex flex-col gap-4">
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-white">
                Silver Bullet <span className="text-primary italic">Catalog</span>
              </h1>
              <p className="mt-2 text-text-secondary">
                Exploring the <span className="font-semibold text-white capitalize">{activeSystem}</span> Design System
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-1 w-fit">
              {systems.map((sys) => (
                <button
                  key={sys.id}
                  onClick={() => setActiveSystem(sys.id as any)}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                    activeSystem === sys.id 
                      ? 'bg-primary text-black shadow-lg' 
                      : 'text-white/40 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {sys.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="no-scrollbar max-w-full overflow-x-auto">
            <TabPills
              tabs={tabs}
              activeTabId={activeTab}
              onTabChange={setActiveTab}
              layoutId="main-nav"
            />
          </div>
        </header>

        <div className="min-h-[60vh]">
          {activeTab === "foundation" && <FoundationShowcase />}
          {activeTab === "player" && <PlayerShowcase />}
          {activeTab === "onboarding" && <OnboardingShowcase />}
          {activeTab === "gamification" && <GamificationShowcase />}
          {activeTab === "navigation" && <NavigationShowcase />}
          {activeTab === "content" && <ContentShowcase />}
          {activeTab === "layouts" && <LayoutsShowcase />}
        </div>
        
        <footer className="mt-20 border-t border-white/10 py-12 text-center">
          <p className="text-sm text-text-tertiary">
            &copy; {new Date().getFullYear()} Silver Bullet. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  )
}
