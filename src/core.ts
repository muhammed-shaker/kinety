import { interpolate } from "remotion"

export type AnimationProperties = {
  opacity: number
  rotate: number
  scale: number
  translateX: number
  translateY: number
}

export type Keyframes = {
  [frame: number]: Partial<AnimationProperties>
}

export type Transformation = {
  interval: [number, number]
  value: [number, number]
}

export type Transformations = Partial<Record<keyof AnimationProperties, Transformation[]>>

const DEFAULT_PROPERTIES: AnimationProperties = {
  opacity: 1,
  scale: 1,
  rotate: 0,
  translateX: 0,
  translateY: 0,
}

function constructAnimationProperties(
  properties: Partial<AnimationProperties>
): { transform: string; opacity: number } {
  const scale = `scale(${properties.scale ?? DEFAULT_PROPERTIES.scale})`
  const rotate = `rotate(${properties.rotate ?? DEFAULT_PROPERTIES.rotate}deg)`
  const translateX = `translateX(${properties.translateX ?? DEFAULT_PROPERTIES.translateX}px)`
  const translateY = `translateY(${properties.translateY ?? DEFAULT_PROPERTIES.translateY}px)`
  const opacity = properties.opacity ?? DEFAULT_PROPERTIES.opacity

  return {
    transform: `${scale} ${rotate} ${translateX} ${translateY}`,
    opacity,
  }
}

function resolveTransformation(
  progress: number,
  transformations: Transformation[]
): Transformation | undefined {
  return transformations.find(({ interval: [start, end] }) => progress >= start && progress <= end)
}

function interpolateTransformation(progress: number, transformation: Transformation): number {
  const { interval, value } = transformation
  if (interval[0] === interval[1]) return value[0]
  return interpolate(progress, interval, value, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })
}

function keyframesToTransformations(keyframes: Keyframes): Transformations {
  const frames = Object.keys(keyframes)
    .map(Number)
    .sort((a, b) => a - b)

  const propertyPoints: Partial<Record<keyof AnimationProperties, { frame: number; value: number }[]>> = {}

  for (const frame of frames) {
    const props = keyframes[frame]
    for (const key of Object.keys(props) as (keyof AnimationProperties)[]) {
      const value = props[key]
      if (value === undefined) continue
      ;(propertyPoints[key] ??= []).push({ frame, value })
    }
  }

  const result: Transformations = {}

  for (const key of Object.keys(propertyPoints) as (keyof AnimationProperties)[]) {
    const points = propertyPoints[key]!
    result[key] = points.slice(1).map((to, i) => ({
      interval: [points[i].frame, to.frame],
      value: [points[i].value, to.value],
    }))
  }

  return result
}

export class Animation {
  private transformations: Transformations

  constructor(keyframes: Keyframes) {
    this.transformations = keyframesToTransformations(keyframes)
  }

  animate({ frame, from, duration }: { frame: number; from: number; duration: number }) {
    const progress = interpolate(frame, [from, from + duration], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })

    const properties = { ...DEFAULT_PROPERTIES }

    for (const key of Object.keys(properties) as (keyof AnimationProperties)[]) {
      const transformations = this.transformations[key]
      if (!transformations) continue

      const transformation = resolveTransformation(progress, transformations)
      if (!transformation) continue

      properties[key] = interpolateTransformation(progress, transformation)
    }

    return constructAnimationProperties(properties)
  }
}