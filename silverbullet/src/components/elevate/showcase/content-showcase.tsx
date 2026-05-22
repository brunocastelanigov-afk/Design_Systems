"use client"

import React from "react"
import { DailyCard } from "@/components/elevate/ui/daily-card"
import { ContentCard } from "@/components/elevate/ui/content-card"
import { PromoBanner } from "@/components/elevate/features/monetization/promo-banner"
import { SectionHeader } from "@/components/elevate/ui/section-header"
import { Sparkles, Trophy, Zap } from "lucide-react"

const dict = {
  content: {
    title: "Discovery & Curation",
    subtitle: "Adaptive card layouts designed for high-density content discovery, featuring progressive image loading and interactive depth.",
    sections: {
      highlights: "Dynamic Highlights",
      discovery: "Content Discovery",
      monetization: "Strategic Monetization",
    },
    labels: {
      dailyRecommendation: "Daily Intelligence",
      verticalFeed: "Standard Vertical Grid",
      horizontalStack: "Compact Horizontal Feed",
    }
  }
}

export function ContentShowcase() {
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
        <h1 className="mb-2 text-4xl font-bold">{t("content.title")}</h1>
        <p className="text-white/60">{t("content.subtitle")}</p>
      </section>

      <div className="mx-auto max-w-4xl space-y-16">
        <section>
          <SectionHeader title={t("content.sections.highlights")} subtitle={t("content.labels.dailyRecommendation")} />
          <DailyCard
            date="MAR 16"
            title="The Infinite Mindset"
            author="Dr. Julian Vayne"
            backgroundImage="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1000"
            usersCount={24500}
            onPlay={() => console.log("Playing daily session")}
          />
        </section>

        <section>
          <SectionHeader title={t("content.sections.monetization")} />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <PromoBanner
              title="Unlock Full Potential"
              description="Access 500+ premium neural sessions and personalized plans."
              ctaText="Go Pro"
              icon={Sparkles}
            />
            <PromoBanner
              title="Limited Offer"
              description="Invite 3 friends and get 1 month of Elevate Premium free."
              ctaText="Share Now"
              icon={Zap}
            />
          </div>
        </section>

        <section>
          <SectionHeader title={t("content.sections.discovery")} subtitle={t("content.labels.verticalFeed")} />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <ContentCard
              title="Quantum Sleep"
              subtitle="Deep delta wave induction for restorative rest."
              author="Neural Labs"
              image="https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=600"
              duration="15 min"
              frequencyHz={4.5}
              isFavorite={true}
              usersCount={12000}
            />
            <ContentCard
              title="Peak Flow"
              subtitle="Optimized alpha-theta crossover for creative work."
              author="Focus Academy"
              image="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=600"
              duration="45 min"
              frequencyHz={10}
              usersCount={8500}
            />
            <ContentCard
              title="Crystal Clarity"
              subtitle="High frequency gamma stimulation for cognition."
              author="Cognitive Edge"
              image="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=600"
              duration="10 min"
              frequencyHz={40}
              isLocked={true}
            />
          </div>
        </section>

        <section>
          <SectionHeader title={t("content.labels.horizontalStack")} />
          <div className="space-y-3">
            <ContentCard
              variant="horizontal"
              title="Breathwork Fundamentals"
              author="Soma Breath"
              image="https://images.unsplash.com/photo-1545208393-216c7addb001?auto=format&fit=crop&q=80&w=300"
              duration="8 min"
              usersCount={3200}
            />
            <ContentCard
              variant="horizontal"
              title="Manifestation Protocol"
              author="Vibrational Alchemist"
              image="https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=300"
              duration="20 min"
              usersCount={15400}
            />
          </div>
        </section>
      </div>
    </div>
  )
}
