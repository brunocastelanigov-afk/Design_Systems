"use client"

import React from "react"
import { StreakCalendar } from "@/components/elevate/features/gamification/streak-calendar"
import { CircularProgress } from "@/components/elevate/ui/circular-progress"
import { BadgeCard } from "@/components/elevate/features/gamification/badge-card"
import { BadgeGallery } from "@/components/elevate/features/gamification/badge-gallery"
import { StatsGrid } from "@/components/elevate/ui/stats-grid"
import { ProgramHero } from "@/components/elevate/ui/program-hero"
import { BadgeUnlockAnimation } from "@/components/elevate/features/gamification/badge-unlock-animation"
import { SectionHeader } from "@/components/elevate/ui/section-header"
import { Button } from "@/components/elevate/ui/button"
import { Trophy, Zap, Target, Star, Flame, Award, Calendar } from "lucide-react"

const dict = {
  gamification: {
    title: "Retention & Rewards",
    subtitle: "A comprehensive gamification engine designed to drive daily engagement through progressive disclosure and visual feedback.",
    sections: {
      progression: "Progress Tracking",
      milestones: "Milestones & Achievements",
      stats: "Performance Analytics",
      hero: "Feature Spotlight",
    },
    labels: {
      streakCalendar: "Streak Continuity",
      circularGoal: "Daily Goal",
      testUnlock: "Trigger Unlock Animation",
    }
  }
}

const mockHistory = [
  { date: new Date(2024, 2, 10), status: "completed" as const },
  { date: new Date(2024, 2, 11), status: "completed" as const },
  { date: new Date(2024, 2, 12), status: "missed" as const },
  { date: new Date(2024, 2, 13), status: "completed" as const },
  { date: new Date(2024, 2, 14), status: "today" as const },
  { date: new Date(2024, 2, 15), status: "future" as const },
  { date: new Date(2024, 2, 16), status: "future" as const },
]

const mockStats = [
  { label: "Current Streak", value: "12 days", change: "3 days", trend: "up" as const, icon: Flame },
  { label: "Total Sessions", value: "148", change: "12%", trend: "up" as const, icon: Target },
  { label: "Completion Rate", value: "94%", change: "2%", trend: "up" as const, icon: Star },
  { label: "Points Earned", value: "24,500", change: "1.2k", trend: "up" as const, icon: Zap },
]

export function GamificationShowcase() {
  const [isUnlockOpen, setIsUnlockOpen] = React.useState(false)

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

  return (
    <div className="space-y-16 py-8 pb-32">
      <section className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-4xl font-bold">{t("gamification.title")}</h1>
        <p className="text-white/60">{t("gamification.subtitle")}</p>
      </section>

      <div className="mx-auto max-w-4xl space-y-16">
        <section>
          <SectionHeader title={t("gamification.sections.hero")} />
          <ProgramHero
            title="Mindful Transformation"
            subtitle="Deep work and intentional living through sound."
            currentDay={12}
            totalDays={21}
            progress={60}
            imageSrc="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=1000"
            onPlay={() => console.log("Play clicked")}
          />
        </section>

        <section>
          <SectionHeader title={t("gamification.sections.progression")} />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h3 className="flex items-center gap-2 text-sm font-medium uppercase text-white/50">
                <Calendar className="h-4 w-4" /> {t("gamification.labels.streakCalendar")}
              </h3>
              <StreakCalendar history={mockHistory} />
            </div>
            <div className="space-y-4">
              <h3 className="flex items-center gap-2 text-sm font-medium uppercase text-white/50">
                <Target className="h-4 w-4" /> {t("gamification.labels.circularGoal")}
              </h3>
              <div className="flex h-[150px] items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <CircularProgress value={75} label="75%" sublabel="Daily Pts" size={100} strokeWidth={6} />
              </div>
            </div>
          </div>
        </section>

        <section>
          <SectionHeader title={t("gamification.sections.stats")} />
          <StatsGrid items={mockStats} />
        </section>

        <section>
          <SectionHeader title={t("gamification.sections.milestones")} />
          <div className="mb-6 flex justify-end">
            <Button variant="outline" size="sm" onClick={() => setIsUnlockOpen(true)}>
              {t("gamification.labels.testUnlock")}
            </Button>
          </div>
          <BadgeGallery>
            <BadgeCard
              name="Morning Lark"
              description="Complete 5 sessions before 8 AM"
              icon={Flame}
              isUnlocked={true}
              unlockedDate={new Date()}
            />
            <BadgeCard
              name="Deep Focus"
              description="30 minutes of uninterrupted session"
              icon={Target}
              isUnlocked={true}
              unlockedDate={new Date()}
            />
            <BadgeCard
              name="Consistency King"
              description="Maintain a 7-day streak"
              icon={Trophy}
              progress={85}
              isUnlocked={false}
            />
            <BadgeCard
              name="Social Butterfly"
              description="Share your progress with friends"
              icon={Zap}
              progress={40}
              isUnlocked={false}
            />
            <BadgeCard
              name="Zen Master"
              description="100 total hours of meditation"
              icon={Award}
              isUnlocked={false}
            />
          </BadgeGallery>
        </section>
      </div>

      <BadgeUnlockAnimation
        isOpen={isUnlockOpen}
        onClose={() => setIsUnlockOpen(false)}
        badge={{
          name: "Design Curator",
          description: "Unlocked for exploring the entire design system.",
          icon: Trophy,
        }}
      />
    </div>
  )
}
