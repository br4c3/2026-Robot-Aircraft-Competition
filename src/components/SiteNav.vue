<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
const links = [['홈','home'],['소개','about'],['기체','aircraft'],['시스템','system'],['소프트웨어','software'],['임무','mission'],['갤러리','gallery'],['팀','team']]
const open = ref(false); const scrolled = ref(false); const active = ref('home')
const onScroll = () => { scrolled.value = scrollY > 20 }
let observer: IntersectionObserver
onMounted(() => {
  onScroll(); addEventListener('scroll', onScroll, { passive: true })
  observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) active.value = e.target.id }), { rootMargin: '-25% 0px -65%' })
  links.forEach(([,id]) => { const el = document.getElementById(id); if (el) observer.observe(el) })
})
onUnmounted(() => { removeEventListener('scroll', onScroll); observer?.disconnect() })
</script>
<template>
  <header class="site-header" :class="{scrolled}"><nav class="shell nav">
    <a class="brand" href="#home"><b class="brand-aircraft"><img src="/media/brands/arecada-flight-symbol.svg" alt="ARECADA 복합형 VTOL 심볼"></b><span>ARECADA<small>자율비행 개발팀</small></span></a>
    <div class="nav-links" :class="{open}"><a v-for="([label,id]) in links" :key="id" :href="`#${id}`" :class="{active:active===id}" @click="open=false">{{ label }}</a></div>
    <button class="menu" :aria-expanded="open" aria-label="메뉴 열기" @click="open=!open"><span/><span/></button>
  </nav></header>
</template>
