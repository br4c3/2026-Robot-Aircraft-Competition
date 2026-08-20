<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { team, teamGroups } from '../data/site'

const selectedName = ref<string | null>(null)
const orbitElement = ref<HTMLElement | null>(null)
const sequenceTimers: ReturnType<typeof setTimeout>[] = []
let orbitObserver: IntersectionObserver | undefined
let hasPlayedSequence = false
const selected = computed(() => team.find(member => member.name === selectedName.value) ?? null)

const groupFor = (name: string) => teamGroups.find(group => group.lead === name || group.members.includes(name))
const selectedGroup = computed(() => selected.value ? groupFor(selected.value.name) : undefined)
const productionMembers = new Set(['이예준', '국상원', '김현재', '이효진', '임효정', '최호연', '김선우', '김미주', '최은서'])
const workType = (name: string) => productionMembers.has(name) ? '제작' : '개발'

const clearSequence = () => {
  sequenceTimers.splice(0).forEach(timer => clearTimeout(timer))
}

const playCounterclockwiseSequence = () => {
  if (hasPlayedSequence) return
  hasPlayedSequence = true

  const leaderIndex = team.findIndex(member => member.name === '김범규')
  const sequence = team.map((_, step) => team[(leaderIndex - step + team.length) % team.length])

  sequence.forEach((member, step) => {
    sequenceTimers.push(setTimeout(() => {
      selectedName.value = member.name
    }, step * 620))
  })
  sequenceTimers.push(setTimeout(() => {
    selectedName.value = '김범규'
  }, sequence.length * 620 + 500))
}

const selectMember = (name: string) => {
  clearSequence()
  selectedName.value = name
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    selectedName.value = '김범규'
    return
  }
  orbitObserver = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      playCounterclockwiseSequence()
      orbitObserver?.disconnect()
    }
  }, { threshold: 0.3 })
  if (orbitElement.value) orbitObserver.observe(orbitElement.value)
})

onBeforeUnmount(() => {
  orbitObserver?.disconnect()
  clearSequence()
})
</script>

<template>
  <section id="team" class="section anchor team">
    <div class="shell">
      <SectionHeading eyebrow="03 / 팀" title="팀 소개" description="분야별 팀장을 중심으로 협업하고, 각 팀원이 기체·임무·비전·지상통제 시스템의 한 부분을 담당했습니다."/>

      <div class="team-context"><span>지도교수 · 유창경 교수</span><span>프로젝트 총괄 · 김범규</span><span>ARECADA · 18 MEMBERS</span></div>

      <div class="team-work-legend" aria-label="팀 역할 구분"><span><i class="development-dot"/>개발</span><span><i class="production-dot"/>제작</span><small>18인의 공동 기술개발 기록</small></div>

      <div ref="orbitElement" class="sabeltongmun sabeltongmun-static reveal">
        <button v-for="(member,index) in team" :key="member.name" type="button" :class="{active:selectedName===member.name,leader:member.name==='김범규'||member.role.includes('팀장')}" :style="{'--member-index':index,'--member-count':team.length}" @click="selectMember(member.name)"><em v-if="member.name==='김범규'||member.role.includes('팀장')">팀장</em><small :class="workType(member.name)==='제작'?'work-production':'work-development'">{{workType(member.name)}}</small><b>{{member.name}}</b></button>
        <div class="team-orbit-center" aria-live="polite">
          <span class="orbit-declaration">ARECADA 2026 · 공동 기술개발</span>
          <template v-if="selected">
            <div :key="selected.name" class="team-orbit-content">
              <small>{{ selectedGroup?.name ?? '프로젝트 총괄' }}</small>
              <strong>{{ selected.name }}</strong>
              <b>{{ selected.role }}</b>
              <span class="team-work-label">담당 작업</span>
              <p>{{ selected.focus }}</p>
            </div>
          </template>
          <template v-else>
            <div key="team-guide" class="team-orbit-content">
              <small>ARECADA · 18 MEMBERS</small>
              <strong>팀원 선택</strong>
              <p>이름을 누르면 담당 역할을 확인할 수 있습니다.</p>
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
