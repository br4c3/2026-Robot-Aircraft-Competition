<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{ target: number; decimals?: number; duration?: number; suffix?: string }>(), { decimals: 0, duration: 3200, suffix: '' })
const element = ref<HTMLElement | null>(null)
const display = ref((0).toFixed(props.decimals))
let observer: IntersectionObserver | undefined
let frame = 0
let played = false

const start = () => {
  if (played) return
  played = true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    display.value = props.target.toFixed(props.decimals)
    return
  }
  const startedAt = performance.now()
  const tick = (now: number) => {
    const progress = Math.min((now - startedAt) / props.duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    display.value = (props.target * eased).toFixed(props.decimals)
    if (progress < 1) frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  observer = new IntersectionObserver(entries => { if (entries[0]?.isIntersecting) { start(); observer?.disconnect() } }, { threshold: .55 })
  if (element.value) observer.observe(element.value)
})
onBeforeUnmount(() => { observer?.disconnect(); cancelAnimationFrame(frame) })
</script>

<template><span ref="element" class="animated-number">{{ display }}{{ suffix }}</span></template>
