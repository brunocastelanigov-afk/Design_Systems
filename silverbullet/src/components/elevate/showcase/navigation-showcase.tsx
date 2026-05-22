"use client"

import React, { useState } from "react"
import { HeaderHome } from "@/components/elevate/ui/header-home"
import { HeaderPage } from "@/components/elevate/ui/header-page"
import { TabPills, TabPillItem } from "@/components/elevate/ui/tab-pills"
import { BottomNav } from "@/components/elevate/ui/bottom-nav"
import { Bell } from "lucide-react"

const dict = {
  navigation: {
    title: "Navigation & Interaction",
    subtitle: "Premium headers, bottom navigation, and tab systems designed for seamless flow and immersion.",
    sections: {
      headerHome: "Home Header",
      headerHomeDesc: "A contextual header for the main dashboard featuring a personalized greeting and streak counter.",
      headerPage: "Page Header",
      headerPageDesc: "A clean header for secondary pages with back navigation and optional actions.",
      tabPills: "Tab Pills",
      tabPillsDesc: "A fluid, spring-animated tab system for switching between content categories.",
      bottomNav: "Bottom Navigation",
      bottomNavDesc: "The core mobile navigation with a glow effect and sliding indicator.",
    },
    labels: {
      all: "All",
      favorites: "Favorites",
      recent: "Recent",
      popular: "Popular",
      trending: "Trending",
      editProfile: "Edit Profile",
      notifications: "Notifications",
      goodMorning: "Good Morning",
      contentForTab: "Active Tab Content",
    }
  }
}

export function NavigationShowcase() {
  const [activeTab, setActiveTab] = useState("all")
  
  const t = (path: string): string => {
    const keys = path.split('.')
    let result: any = dict
    for (const key of keys) {
      if (result && typeof result === 'object' && key in result) {
        result = result[key]
      } else {
        return path
      }
    }
    return typeof result === 'string' ? result : path
  }

  const tabs: TabPillItem[] = [
    { id: "all", label: t("navigation.labels.all") },
    { id: "favorites", label: t("navigation.labels.favorites") },
    { id: "recent", label: t("navigation.labels.recent") },
    { id: "popular", label: t("navigation.labels.popular") },
    { id: "trending", label: t("navigation.labels.trending") },
  ]

  return (
    <div className="space-y-12 py-8 pb-32">
      <div className="space-y-4">
        <h1 className="font-display text-3xl font-bold">{t("navigation.title")}</h1>
        <p className="text-text-secondary">{t("navigation.subtitle")}</p>
      </div>

      {/* Header Home Demo */}
      <section className="relative space-y-4 overflow-hidden rounded-xl border border-white/10 p-6">
        <h2 className="text-xl font-semibold text-primary">
          {t("navigation.sections.headerHome")}
        </h2>
        <p className="text-sm text-text-secondary">{t("navigation.sections.headerHomeDesc")}</p>

        <div className="relative h-40 overflow-hidden rounded-lg border border-white/5 bg-gradient-to-br from-purple-900/20 to-black">
          <HeaderHome className="absolute" onSettingsClick={() => alert("Settings clicked")} />
          <div className="space-y-1 px-6 pt-24">
            <p className="text-xs uppercase tracking-widest text-text-secondary">
              {t("navigation.labels.goodMorning")},
            </p>
            <h3 className="font-display text-2xl font-bold text-white">User</h3>
          </div>
        </div>
      </section>

      {/* Header Page Demo */}
      <section className="space-y-4 rounded-xl border border-white/10 p-6">
        <h2 className="text-xl font-semibold text-primary">
          {t("navigation.sections.headerPage")}
        </h2>
        <p className="text-sm text-text-secondary">{t("navigation.sections.headerPageDesc")}</p>

        <div className="relative h-32 overflow-hidden rounded-lg border border-white/5 bg-zinc-900">
          <div className="absolute inset-x-0 top-0">
            <HeaderPage title={t("navigation.labels.editProfile")} onBack={() => alert("Back")} />
          </div>
        </div>

        <div className="relative h-32 overflow-hidden rounded-lg border border-white/5 bg-zinc-900">
          <div className="absolute inset-x-0 top-0">
            <HeaderPage
              title={t("navigation.labels.notifications")}
              rightAction={
                <button className="text-white/70">
                  <Bell className="h-5 w-5" />
                </button>
              }
              onBack={() => alert("Back")}
            />
          </div>
        </div>
      </section>

      {/* Tabs Demo */}
      <section className="space-y-4 rounded-xl border border-white/10 p-6">
        <h2 className="text-xl font-semibold text-primary">{t("navigation.sections.tabPills")}</h2>
        <p className="text-sm text-text-secondary">{t("navigation.sections.tabPillsDesc")}</p>

        <div className="rounded-lg border border-white/5 bg-zinc-900/50 py-4">
          <TabPills
            tabs={tabs}
            activeTabId={activeTab}
            onTabChange={setActiveTab}
            layoutId="nav-showcase-tabs"
          />
        </div>

        <div className="rounded-lg border border-white/5 bg-zinc-900/50 p-4 text-center text-sm text-text-secondary">
          {t("navigation.labels.contentForTab")}:{" "}
          <span className="font-bold text-primary">
            {tabs.find((t) => t.id === activeTab)?.label}
          </span>
        </div>
      </section>

      {/* Bottom Nav Demo */}
      <section className="space-y-4 rounded-xl border border-white/10 p-6">
        <h2 className="text-xl font-semibold text-primary">{t("navigation.sections.bottomNav")}</h2>
        <p className="text-sm text-text-secondary">{t("navigation.sections.bottomNavDesc")}</p>

        <div className="relative h-64 overflow-hidden rounded-lg border border-white/5 bg-zinc-900">
          <div className="absolute inset-x-0 bottom-0">
            <BottomNav />
          </div>
        </div>
      </section>
    </div>
  )
}
