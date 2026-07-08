import React, { CSSProperties, ReactNode } from "react"
import { Keyframes } from "./core"
import { useAnimation, UseAnimationOptions } from "./useAnimation"
import * as presets from "./presets"

type AnimatedComponentProps = UseAnimationOptions & {
  children: ReactNode
  style?: CSSProperties
  keyframes?: Keyframes // override the preset entirely
}

function createAnimatedComponent(displayName: string, defaultKeyframes: Keyframes) {
  const Component = ({ from, duration, loop, children, style, keyframes }: AnimatedComponentProps) => {
    const animatedStyle = useAnimation(keyframes ?? defaultKeyframes, { from, duration, loop })
    return <div style={{ ...style, ...animatedStyle }}>{children}</div>
  }
  Component.displayName = displayName
  return Component
}

export const FadeIn = createAnimatedComponent("FadeIn", presets.fadeIn)
export const FadeOut = createAnimatedComponent("FadeOut", presets.fadeOut)
export const Spin = createAnimatedComponent("Spin", presets.spin)
export const ScaleIn = createAnimatedComponent("ScaleIn", presets.scaleIn)
export const Pop = createAnimatedComponent("Pop", presets.pop)
export const SlideInLeft = createAnimatedComponent("SlideInLeft", presets.slideInLeft)
export const SlideInRight = createAnimatedComponent("SlideInRight", presets.slideInRight)
export const SlideInUp = createAnimatedComponent("SlideInUp", presets.slideInUp)
export const SlideInDown = createAnimatedComponent("SlideInDown", presets.slideInDown)
export const Bounce = createAnimatedComponent("Bounce", presets.bounce)
export const Pulse = createAnimatedComponent("Pulse", presets.pulse)

// escape hatch for custom keyframes without writing a new component
export const Motion = createAnimatedComponent("Motion", {})