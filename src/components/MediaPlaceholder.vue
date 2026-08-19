<script setup lang="ts">
withDefaults(defineProps<{ label: string; hint?: string }>(), { hint: '이미지를 추가하세요' })
</script>
<template>
  <div class="media-placeholder" :aria-label="`${label} 이미지 placeholder`">
    <div class="placeholder-grid" />
    <div class="placeholder-center">
      <span class="placeholder-icon">▧</span><strong>{{ label }}</strong><small>{{ hint }}</small>
    </div>
    <i class="corner tl" /><i class="corner tr" /><i class="corner bl" /><i class="corner br" />
  </div>
</template>
