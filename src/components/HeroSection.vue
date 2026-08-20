<script setup lang="ts">
import AnimatedNumber from './AnimatedNumber.vue'
</script>

<template><section id="technology" class="hero anchor"><div class="orbit one"/><div class="orbit two"/><div class="shell hero-grid">
  <div class="hero-copy"><img class="wright-portrait-bg" src="/media/wright-brothers.jpg" alt="" aria-hidden="true"><p class="status"><i/>2026 로봇항공기대회 기술개발 프로젝트</p><h1 class="wright-quote"><span class="wright-quote-line">It is possible to fly</span><span class="wright-quote-line">without motors,</span><span class="wright-quote-line">but not without</span><span class="wright-quote-line">knowledge and skill.</span></h1><figure class="wright-attribution"><figcaption><small>WRIGHT BROTHERS</small><strong>Wilbur &amp; Orville Wright</strong><span>Wilbur Wright의 1900년 서신에서</span></figcaption></figure><p class="hero-desc">기체 설계, 구조장비, 임무제어, 컴퓨터 비전과 지상통제 팀이 하나의 복합형 VTOL을 함께 만들고 실제 비행으로 검증했습니다.</p></div>
  <div class="hero-media reveal"><div class="hero-visual hero-visual-aircraft"><video src="/media/vtol-takeoff-0-30.mp4?v=2" poster="/media/aircraft-hero.webp" autoplay muted loop playsinline preload="metadata" aria-label="ARECADA 복합형 VTOL 이착륙 시험 영상 4초부터 30초 구간"></video></div></div>
  </div><div class="scroll-cue"><i/>SCROLL TO EXPLORE</div></section>
  <section class="results-overview" aria-label="프로젝트 핵심 성과"><div class="shell"><header><small>KEY RESULTS / 2026</small><h2>프로젝트 핵심 성과</h2></header><figure class="results-flight"><video src="/media/vtol-takeoff-30-end.mp4" poster="/media/flight-hover.webp" autoplay muted loop playsinline preload="metadata" aria-label="ARECADA 복합형 VTOL 이착륙 시험 영상 30초 이후 구간"></video><figcaption><span>FLIGHT TEST</span><b>실제 비행으로 검증했습니다.</b></figcaption></figure><div class="results-overview-grid">
    <article><div class="result-official"><i class="result-icon material-symbols-outlined" aria-hidden="true">verified</i><strong>1차<small>PASS</small></strong></div><b>예선 통과</b><span>기술개발계획서 설계 심사</span></article>
    <article><div class="result-official"><i class="result-icon material-symbols-outlined" aria-hidden="true">scale</i><strong><AnimatedNumber :target="10"/><small>kg급</small></strong></div><b>기체 제작</b><span>복합형 VTOL 자체 설계·제작</span></article>
    <article><div class="result-official"><i class="result-icon material-symbols-outlined" aria-hidden="true">timer</i><strong><AnimatedNumber :target="15"/><small class="unit-dark">min</small></strong></div><b>최대 체공</b><span>회전익 비행 조건</span></article>
    <article><div class="result-official"><i class="result-icon material-symbols-outlined" aria-hidden="true">explore</i><strong><AnimatedNumber :target="2.59" :decimals="2" suffix="°"/><small>YAW</small></strong></div><b>평균 Yaw 오차</b><span>멀티콥터 시험기 최종값</span></article>
  </div></div></section>
</template>
