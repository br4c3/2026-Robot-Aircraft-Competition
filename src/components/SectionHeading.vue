<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ eyebrow: string; title: string; description?: string }>()
const orderedLabels: Record<string, string> = {
  '시험기 검증부터 본 기체 비행까지': '05 / 대회 임무',
  'GCS 통합 화면': '06 / 지상 통제',
  '계획에서 실제 비행까지': '07 / 개발 과정',
  '개발의 모든 과정을 기록합니다': '08 / 기록',
  'ARECADA 팀': '09 / 팀',
}
const displayEyebrow = computed(() => orderedLabels[props.title] ?? props.eyebrow)
const technicalCopy: Record<string, { title: string; description: string }> = {
  '기체 설계부터 비행까지 직접 개발했습니다.': {
    title: 'Project Overview',
    description: 'ARECADA는 제24회 한국로봇항공기 경연대회를 위해 기체 구조, 비행제어, 임무 연산, 영상 인식 및 지상통제 시스템을 설계·통합했습니다.',
  },
  '직접 설계하고 제작한 복합형 VTOL': {
    title: 'Aircraft Design & Integration',
    description: 'CATIA 기반 구조 설계와 XFLR5 해석 결과를 제작 데이터로 전환하고, 비행제어장치·동반 컴퓨터·항법 센서와 임무장비를 기체에 통합했습니다.',
  },
  '아이콘으로 보는 소프트웨어 구조': {
    title: 'System Architecture',
    description: '센서 계층, PX4 비행제어 계층, Jetson 임무 연산 계층과 지상 시스템 사이의 데이터 및 명령 흐름입니다.',
  },
  '소프트웨어 구성': {
    title: 'Flight & Mission Software',
    description: 'PX4 Autopilot과 ROS 2 Lifecycle FSM을 중심으로 비전 유도, 액추에이터 제어, 영상 전송 및 상태 모니터링 기능을 구성했습니다.',
  },
  '시험기 검증부터 본 기체 비행까지': {
    title: 'Mission & Validation',
    description: '정밀 접근 알고리즘은 멀티콥터 시험기에서 선행 검증하고, 본 기체에서는 VTOL 자동 천이와 구조장비 연동을 단계적으로 시험했습니다.',
  },
  'GCS 통합 화면': {
    title: 'Ground Control Station',
    description: 'PX4 Telemetry, 기체 상태, 비행 모드와 Jetson 영상처리 결과를 지상 화면에서 확인하고 제어 명령의 ACK를 관리합니다.',
  },
  '계획에서 실제 비행까지': {
    title: 'Development Process',
    description: '개념설계, 기체 제작, 항전장비 통합, 지상시험과 비행시험으로 이어지는 단계별 개발 절차입니다.',
  },
  '개발의 모든 과정을 기록합니다': {
    title: 'Development Gallery',
    description: '기체 제작 · 장비 통합 · 야외 비행시험 · 대회 기술 시연',
  },
  'ARECADA 팀': {
    title: 'Team & Organization',
    description: '기체설계, 비행제어, 임무제어, 영상처리 및 구조장비 담당자가 시스템 인터페이스를 기준으로 협업했습니다.',
  },
}
const displayCopy = computed(() => technicalCopy[props.title])
</script>
<template>
  <header class="section-heading reveal">
    <p class="eyebrow"><span />{{ displayEyebrow }}</p>
    <h2>{{ displayCopy?.title ?? title }}</h2>
    <p v-if="displayCopy?.description ?? description" class="section-description">{{ displayCopy?.description ?? description }}</p>
  </header>
</template>
