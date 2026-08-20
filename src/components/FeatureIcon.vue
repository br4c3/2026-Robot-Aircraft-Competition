<script setup lang="ts">
const props = defineProps<{ tag: string }>()

const brandIcons: Record<string, { src: string; label: string }> = {
  FLIGHT: { src: '/media/brands/px4-symbol.png', label: 'PX4 Autopilot' },
  SYSTEM: { src: '/media/brands/arecada-flight-symbol.svg', label: 'ARECADA System' },
  AUTONOMY: { src: '/media/brands/ros-logo.svg', label: 'ROS 2' },
  PERCEPTION: { src: '/media/brands/nvidia-logo.png', label: 'NVIDIA Jetson' },
  GROUND: { src: '/media/brands/qgroundcontrol.svg', label: 'QGroundControl' },
}
</script>

<template>
  <span class="feature-icon" aria-hidden="true">
    <span v-if="tag === 'AIRFRAME'" class="catia-mark"><small>3DS</small><b>CATIA</b></span>
    <svg v-else-if="tag === 'VALIDATION'" class="feature-symbol" viewBox="0 0 48 48"><path d="M24 5 39 11v11c0 10-6 17-15 21C15 39 9 32 9 22V11Z"/><path d="m16 24 5 5 11-12"/></svg>
    <img v-else :src="brandIcons[props.tag].src" :alt="brandIcons[props.tag].label">
  </span>
</template>
