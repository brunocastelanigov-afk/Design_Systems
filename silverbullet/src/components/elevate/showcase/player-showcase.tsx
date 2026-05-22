"use client"

import React from "react"
import { Slider } from "@/components/elevate/ui/slider"
import { PlayPauseButton } from "@/components/elevate/features/player/play-pause-button"
import { SkipButton } from "@/components/elevate/ui/skip-button"
import { LoopToggle } from "@/components/elevate/features/player/loop-toggle"
import { ActionButton } from "@/components/elevate/ui/action-button"
import { ProgressSlider } from "@/components/elevate/ui/progress-slider"
import { VolumeSlider } from "@/components/elevate/features/player/volume-slider"
import { VoiceMusicToggle } from "@/components/elevate/features/player/voice-music-toggle"
import { MiniPlayer } from "@/components/elevate/features/player/mini-player"
import { PlayerFull } from "@/components/elevate/features/player/player-full"
import { Heart, Share2, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/elevate/ui/button"
import { AnimatePresence } from "framer-motion"

const dict = {
  player: {
    title: "Audio & Immersion",
    subtitle: "A professional-grade audio experience with seamless transitions, dual-channel mixer, and fluid animations.",
    sections: {
      primitives: "Control Primitives",
      modules: "Advanced Modules",
      layoutDemos: "Layout Transitions",
    },
    subsections: {
      buttons: "Playback Controls",
      togglesActions: "State & Actions",
      sliders: "Precision Control",
      mixer: "Dual-Channel Mixer",
    },
    labels: {
      genericSlider: "Standard Slider",
      progressSlider: "Progress Timeline",
      volumeSlider: "Volume Control",
      verticalVolume: "Vertical Volume",
      toggleMini: "Toggle Mini Player",
      openFull: "Open Full Immersion",
      miniPlayerInfo: "The Mini Player is fixed and interacts with standard mobile safe-areas.",
    },
    demo: {
      morningGratitude: "Morning Gratitude",
      dailyAffirmations: "Daily Affirmations",
      affirmationText: "I am radiating confidence and abundance in everything I do today.",
    }
  }
}

export function PlayerShowcase() {
  const [isPlaying, setIsPlaying] = React.useState(false)
  const [loopMode, setLoopMode] = React.useState<'infinite' | 'off' | '10m'>('off')
  const [progress, setProgress] = React.useState(30)
  const [volume, setVolume] = React.useState(75)
  const [voiceVol, setVoiceVol] = React.useState(80)
  const [musicVol, setMusicVol] = React.useState(50)
  const [showMiniPlayer, setShowMiniPlayer] = React.useState(true)
  const [showFullPlayer, setShowFullPlayer] = React.useState(false)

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

  const DURATION = 180

  return (
    <div className="space-y-12 py-8">
      <div className="mx-auto max-w-4xl space-y-12">
        <section>
          <h1 className="mb-2 text-4xl font-bold">{t("player.title")}</h1>
          <p className="text-white/60">{t("player.subtitle")}</p>
        </section>

        <section className="space-y-6">
          <h2 className="border-b border-white/10 pb-2 text-2xl font-semibold">
            {t("player.sections.primitives")}
          </h2>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-sm font-medium uppercase text-white/50">
                {t("player.subsections.buttons")}
              </h3>
              <div className="flex items-center gap-6">
                <SkipButton direction="prev" />
                <PlayPauseButton isPlaying={isPlaying} onToggle={() => setIsPlaying(!isPlaying)} />
                <SkipButton direction="next" />
              </div>
              <div className="mt-4 flex items-center gap-6">
                <PlayPauseButton
                  size="sm"
                  isPlaying={isPlaying}
                  onToggle={() => setIsPlaying(!isPlaying)}
                />
                <PlayPauseButton
                  size="lg"
                  isPlaying={isPlaying}
                  onToggle={() => setIsPlaying(!isPlaying)}
                />
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-sm font-medium uppercase text-white/50">
                {t("player.subsections.togglesActions")}
              </h3>
              <div className="flex items-center gap-6">
                <LoopToggle isLooping={loopMode === 'infinite'} onToggle={() => setLoopMode(loopMode === 'infinite' ? 'off' : 'infinite')} />
                <ActionButton icon={Heart} isActive={true} activeColor="text-pink-500" />
                <ActionButton icon={Share2} />
                <ActionButton icon={MoreHorizontal} />
              </div>
            </div>
          </div>

          <div className="space-y-8 rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-sm font-medium uppercase text-white/50">
              {t("player.subsections.sliders")}
            </h3>

            <div className="space-y-2">
              <label className="text-xs text-white/70">{t("player.labels.genericSlider")}</label>
              <Slider defaultValue={[50]} max={100} step={1} />
            </div>

            <div className="space-y-2">
              <label className="text-xs text-white/70">{t("player.labels.progressSlider")}</label>
              <ProgressSlider current={progress} max={DURATION} onSeek={setProgress} />
            </div>

            <div className="flex items-end gap-8">
              <div className="space-y-2">
                <label className="text-xs text-white/70">{t("player.labels.volumeSlider")}</label>
                <VolumeSlider value={volume} onChange={setVolume} />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-white/70">{t("player.labels.verticalVolume")}</label>
                <VolumeSlider value={volume} onChange={setVolume} vertical />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="border-b border-white/10 pb-2 text-2xl font-semibold">
            {t("player.sections.modules")}
          </h2>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-sm font-medium uppercase text-white/50">
                {t("player.subsections.mixer")}
              </h3>
              <VoiceMusicToggle
                voiceVolume={voiceVol}
                musicVolume={musicVol}
                onVoiceChange={setVoiceVol}
                onMusicChange={setMusicVol}
              />
            </div>
          </div>
        </section>

        <section className="space-y-6 rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-900/50 to-purple-900/50 p-6">
          <h2 className="text-2xl font-semibold">{t("player.sections.layoutDemos")}</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="secondary" onClick={() => setShowMiniPlayer(!showMiniPlayer)}>
              {t("player.labels.toggleMini")}
            </Button>
            <Button variant="primary" onClick={() => setShowFullPlayer(true)}>
              {t("player.labels.openFull")}
            </Button>
          </div>
          <p className="text-sm text-white/60">{t("player.labels.miniPlayerInfo")}</p>
        </section>
      </div>

      <MiniPlayer
        isVisible={showMiniPlayer}
        isPlaying={isPlaying}
        title={t("player.demo.morningGratitude")}
        description={t("player.demo.dailyAffirmations") + " • 5 min"}
        progress={(progress / DURATION) * 100}
        onTogglePlay={() => setIsPlaying(!isPlaying)}
        onClose={() => setShowMiniPlayer(false)}
        onExpand={() => setShowFullPlayer(true)}
        imageSrc="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=1000&auto=format&fit=crop"
      />

      <AnimatePresence>
        {showFullPlayer && (
          <PlayerFull
            title={t("player.demo.morningGratitude")}
            category={t("player.demo.dailyAffirmations")}
            imageSrc="https://picsum.photos/seed/gratitude/800/800"
            currentAffirmation={t("player.demo.affirmationText")}
            isPlaying={isPlaying}
            loopMode={loopMode as any}
            currentTime={progress}
            duration={DURATION}
            voiceVolume={voiceVol}
            musicVolume={musicVol}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            onToggleLoop={() => setLoopMode(loopMode === 'infinite' ? 'off' : 'infinite')}
            onSeek={setProgress}
            onVoiceChange={setVoiceVol}
            onMusicChange={setMusicVol}
            onCollapse={() => setShowFullPlayer(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
