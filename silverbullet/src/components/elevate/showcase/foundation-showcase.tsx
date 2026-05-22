"use client"

import * as React from "react"
import { Heading } from "@/components/elevate/ui/heading"
import { Text } from "@/components/elevate/ui/text"
import { Badge } from "@/components/elevate/features/gamification/badge"
import { Input } from "@/components/elevate/ui/input"
import { SearchBar } from "@/components/elevate/ui/search-bar"
import { Icon } from "@/components/elevate/ui/icon"
import { Loading } from "@/components/elevate/ui/loading"
import { EmptyState } from "@/components/elevate/ui/empty-state"
import { Toast } from "@/components/elevate/ui/toast"
import { ProgressBarSegmented } from "@/components/elevate/ui/progress-bar-segmented"
import { StepIndicator } from "@/components/elevate/ui/step-indicator"
import { SelectionCard } from "@/components/elevate/ui/selection-card"
import { TimelineItem } from "@/components/elevate/ui/timeline-item"
import { SocialProofBadge } from "@/components/elevate/features/onboarding/social-proof-badge"
import { ReviewCard } from "@/components/elevate/ui/review-card"
import { Mail, CheckCircle, Bell, Sun, Moon, Crown } from "lucide-react"

const dict = {
  foundation: {
    title: "Foundation & UI",
    subtitle: "The building blocks of our premium experience. Tokens, base components, and interactive elements designed for focus and immersion.",
    sections: {
      onboarding: "Onboarding Components",
      typography: "Typography & Scale",
      inputs: "Form Elements",
      badges: "Badge & Icon System",
      feedback: "Feedback & Status",
    },
    subsections: {
      progressIndicators: "Progress Indicators",
      selectionCards: "Selection Cards",
      timelineProof: "Timeline & Proof",
      reviewCard: "Social Proof (Reviews)",
      headings: "Headings & Display",
      bodyText: "Body & Informational",
      searchBar: "Search Elements",
      iconWrapper: "Icon Variations",
      loadingStates: "Loading States",
      toasts: "Toast Notifications",
      emptyState: "Empty States",
    },
    labels: {
      morning: "Morning Routine",
      night: "Night Routine",
      introduction: "Introduction",
      understandingBasics: "Understanding the basics",
      day1: "Day 1 Training",
      firstSession: "Complete your first session",
      day2: "Day 2 Consistency",
      buildingHabit: "Start building a streak",
      affirmations: "Affirmations",
      positiveImpact: "Positive Impact",
      entrepreneur: "Entrepreneur",
      review1: "This app completely changed my morning routine. The design is so clean and focused.",
      review2: "The best implementation of a premium design system I have seen in years.",
      displayLarge: "Display Large",
      displayMedium: "Display Medium",
      displaySmall: "Display Small",
      heading1: "Heading 1",
      heading2: "Heading 2",
      heading3: "Heading 3",
      bodyLarge: "Body Large - Immersive and readable text for deep focus.",
      bodyMedium: "Body Medium - Standard informational text with relaxed leading.",
      bodySmall: "Body Small - Secondary information and details.",
      caption: "Caption - Auxiliary text for metadata and small notes.",
      labelText: "Label Text - Actionable and structural navigation markers.",
      emailAddress: "Email Address",
      emailPlaceholder: "Enter your email",
      password: "Password",
      passwordPlaceholder: "Enter your password",
      errorState: "Error State",
      invalidInput: "Invalid Input",
      requiredField: "This field is required",
      invalidValue: "wrong-email@",
      successState: "Success State",
      validInput: "Valid Input",
      validValue: "correct@email.com",
      searchPlaceholder: "Search components...",
      default: "Default",
      secondary: "Secondary",
      outline: "Outline",
      subtle: "Subtle",
      glass: "Glass",
      destructive: "Destructive",
      successTitle: "Operation Success",
      successMessage: "Your changes have been saved successfully.",
      errorTitle: "System Error",
      errorMessage: "Something went wrong. Please try again later.",
      infoMessage: "New update available for the design system.",
      noItemsTitle: "No Items Selected",
      noItemsDesc: "Start by selecting your first item to see how it looks in this container.",
      createItem: "Create New Item",
    },
  },
}

