<script setup lang="ts">
const props = defineProps<{ name: string }>()

const assets: Record<string, string> = {
  PX4: '/media/brands/px4-symbol.png',
  'ROS 2': '/media/brands/ros-logo.svg',
  Jetson: '/media/brands/nvidia-logo.png',
  MAVLink: '/media/brands/qgroundcontrol.svg',
}

const labels: Record<string, string> = {
  CATIA: 'CA', XFLR5: 'XF', Cura: 'CU', '3D Printing': '3D',
  'System Integration': 'SI', 'Airframe Integration': 'AI', 'Flight Test': 'FT',
  'ROS 2 Humble': 'R2', Python: 'PY', 'C++': 'C+', YOLO: 'YO', OpenCV: 'CV',
  GStreamer: 'GS', Electron: 'EL', TypeScript: 'TS', QGroundControl: 'QG',
  'Servo Control': 'SV', Actuator: 'AC', 'Rapid Prototyping': 'RP',
}
</script>

<template>
  <span class="skill-icon" aria-hidden="true">
    <img v-if="assets[props.name]" :src="assets[props.name]" alt="">
    <b v-else>{{ labels[props.name] ?? props.name.slice(0, 2).toUpperCase() }}</b>
  </span>
</template>
