"use client"

import React from "react"
import { HeaderPlayer } from "@/components/elevate/features/player/header-player"
import { PlayPauseButton } from "@/components/elevate/features/player/play-pause-button"
import { ProgressSlider } from "@/components/elevate/ui/progress-slider"
import { VolumeSlider } from "@/components/elevate/features/player/volume-slider"
import { ActionButton } from "@/components/elevate/ui/action-button"
import { Heart, Mic, Music } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion"
import { SubtitleDisplay } from "@/components/elevate/showcase/subtitle-display"

interface PlayerFullProps {
    title: string
    category: string
    imageSrc: string
    currentAffirmation: string
    isPlaying: boolean
    loopMode: 'infinite' | '10m' | '15m' | '30m' | '60m' | 'off'
    isFavorite?: boolean
    currentTime: number
    duration: number
    voiceVolume: number
    musicVolume: number
    onTogglePlay: () => void
    onToggleLoop: () => void
    onToggleFavorite?: () => void
    onSeek: (val: number) => void
    onVoiceChange: (val: number) => void
    onMusicChange: (val: number) => void
    onCollapse: () => void
    className?: string
    collapseVariant?: "collapse" | "back"
    hideActionButtons?: boolean
    hideVoiceControl?: boolean
    isEmbedded?: boolean
}

export function PlayerFull({
    title,
    category,
    imageSrc,
    currentAffirmation,
    isPlaying,
    loopMode,
    isFavorite = false,
    currentTime,
    duration,
    voiceVolume,
    musicVolume,
    onTogglePlay,
    onToggleLoop,
    onToggleFavorite,
    onSeek,
    onVoiceChange,
    onMusicChange,
    onCollapse,
    className,
    collapseVariant = "collapse",
    hideActionButtons = false,
    hideVoiceControl = false,
    isEmbedded = false,
}: PlayerFullProps) {
    const [activeVolume, setActiveVolume] = React.useState<"voice" | "music" | null>(null)

    const y = useMotionValue(0)
    const borderTopRadius = useTransform(y, [0, 100], [0, 32])

    const toggleVoice = () => setActiveVolume(activeVolume === "voice" ? null : "voice")
    const toggleMusic = () => setActiveVolume(activeVolume === "music" ? null : "music")

    return (
        <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 300 }}
            dragElastic={{ top: 0, bottom: 0.2 }}
            style={{
                y,
                borderTopLeftRadius: borderTopRadius,
                borderTopRightRadius: borderTopRadius,
                touchAction: "none",
            }}
            onDragEnd={(event, info) => {
                if (info.offset.y > 150 || info.velocity.y > 500) {
                    onCollapse()
                }
            }}
            className={cn(
                "bg-background/95 !m-0 flex flex-col overflow-hidden ring-1 ring-inset ring-white/10",
                isEmbedded ? "absolute inset-0 z-10" : "fixed inset-0 z-50",
                className
            )}
        >
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${imageSrc})` }}
            >
                <div className="absolute inset-0 bg-black/60" />
            </div>

            <HeaderPlayer
                title={title}
                subtitle={category}
                onCollapse={onCollapse}
                loopMode={loopMode}
                onLoopToggle={onToggleLoop}
                collapseVariant={collapseVariant}
                isEmbedded={isEmbedded}
                className="!absolute left-0 right-0 top-0 z-50 bg-transparent"
            />

            <div className="relative z-10 mx-auto flex h-full w-full max-w-lg flex-1 flex-col items-center justify-between gap-4 px-6 pb-8 pt-24">
                <SubtitleDisplay text={currentAffirmation} />

                <div className="relative z-10 flex w-full flex-shrink-0 flex-col justify-end gap-6 pb-8">
                    <div className="flex w-full items-center justify-center pb-2">
                        {!hideActionButtons && (
                            <motion.button
                                onClick={onToggleFavorite}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                animate={isFavorite ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className="group flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                            >
                                <Heart
                                    className={cn(
                                        "h-6 w-6 transition-all duration-300",
                                        isFavorite
                                            ? "fill-primary text-primary drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                                            : "text-white/70 hover:text-white"
                                    )}
                                />
                            </motion.button>
                        )}
                    </div>

                    <div className="w-full px-2">
                        <ProgressSlider current={currentTime} max={duration} onSeek={onSeek} />
                    </div>

                    <div className="relative mx-auto flex w-full max-w-sm flex-col items-center justify-center gap-4">
                        <div className="flex items-center justify-center gap-8">
                            <div className="relative">
                                {!hideVoiceControl ? (
                                    <>
                                        <ActionButton
                                            icon={Mic}
                                            onClick={toggleVoice}
                                            isActive={activeVolume === "voice"}
                                            size="default"
                                            iconSize="sm"
                                        />
                                        <AnimatePresence>
                                            {activeVolume === "voice" && (
                                                <motion.div
                                                    initial={{ opacity: 0, x: 20, scale: 0.95 }}
                                                    animate={{ opacity: 1, x: 0, scale: 1 }}
                                                    exit={{ opacity: 0, x: 20, scale: 0.95 }}
                                                    className="absolute inset-y-0 right-full mr-4 flex items-center rounded-2xl border border-white/10 bg-black/40 px-3 shadow-2xl backdrop-blur-xl"
                                                >
                                                    <VolumeSlider value={voiceVolume} onChange={onVoiceChange} className="w-36" />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </>
                                ) : (
                                    <div className="pointer-events-none opacity-0" aria-hidden="true">
                                        <ActionButton icon={Mic} onClick={() => {}} isActive={false} size="default" iconSize="sm" />
                                    </div>
                                )}
                            </div>

                            <PlayPauseButton isPlaying={isPlaying} onToggle={onTogglePlay} size="xl" />

                            <div className="relative">
                                <ActionButton
                                    icon={Music}
                                    onClick={toggleMusic}
                                    isActive={activeVolume === "music"}
                                    size="default"
                                    iconSize="sm"
                                />
                                <AnimatePresence>
                                    {activeVolume === "music" && (
                                        <motion.div
                                            initial={{ opacity: 0, x: -20, scale: 0.95 }}
                                            animate={{ opacity: 1, x: 0, scale: 1 }}
                                            exit={{ opacity: 0, x: -20, scale: 0.95 }}
                                            className="absolute inset-y-0 left-full ml-4 flex items-center rounded-2xl border border-white/10 bg-black/40 px-3 shadow-2xl backdrop-blur-xl"
                                        >
                                            <VolumeSlider value={musicVolume} onChange={onMusicChange} className="w-36" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
