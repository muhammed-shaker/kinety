import { Keyframes } from "./core"

export const fadeIn: Keyframes = {
  0: { opacity: 0 },
  100: { opacity: 1 },
}

export const fadeOut: Keyframes = {
  0: { opacity: 1 },
  100: { opacity: 0 },
}

export const spin: Keyframes = {
  0: { rotate: 0 },
  100: { rotate: 360 },
}

export const scaleIn: Keyframes = {
  0: { scale: 0, opacity: 0 },
  100: { scale: 1, opacity: 1 },
}

export const pop: Keyframes = {
  0: { scale: 0, opacity: 0 },
  60: { scale: 1.15, opacity: 1 },
  100: { scale: 1, opacity: 1 },
}

export const slideInLeft: Keyframes = {
  0: { translateX: -100, opacity: 0 },
  100: { translateX: 0, opacity: 1 },
}

export const slideInRight: Keyframes = {
  0: { translateX: 100, opacity: 0 },
  100: { translateX: 0, opacity: 1 },
}

export const slideInUp: Keyframes = {
  0: { translateY: 100, opacity: 0 },
  100: { translateY: 0, opacity: 1 },
}

export const slideInDown: Keyframes = {
  0: { translateY: -100, opacity: 0 },
  100: { translateY: 0, opacity: 1 },
}

export const bounce: Keyframes = {
  0: { translateY: 0 },
  25: { translateY: -30 },
  50: { translateY: 0 },
  70: { translateY: -15 },
  85: { translateY: 0 },
  100: { translateY: 0 },
}

export const pulse: Keyframes = {
  0: { scale: 1 },
  50: { scale: 1.08 },
  100: { scale: 1 },
}