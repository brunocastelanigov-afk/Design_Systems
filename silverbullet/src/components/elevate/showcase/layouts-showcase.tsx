"use client"

import React from "react"
import { Heading } from "@/components/elevate/ui/heading"
import { Text } from "@/components/elevate/ui/text"
import { Button } from "@/components/elevate/ui/button"
import { ScrollView } from "@/components/elevate/ui/scroll-view"
import { CarouselSection } from "@/components/elevate/ui/carousel-section"
import { GridSection } from "@/components/elevate/ui/grid-section"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/elevate/ui/modal"
import { SelectionCard } from "@/components/elevate/ui/selection-card"
import { Sun } from "lucide-react"

const dict = {
  layouts: {
    title: "Structure & Flow",
    subtitle: "The anatomical foundation of the application, defining how components are organized and how users navigate between states.",
    sections: {
      modal: "Overlays & Context",
      modalDesc: "Non-disruptive modals for secondary flows and complex configurations.",
      scrollView: "Fluid Navigation",
      scrollViewDesc: "Smooth scrolling surfaces with snap points and inertial physics.",
      carousel: "Horizontal Discoverability",
      carouselDesc: "High-density horizontal carousels for category browsing.",
      grid: "Responsive Grids",
      gridDesc: "Adaptive grid systems for cross-platform scalability.",
    },
    demo: {
      item: "Demo Item",
      openModal: "Trigger Presentation Modal",
      modalTitle: "System Configuration",
      modalBody: "Review and adjust your current experience parameters.",
      modalContent: "This modal demonstrates the standard architectural overlay pattern used throughout the app.",
      cancel: "Discard",
      confirm: "Apply Changes",
      recentActivity: "Recent Sessions",
      latestProgress: "Your latest journey highlights",
      columnGrid3: "Three-Column Adaptive Grid",
      columnGrid2: "Two-Column High-Density Grid",
    }
  }
}

export function LayoutsShowcase() {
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

  const items = Array.from({ length: 10 }).map((_, i) => ({
    id: i,
    title: `${t("layouts.demo.item")} ${i + 1}`,
    desc: "Description here",
  }))

  return (
    <div className="space-y-16 py-8 pb-32">
      <div className="mx-auto max-w-4xl space-y-4">
        <Heading variant="display-md">{t("layouts.title")}</Heading>
        <Text variant="body-lg" className="text-white/60">
          {t("layouts.subtitle")}
        </Text>
      </div>

      <div className="mx-auto max-w-4xl space-y-16">
        <section className="space-y-4 border-b border-white/10 pb-8">
          <Heading variant="h2">{t("layouts.sections.modal")}</Heading>
          <Text className="mb-4 text-white/60">{t("layouts.sections.modalDesc")}</Text>

          <Dialog>
            <DialogTrigger asChild>
              <Button>{t("layouts.demo.openModal")}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("layouts.demo.modalTitle")}</DialogTitle>
                <DialogDescription>{t("layouts.demo.modalBody")}</DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <Text>{t("layouts.demo.modalContent")}</Text>
              </div>
              <DialogFooter>
                <Button variant="outline">{t("layouts.demo.cancel")}</Button>
                <DialogTrigger asChild>
                  <Button>{t("layouts.demo.confirm")}</Button>
                </DialogTrigger>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </section>

        <section className="space-y-4 border-b border-white/10 pb-8">
          <Heading variant="h2">{t("layouts.sections.scrollView")}</Heading>
          <Text className="text-white/60">{t("layouts.sections.scrollViewDesc")}</Text>

          <ScrollView orientation="horizontal" snap="mandatory" className="gap-4 pb-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex h-[120px] min-w-[200px] snap-center items-center justify-center rounded-xl border border-white/5 bg-white/5 p-4"
              >
                <Text>{item.title}</Text>
              </div>
            ))}
          </ScrollView>
        </section>

        <section className="space-y-4 border-b border-white/10 pb-8">
          <Heading variant="h2">{t("layouts.sections.carousel")}</Heading>
          <Text className="text-white/60">{t("layouts.sections.carouselDesc")}</Text>

          <div className="-mx-4 md:-mx-8">
            <CarouselSection
              title={t("layouts.demo.recentActivity")}
              subtitle={t("layouts.demo.latestProgress")}
            >
              {items.map((item) => (
                <div key={item.id} className="snap-start">
                  <SelectionCard
                    label={item.title}
                    icon={<Sun size={20} />}
                    selected={false}
                    onSelect={() => {}}
                  />
                </div>
              ))}
            </CarouselSection>
          </div>
        </section>

        <section className="space-y-4 pb-8">
          <Heading variant="h2">{t("layouts.sections.grid")}</Heading>
          <Text className="text-white/60">{t("layouts.sections.gridDesc")}</Text>

          <div className="-mx-4 md:-mx-8">
            <GridSection title={t("layouts.demo.columnGrid3")} columns={3}>
              {items.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="flex h-32 items-center justify-center rounded-xl border border-white/5 bg-white/5"
                >
                  {item.title}
                </div>
              ))}
            </GridSection>

            <GridSection title={t("layouts.demo.columnGrid2")} columns={2}>
              {items.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  className="flex h-32 items-center justify-center rounded-xl border border-white/5 bg-white/5"
                >
                  {item.title}
                </div>
              ))}
            </GridSection>
          </div>
        </section>
      </div>
    </div>
  )
}
