export const TRANSITIONS = {
    spring: {
        type: "spring",
        stiffness: 400,
        damping: 17,
    },
    smooth: {
        type: "tween",
        ease: [0.4, 0, 0.2, 1], // ease-smooth
        duration: 0.3,
    },
    elastic: {
        type: "spring",
        stiffness: 300,
        damping: 10,
    },
} as const

export const VARIANTS = {
    scale: {
        hover: { scale: 1.02 },
        tap: { scale: 0.98 },
    },
    fadeIn: {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
    },
    slideUp: {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 },
    },
} as const