export function FoundationShowcase() {
  const [searchValue, setSearchValue] = React.useState("")
  const [selectedTime, setSelectedTime] = React.useState("morning")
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
    <div className="space-y-16 py-8">
      <div className="space-y-4">
        <Heading variant="display-md">{t("foundation.title")}</Heading>
        <Text variant="body-lg" className="max-w-2xl text-white/60">
          {t("foundation.subtitle")}
        </Text>
      </div>

      <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
        <section className="space-y-8 md:col-span-2">
          <div className="border-b border-white/10 pb-4">
            <Heading variant="h2">{t("foundation.sections.onboarding")}</Heading>
          </div>

          <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="block text-xs uppercase tracking-widest text-white/40">
                  {t("foundation.subsections.progressIndicators")}
                </span>
                <ProgressBarSegmented totalSteps={3} currentStep={2} className="max-w-xs" />
                <StepIndicator currentStep={2} totalSteps={5} />
              </div>

              <div className="space-y-4">
                <span className="block text-xs uppercase tracking-widest text-white/40">
                  {t("foundation.subsections.selectionCards")}
                </span>
                <div className="grid max-w-xs gap-4">
                  <SelectionCard
                    label={t("foundation.labels.morning")}
                    icon={<Sun size={20} />}
                    selected={selectedTime === "morning"}
                    onSelect={() => setSelectedTime("morning")}
                  />
                  <SelectionCard
                    label={t("foundation.labels.night")}
                    icon={<Moon size={20} />}
                    selected={selectedTime === "night"}
                    onSelect={() => setSelectedTime("night")}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <span className="block text-xs uppercase tracking-widest text-white/40">
                  {t("foundation.subsections.timelineProof")}
                </span>
                <div className="space-y-0">
                  <TimelineItem
                    number={1}
                    title={t("foundation.labels.introduction")}
                    description={t("foundation.labels.understandingBasics")}
                    isCompleted
                  />
                  <TimelineItem
                    number={2}
                    title={t("foundation.labels.day1")}
                    description={t("foundation.labels.firstSession")}
                    isCompleted={false}
                  />
                  <TimelineItem
                    number={3}
                    title={t("foundation.labels.day2")}
                    description={t("foundation.labels.buildingHabit")}
                    isCompleted={false}
                    isLast
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <SocialProofBadge
                  stat="1M+"
                  label={t("foundation.labels.affirmations")}
                  icon={<Crown size={16} />}
                  className="flex-1"
                />
                <SocialProofBadge
                  stat="97%"
                  label={t("foundation.labels.positiveImpact")}
                  icon={<CheckCircle size={16} />}
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-4 md:col-span-2">
              <span className="block text-xs uppercase tracking-widest text-white/40">
                {t("foundation.subsections.reviewCard")}
              </span>
              <div className="grid gap-6 md:grid-cols-2">
                <ReviewCard
                  name="Sarah M."
                  role={t("foundation.labels.entrepreneur")}
                  rating={5}
                  review={t("foundation.labels.review1")}
                />
                <ReviewCard name="James T." rating={4} review={t("foundation.labels.review2")} />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-8">
          <div className="border-b border-white/10 pb-4">
            <Heading variant="h2">{t("foundation.sections.typography")}</Heading>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-white/40">
                {t("foundation.subsections.headings")}
              </span>
              <Heading variant="display-lg">{t("foundation.labels.displayLarge")}</Heading>
              <Heading variant="display-md">{t("foundation.labels.displayMedium")}</Heading>
              <Heading variant="display-sm">{t("foundation.labels.displaySmall")}</Heading>
              <Heading variant="h1">{t("foundation.labels.heading1")}</Heading>
              <Heading variant="h2">{t("foundation.labels.heading2")}</Heading>
              <Heading variant="h3">{t("foundation.labels.heading3")}</Heading>
            </div>

            <div className="space-y-4 pt-4">
              <span className="text-xs uppercase tracking-widest text-white/40">
                {t("foundation.subsections.bodyText")}
              </span>
              <Text variant="body-lg">{t("foundation.labels.bodyLarge")}</Text>
              <Text variant="body-md">{t("foundation.labels.bodyMedium")}</Text>
              <Text variant="body-sm">{t("foundation.labels.bodySmall")}</Text>
              <Text variant="caption">{t("foundation.labels.caption")}</Text>
              <Text variant="label">{t("foundation.labels.labelText")}</Text>
            </div>
          </div>
        </section>

        <section className="space-y-8">
          <div className="border-b border-white/10 pb-4">
            <Heading variant="h2">{t("foundation.sections.inputs")}</Heading>
          </div>

          <div className="max-w-md space-y-6">
            <Input
              label={t("foundation.labels.emailAddress")}
              placeholder={t("foundation.labels.emailPlaceholder")}
              leftIcon={<Mail size={18} />}
            />

            <Input
              label={t("foundation.labels.password")}
              type="password"
              placeholder={t("foundation.labels.passwordPlaceholder")}
            />

            <Input
              label={t("foundation.labels.errorState")}
              placeholder={t("foundation.labels.invalidInput")}
              error={t("foundation.labels.requiredField")}
              defaultValue={t("foundation.labels.invalidValue")}
            />

            <Input
              label={t("foundation.labels.successState")}
              placeholder={t("foundation.labels.validInput")}
              success
              defaultValue={t("foundation.labels.validValue")}
            />

            <div className="pt-4">
              <span className="mb-4 block text-xs uppercase tracking-widest text-white/40">
                {t("foundation.subsections.searchBar")}
              </span>
              <SearchBar
                placeholder={t("foundation.labels.searchPlaceholder")}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>
          </div>
        </section>

        <section className="space-y-8">
          <div className="border-b border-white/10 pb-4">
            <Heading variant="h2">{t("foundation.sections.badges")}</Heading>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-4">
              <Badge variant="default">{t("foundation.labels.default")}</Badge>
              <Badge variant="secondary">{t("foundation.labels.secondary")}</Badge>
              <Badge variant="outline">{t("foundation.labels.outline")}</Badge>
              <Badge variant="subtle">{t("foundation.labels.subtle")}</Badge>
              <Badge variant="glass">{t("foundation.labels.glass")}</Badge>
              <Badge variant="destructive">{t("foundation.labels.destructive")}</Badge>
            </div>

            <div className="space-y-4 pt-4">
              <span className="block text-xs uppercase tracking-widest text-white/40">
                {t("foundation.subsections.iconWrapper")}
              </span>
              <div className="flex items-center gap-4">
                <Icon icon={Bell} size={24} className="text-primary" />
                <Icon icon={CheckCircle} size={32} className="text-success" />
                <Icon icon={Mail} size={20} className="text-white/60" />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-8">
          <div className="border-b border-white/10 pb-4">
            <Heading variant="h2">{t("foundation.sections.feedback")}</Heading>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <span className="block text-xs uppercase tracking-widest text-white/40">
                {t("foundation.subsections.loadingStates")}
              </span>
              <div className="flex items-center gap-8">
                <Loading size="sm" />
                <Loading size="md" />
                <Loading size="lg" />
                <Loading variant="dots" />
                <Loading variant="pulse" size="xl" />
              </div>
            </div>

            <div className="space-y-4">
              <span className="block text-xs uppercase tracking-widest text-white/40">
                {t("foundation.subsections.toasts")}
              </span>
              <div className="space-y-4">
                <Toast
                  title={t("foundation.labels.successTitle")}
                  message={t("foundation.labels.successMessage")}
                  type="success"
                />
                <Toast
                  title={t("foundation.labels.errorTitle")}
                  message={t("foundation.labels.errorMessage")}
                  type="error"
                />
                <Toast message={t("foundation.labels.infoMessage")} type="info" />
              </div>
            </div>

            <div className="space-y-4">
              <span className="block text-xs uppercase tracking-widest text-white/40">
                {t("foundation.subsections.emptyState")}
              </span>
              <EmptyState
                title={t("foundation.labels.noItemsTitle")}
                description={t("foundation.labels.noItemsDesc")}
                action={{
                  label: t("foundation.labels.createItem"),
                  onClick: () => alert("Clicked"),
                }}
                className="max-w-sm"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
