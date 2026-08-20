<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
const links = [['홈','home'],['통합 기술','software'],['팀','team'],['갤러리','gallery']]
const open = ref(false); const scrolled = ref(false); const active = ref('home'); const progress = ref(0)
const updateProgress = () => {
  scrolled.value = scrollY > 20
  const scrollableHeight = document.documentElement.scrollHeight - innerHeight
  progress.value = scrollableHeight > 0 ? Math.min(100, Math.max(0, scrollY / scrollableHeight * 100)) : 100
}
let observer: IntersectionObserver
onMounted(() => {
  updateProgress(); addEventListener('scroll', updateProgress, { passive: true }); addEventListener('resize', updateProgress)
  observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) active.value = e.target.id }), { rootMargin: '-25% 0px -65%' })
  links.forEach(([,id]) => { const el = document.getElementById(id); if (el) observer.observe(el) })
})
onUnmounted(() => { removeEventListener('scroll', updateProgress); removeEventListener('resize', updateProgress); observer?.disconnect() })
</script>
<template>
  <header class="site-header" :class="{scrolled}" :style="{'--scroll-progress':`${progress}%`}"><nav class="shell nav">
    <a class="brand" href="#home"><b class="brand-aircraft"><img src="/media/brands/arecada-flight-symbol.svg" alt="ARECADA F-16 심볼"></b><span>ARECADA</span></a>
    <div class="nav-links" :class="{open}"><a v-for="([label,id]) in links" :key="id" :href="`#${id}`" :class="{active:active===id}" @click="open=false">{{ label }}</a></div>
    <button class="menu" :aria-expanded="open" aria-label="메뉴 열기" @click="open=!open"><span/><span/></button>
  </nav><div class="scroll-progress" role="progressbar" aria-label="페이지 진행률" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="Math.round(progress)"><i/><span><img src="/media/brands/arecada-flight-symbol.svg" alt=""><b>{{ Math.round(progress) }}%</b></span></div></header>
</template>
