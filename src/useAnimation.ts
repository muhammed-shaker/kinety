import { useMemo } from "react"
import { useCurrentFrame } from "remotion"
import { Animation, Keyframes } from "./core"

export type UseAnimationOptions = {
  from?: number
  duration?: number
  loop?: boolean
}

export function useAnimation(keyframes: Keyframes, options: UseAnimationOptions = {}) {
  const { from = 0, duration = 30, loop = false } = options
  const frame = useCurrentFrame()

  const animation = useMemo(() => new Animation(keyframes), [JSON.stringify(keyframes)])

  const effectiveFrame = loop
    ? from + (((frame - from) % duration) + duration) % duration
    : frame

  return animation.animate({ frame: effectiveFrame, from, duration })
}