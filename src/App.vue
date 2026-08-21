<script setup lang="ts">
import { onMounted, ref } from 'vue'
import SiteNav from './components/SiteNav.vue'
import HeroSection from './components/HeroSection.vue'
import TeamSection from './components/TeamSection.vue'
import SectionHeading from './components/SectionHeading.vue'
import FeatureOrbit from './components/FeatureOrbit.vue'
import { gallery, softwareFeatures } from './data/site'

const lightbox = ref<(typeof gallery)[number] | null>(null)

onMounted(() => {
  const observer = new IntersectionObserver(
    entries => entries.forEach(entry => entry.target.classList.toggle('visible', entry.isIntersecting)),
    { threshold: 0.12 },
  )
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element))
})
</script>

<template>
  <SiteNav />
  <main>
    <section id="home" class="team-opening anchor" aria-label="ARECADA 팀 소개">
      <img src="/media/team.webp" alt="제24회 한국로봇항공기 경연대회 ARECADA 팀 단체 사진" fetchpriority="high">
      <div class="team-opening-copy">
        <small>INHA UNIVERSITY</small>
        <h1>제24회 한국로봇항공기<br>경연대회 ARECADA</h1>
        <p>18명 팀원과 함께한 복합형 VTOL 프로젝트 2026</p>
      </div>
    </section>
    <HeroSection />

    <section id="software" class="section anchor software">
      <div class="shell">
        <SectionHeading eyebrow="02 / 통합 기술" title="통합 기술" />
        <FeatureOrbit :features="softwareFeatures" />
      </div>
    </section>

    <TeamSection />

    <section id="gallery" class="section anchor">
      <div class="shell">
        <SectionHeading eyebrow="04 / 기록" title="개발 및 비행 기록" />
        <div class="gallery-grid">
          <button v-for="(item, index) in gallery" :key="item.title" :class="['gallery-item', { wide: index === 0 }]" @click="lightbox = item">
            <img :src="item.image" :alt="item.title" loading="lazy"><span><small>{{ item.category }}</small><b>{{ item.title }}</b></span>
          </button>
        </div>
      </div>
    </section>

  </main>

  <footer class="footer"><div class="shell"><strong>ARECADA</strong><p>© 2026 ARECADA. All Rights Reserved.</p></div></footer>

  <div v-if="lightbox" class="lightbox" role="dialog" aria-modal="true" @click.self="lightbox = null">
    <button aria-label="닫기" @click="lightbox = null"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div>
      <div class="lightbox-media">
        <video v-if="lightbox.video" :src="lightbox.video" :poster="lightbox.image" controls autoplay playsinline />
        <img v-else :src="lightbox.image" :alt="lightbox.title">
      </div>
      <div class="lightbox-caption"><small>{{ lightbox.category }}</small><h3>{{ lightbox.title }}</h3><p>{{ lightbox.caption }}</p></div>
    </div>
  </div>
</template>
