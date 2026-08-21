<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import type { CSSProperties } from 'vue'
import FeatureIcon from './FeatureIcon.vue'
import TechnicalEvidence from './TechnicalEvidence.vue'

interface FeatureVideo { src: string; poster: string; title: string }
interface Feature { title: string; text: string; tag: string; images?: string[]; videos?: FeatureVideo[]; flow?: string; details?: string[]; result?: string }
interface DetailMedia { type: 'image' | 'video'; src: string; poster?: string; caption: string }
const props = defineProps<{ features: Feature[] }>()
const current = ref(0)
const dragX = ref(0)
const dragging = ref(false)
const selected = ref<Feature | null>(null)
const detailOrigin = ref<CSSProperties>({})
const detailDragX = ref(0)
const detailDragging = ref(false)
const detailDirection = ref<'page-next' | 'page-prev'>('page-next')
const pageTurnOut = ref<'page-out-next' | 'page-out-prev' | null>(null)
const detailHasTurned = ref(false)
const showHint = ref(true)
let startX = 0
let startY = 0
let detailStartX = 0
let wasDragged = false
let pageTurnTimer: ReturnType<typeof setTimeout> | undefined
const cardColors = [
  { bg: '#163a5f', fg: '#f5fbff', accent: '#7ed8ff' },
  { bg: '#9e3f32', fg: '#fff9f4', accent: '#ffc08f' },
  { bg: '#176b62', fg: '#f3fffb', accent: '#8ce5ce' },
  { bg: '#5b4a91', fg: '#fbf9ff', accent: '#cbbcff' },
  { bg: '#b06b19', fg: '#fffaf1', accent: '#ffda8a' },
  { bg: '#286582', fg: '#f4fbff', accent: '#8cddff' },
  { bg: '#4d5b36', fg: '#fbfff4', accent: '#c9e98c' },
]
const stackedDetails = computed(() => [2, 1].map(offset => {
  const index = (current.value + offset) % props.features.length
  const feature = props.features[index]
  const color = cardColors[index % cardColors.length]
  return {
    feature,
    index,
    offset,
    style: {
      '--stack-x': `${offset * 44}px`,
      '--stack-y': `${offset * 14}px`,
      '--stack-z': 4 - offset,
      '--card-bg': color.bg,
      '--card-fg': color.fg,
      '--card-accent': color.accent,
    } as CSSProperties,
  }
}))
const reportDetails: Record<string, string[]> = {
  AIRFRAME: [
    '전방 추진계는 T-motor AT4120 KV500, 후방 리프트 추진계는 T-motor MN5212 KV420, 전원은 PT 6S B22000 배터리로 구성했습니다.',
    '주익 Root/Tip Chord는 239/191.2 mm, 미익은 241/142 mm이며 주익 입사각 2°, 미익 입사각 0°를 적용했습니다.',
    'V-tail 미익에는 34.3° 상반각을 적용하고 Aileron·Elevator 조종면과 Tilt Servo 장착 공간을 CATIA 조립체에서 간섭 검토했습니다.',
  ],
  FLIGHT: [
    'Pixhawk V6X의 PX4 Actuator 계층에서 후방 리프트 모터, 전방 틸트 모터, Tilt Servo, Aileron과 Elevator 출력을 관리했습니다.',
    '통신 상실은 재접속 후 RTL, Geofence 이탈은 회전익 Hold와 Manual 전환, Quad-chute는 회전익 Hold 전환을 기본 대응으로 설정했습니다.',
    'Offboard 명령 상실 시 Hold 전환 후 Offboard 재진입을 시도하고, 실패 시 RTL로 종료하도록 FSM과 연동했습니다.',
  ],
  SYSTEM: [
    '기체–지상 링크는 SIYI HM30 Air/Ground Module로 구성하고 조종 계통은 ELRS Receiver와 TX16S 조종기를 별도 운용했습니다.',
    'GCS 제어 명령은 HTTP API로 Jetson에 전달되고 ROS 2 노드에서 DDS 기반 PX4 메시지로 변환되어 비행제어기로 전달됩니다.',
    '영상은 제어·Telemetry와 분리하여 A8 mini H.264 Stream을 Jetson GStreamer에서 처리한 뒤 RTSP/UDP로 송출했습니다.',
  ],
  AUTONOMY: [
    'IDLE에서 Home 좌표를 저장하고 QGC Mission Start와 nav_state==MISSION을 임무 시작 조건으로 사용합니다.',
    'Waypoint 구간은 nav_state==LOITER를 확인하며 TRAY·VERTIPORT MOVE는 목표 반경 진입 또는 객체 인식 성공을 완료 조건으로 사용합니다.',
    '구조 완료 뒤 UPLOAD TASK에서 PX4 Mission을 다시 업로드하고 nav_state==MISSION 확인 후 웨이포인트 비행을 재개합니다.',
    '객체 인식이 일정 시간 실패하면 고도를 상승시켜 재탐색하거나 마지막 인식 위치로 복귀하도록 Failsafe를 분기했습니다.',
  ],
  PERCEPTION: [
    'Yaw 정렬은 트레이 사각형의 짧은 변과 화면 수직축 사이 오차로 Yaw 속도 명령을 산출하는 별도 폐루프입니다.',
    '입력은 Bounding Box 중심, 짐벌각, 기체 자세 Quaternion과 고도이며 출력은 NED 수평속도와 Yaw rate 명령입니다.',
    'Tray와 Vertiport 접근에서 서로 다른 YOLO 모델을 사용하고 FSM의 PHASE/TASK에 따라 필요한 인식 노드만 활성화합니다.',
    '다양한 초기 Heading 오차에서 시간에 따른 오차 궤적과 최종 오차 분포를 비교해 정렬 성능을 평가했습니다.',
  ],
  GROUND: [
    'Telemetry는 HTTP API, Control Command는 역방향 HTTP 요청, Video Frame은 RTSP/UDP 경로로 분리했습니다.',
    '센서 그래프는 각 축의 최신 50개 샘플을 순환 버퍼로 유지해 약 12.5초 동안의 변화량을 비교합니다.',
    '통신 상태, 위치·자세와 추정기 이상 여부를 함께 표시해 운용자가 비행 건전성을 판단하도록 구성했습니다.',
    '80 ms 영상 버퍼는 프레임 끊김을 완화하면서 누적 지연이 지속적으로 증가하지 않도록 제한한 값입니다.',
  ],
  VALIDATION: [
    '하부 도어는 Crank Arm으로 지면과 평행하게 좌우 개방되어 그리퍼 작업 범위와 착륙 위치 오차 대응 공간을 확보합니다.',
    '그리퍼는 레일·도르래로 좌우·상하 이동하고 기어 연동으로 양측 집게가 동시에 개폐되도록 구성했습니다.',
    '트레이 형상에 맞춘 파지 성능은 확인했으며 반복 구동 안정성, 장비 경량화와 취약 부위 강건성은 보완 항목입니다.',
    '검증 결과는 해석–부품시험–지상작동–비행시험 순서로 관리해 개별 기술 성공과 전체 임무 통합 성공을 구분했습니다.',
  ],
}
const designNarrative: Record<string, { objective: string; approach: string }> = {
  AIRFRAME: {
    objective: '수직이착륙이 가능한 회전익 운용성과 장거리 이동에 유리한 고정익 순항 성능을 하나의 10 kg급 기체에서 확보하고, 구조장비와 항전장비를 실제로 탑재할 수 있는 제작 가능한 플랫폼을 구현하는 것을 목표로 했습니다.',
    approach: 'Lift-cruise와 전방 Tilt-rotor를 결합한 V-tail 형상을 선정했습니다. CATIA 조립체를 기준으로 동체를 Nose·MID·Tail로 분할하고 주익을 모듈화했으며, XFLR5 공력·안정성 해석값을 형상 결정에 반영한 뒤 모터 마운트 하중시험으로 제작 구조를 확인했습니다.',
  },
  FLIGHT: {
    objective: '동일 기체가 수직이륙, 전진 천이, 고정익 순항, 역천이와 수직착륙을 연속적으로 수행하면서 비행 모드 전환 중에도 자세 안정성과 안전 복구 능력을 유지하도록 하는 것이 목적입니다.',
    approach: 'PX4의 Multicopter·VTOL·Fixed-wing 제어 계층을 하나의 Mission 시퀀스로 연결했습니다. 회전익 PID를 먼저 조정한 뒤 천이 구간의 틸트·가속 응답을 검토했으며, 통신·Geofence·Quad-chute·Offboard 상실 상황은 Hold·Loiter·RTL로 단계적으로 복구하도록 설계했습니다.',
  },
  SYSTEM: {
    objective: '센서 입력, 비행제어, 임무 연산, 영상 처리와 지상 운용이 서로 간섭하지 않으면서 필요한 상태와 명령을 안정적으로 교환하는 통합 시스템을 구축하는 것이 목적입니다.',
    approach: '실시간 비행제어는 Pixhawk V6X, 고부하 임무·비전 연산은 Jetson Orin Nano, 운용 판단은 Electron GCS로 책임을 분리했습니다. PX4–Jetson은 DDS Serial, 상태·명령은 HTTP, 영상은 RTSP/UDP H.264 경로로 분리해 데이터 특성에 맞는 인터페이스를 적용했습니다.',
  },
  AUTONOMY: {
    objective: '조난자 위치 이동, 정밀 접근, 구조장비 작동, 버티포트 복귀와 착륙으로 이어지는 복합 임무를 자동화하면서 일부 노드 오류가 전체 임무 중단으로 확산되지 않도록 하는 것이 목적입니다.',
    approach: '비행의 큰 단계를 PHASE, 반복 가능한 기능을 TASK로 분리하고 ROS 2 LifecycleNode로 필요한 노드만 활성화했습니다. 각 전이는 위치 반경, 객체 인식, 지상고도, PX4 nav_state와 같은 관측 가능한 완료 조건으로 판정하고 Offboard 재진입·재탐색 분기를 추가했습니다.',
  },
  PERCEPTION: {
    objective: 'GPS 위치만으로 제거하기 어려운 최종 접근 오차를 카메라 영상으로 보정해 트레이와 버티포트 중심에 정렬하고 안전하게 하강하도록 하는 것이 목적입니다.',
    approach: 'YOLO의 Bounding Box를 바로 제어에 사용하지 않고 Otsu 이진화·형상 추출, Back Projection, Camera–Body–NED 좌표변환과 Kalman Filter를 순차 적용했습니다. 위치 오차는 Approach PID 속도 명령으로, 사각형 방향 오차는 별도의 Yaw rate 폐루프로 분리했습니다.',
  },
  GROUND: {
    objective: '운용자가 비행 상태, 센서 이상, 임무 진행과 카메라 영상을 한 화면에서 동시에 확인하고 이상 상황을 빠르게 판단할 수 있는 지상 운용 환경을 제공하는 것이 목적입니다.',
    approach: 'PX4 데이터는 5 Hz로 수집하고 HTTP Polling은 250 ms로 제한해 화면 갱신 부하를 관리했습니다. 센서 이력은 50개 샘플로 유지하고 영상은 최대 15 FPS와 80 ms 수신 버퍼를 적용해 실시간성과 화면 안정성 사이의 균형을 맞췄습니다.',
  },
  VALIDATION: {
    objective: '개별 알고리즘의 동작 여부뿐 아니라 제작 기체가 실제 운용 환경에서 구조·제어·인지·임무 기능을 단계적으로 수행할 수 있는지 검증하고 남은 위험을 식별하는 것이 목적입니다.',
    approach: '해석, 부품 하중시험, 구조장비 지상시험, 회전익 PID, 정밀 접근 시험, VTOL 전 과정 비행 순서로 위험을 낮추며 검증했습니다. 완료된 개별 시험과 아직 필요한 전체 미션 통합 비행시험을 구분해 결과를 기록했습니다.',
  },
}
const implementationHeadings: Record<string, string[]> = {
  AIRFRAME: ['형상 및 공력 설계', '구조 제작과 장비 통합', '구조 검증'],
  FLIGHT: ['제어기 구성', '자동비행 시퀀스', '안전 및 복구 로직'],
  SYSTEM: ['시스템 계층 구성', '데이터 인터페이스', '기체–지상 통합'],
  AUTONOMY: ['상태 모델', '임무 전이 조건', 'Failsafe와 임무 복구'],
  PERCEPTION: ['객체 인식과 전처리', '좌표 추정과 유도제어', '성능 평가'],
  GROUND: ['데이터 수집', '상태·영상 시각화', '운용 안정성'],
  VALIDATION: ['구조·장비 시험', '제어·비행 검증', '결과 판정과 보완 계획'],
}

const move = (step: number) => { current.value = (current.value + step + props.features.length) % props.features.length; dragX.value = 0 }
const down = (event: PointerEvent) => { dragging.value = true; wasDragged = false; startX = event.clientX; startY = event.clientY }
const drag = (event: PointerEvent) => {
  if (!dragging.value) return
  const deltaX = event.clientX - startX
  const deltaY = event.clientY - startY
  if (!wasDragged && Math.abs(deltaY) > Math.abs(deltaX)) return
  dragX.value = deltaX
  if (Math.abs(deltaX) > 6) {
    wasDragged = true
    const stage = event.currentTarget as HTMLElement
    if (!stage.hasPointerCapture(event.pointerId)) stage.setPointerCapture(event.pointerId)
  }
}
const up = () => {
  if (!dragging.value) return
  dragging.value = false
  if (dragX.value > 36) move(-1)
  else if (dragX.value < -36) move(1)
  else dragX.value = 0
}
const cancelDrag = () => { dragging.value = false; dragX.value = 0 }
const open = (feature: Feature, index: number, event: Event) => {
  if (wasDragged) return
  if (index !== current.value) {
    current.value = index
    dragX.value = 0
    return
  }
  const card = event.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()
  const paperWidth = window.innerWidth <= 600 ? Math.min(260, window.innerWidth - 40) : Math.min(360, window.innerWidth * .3)
  const paperHeight = paperWidth * Math.SQRT2
  const paperLeft = window.innerWidth <= 600 ? (window.innerWidth - paperWidth) / 2 : Math.max(32, window.innerWidth * .06)
  const paperTop = window.innerWidth <= 600 ? 24 : (window.innerHeight - paperHeight) / 2
  detailOrigin.value = {
    '--feature-top': `${rect.top}px`,
    '--feature-right': `${window.innerWidth - rect.right}px`,
    '--feature-bottom': `${window.innerHeight - rect.bottom}px`,
    '--feature-left': `${rect.left}px`,
    '--paper-scale-x': rect.width / paperWidth,
    '--paper-scale-y': rect.height / paperHeight,
    '--paper-width': `${paperWidth}px`,
    '--paper-height': `${paperHeight}px`,
    '--paper-left': `${paperLeft}px`,
    '--paper-top': `${paperTop}px`,
    '--paper-move-x': `${rect.left - paperLeft}px`,
    '--paper-move-y': `${rect.top - paperTop}px`,
    '--card-bg': cardColors[index % cardColors.length].bg,
    '--card-fg': cardColors[index % cardColors.length].fg,
    '--card-accent': cardColors[index % cardColors.length].accent,
  } as CSSProperties
  showHint.value = false
  detailHasTurned.value = false
  selected.value = feature
}
const close = () => { if (pageTurnTimer) clearTimeout(pageTurnTimer); pageTurnOut.value = null; detailHasTurned.value = false; selected.value = null }
const moveDetail = (step: number) => {
  if (pageTurnOut.value) return
  const direction = step > 0 ? 1 : -1
  const turn = (remaining: number) => {
    detailDirection.value = direction > 0 ? 'page-next' : 'page-prev'
    pageTurnOut.value = direction > 0 ? 'page-out-next' : 'page-out-prev'
    pageTurnTimer = setTimeout(() => {
      current.value = (current.value + direction + props.features.length) % props.features.length
      selected.value = props.features[current.value]
      const color = cardColors[current.value % cardColors.length]
      detailOrigin.value = { ...detailOrigin.value, '--card-bg': color.bg, '--card-fg': color.fg, '--card-accent': color.accent } as CSSProperties
      detailDragX.value = 0
      detailHasTurned.value = true
      pageTurnOut.value = null
      if (remaining > 1) pageTurnTimer = setTimeout(() => turn(remaining - 1), 45)
    }, 380)
  }
  turn(Math.abs(step))
}
const detailDown = (event: PointerEvent) => { detailDragging.value = true; detailStartX = event.clientX }
const detailMove = (event: PointerEvent) => {
  if (!detailDragging.value) return
  detailDragX.value = event.clientX - detailStartX
  const card = event.currentTarget as HTMLElement
  if (!card.hasPointerCapture(event.pointerId)) card.setPointerCapture(event.pointerId)
}
const detailUp = () => {
  if (!detailDragging.value) return
  detailDragging.value = false
  if (detailDragX.value < -45) moveDetail(1)
  else if (detailDragX.value > 45) moveDetail(-1)
  else detailDragX.value = 0
}
const detailMedia = (feature: Feature): DetailMedia[] => [
  ...(feature.images ?? []).slice(1).map((src, index) => ({ type: 'image' as const, src, caption: `${feature.title} 개발 자료 ${index + 2}` })),
  ...(feature.videos ?? []).map(video => ({ type: 'video' as const, src: video.src, poster: video.poster, caption: video.title })),
]
const allDetails = (feature: Feature) => [...(feature.details ?? []), ...(reportDetails[feature.tag] ?? [])]
const implementationGroups = (feature: Feature) => {
  const details = allDetails(feature)
  const size = Math.ceil(details.length / 3)
  return implementationHeadings[feature.tag].map((heading, index) => ({ heading, items: details.slice(index * size, (index + 1) * size) })).filter(group => group.items.length)
}
const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }
onMounted(() => document.addEventListener('keydown', escape))
onUnmounted(() => { if (pageTurnTimer) clearTimeout(pageTurnTimer); document.removeEventListener('keydown', escape); document.body.style.overflow = '' })
watch(selected, value => { document.body.style.overflow = value ? 'hidden' : '' })
const styleFor = (index: number): CSSProperties => {
  let offset = index - current.value
  const count = props.features.length
  if (offset > count / 2) offset -= count
  if (offset < -count / 2) offset += count
  const distance = Math.abs(offset)
  const spread = offset * 170 + dragX.value * .22
  const arc = distance * distance * 6
  const tilt = offset * 3
  const scale = Math.max(.92, 1 - distance * .025)
  const color = cardColors[index % cardColors.length]
  return { zIndex: 20 - distance, opacity: Math.max(.48, 1 - distance * .14), pointerEvents: 'auto', '--card-bg': color.bg, '--card-fg': color.fg, '--card-accent': color.accent, transform: `translateX(${spread}px) translateY(${arc}px) rotate(${tilt}deg) scale(${scale})`, filter: `brightness(${Math.max(.7,1-distance*.08)})` } as CSSProperties
}
</script>

<template>
  <div class="feature-orbit">
    <p v-if="showHint" class="feature-orbit-tip"><span class="desktop-tip">카드를 눌러 기술 상세를 확인하세요</span><span class="mobile-tip">카드를 탭하면 상세 · 좌우로 밀어 넘기기</span></p>
    <div class="feature-orbit-stage" :class="{ dragging }" @pointerdown="down" @pointermove="drag" @pointerup="up" @pointercancel="cancelDrag">
      <article v-for="(feature,index) in features" :key="feature.title" :style="styleFor(index)" :class="{dragging:dragging&&index===current}" role="button" :tabindex="index===current?0:-1" @click="open(feature,index,$event)" @keydown.enter="open(feature,index,$event)">
        <i class="book-spine"/><FeatureIcon :tag="feature.tag"/><small>{{feature.tag}}</small><h3><span class="book-number">{{String(index+1).padStart(2,'0')}}</span>{{feature.title}}</h3><p>{{feature.text}}</p><span class="feature-open">기술 상세 보기 ↗</span>
      </article>
    </div>
    <div class="feature-orbit-controls"><button @click="move(-1)">← 이전 기능</button><span>{{current+1}} / {{features.length}}</span><button @click="move(1)">다음 기능 →</button></div>
    <div v-if="selected" class="feature-detail-backdrop" :style="detailOrigin" role="dialog" aria-modal="true" :aria-label="selected.title">
      <button class="feature-detail-close" aria-label="기술 상세 닫기" @click="close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <button v-for="item in stackedDetails" :key="`stack-${item.feature.tag}`" type="button" class="feature-detail-stack-card" :style="item.style" :disabled="Boolean(pageTurnOut)" :aria-label="`${item.feature.title} 카드로 이동`" @click="moveDetail(item.offset)">
        <small>{{ String(item.index + 1).padStart(2, '0') }}</small>
        <span>{{ item.feature.title }}</span>
      </button>
      <article class="feature-detail-card" :class="[{ 'detail-dragging': detailDragging, 'detail-steady': detailHasTurned }, pageTurnOut]" :style="{ '--book-drag': `${detailDragX}px` }" @pointerdown="detailDown" @pointermove="detailMove" @pointerup="detailUp" @pointercancel="detailUp">
        <i class="book-spine"/><div :key="selected.title" class="feature-cover-content" :class="detailDirection"><FeatureIcon :tag="selected.tag"/><small>{{selected.tag}}</small><h3><span class="book-number">{{String(current+1).padStart(2,'0')}}</span>{{selected.title}}</h3><p>{{selected.text}}</p></div>
      </article>
      <article :key="selected.title" class="feature-detail-copy">
        <small>ARECADA · 기술 상세</small><h3>{{selected.title}}</h3>
        <figure v-if="selected.images?.[0]" class="feature-detail-hero"><img :src="selected.images[0]" :alt="`${selected.title} 대표 사진`"><figcaption>그림 1. {{selected.title}} 대표 개발 자료</figcaption></figure>
        <section class="paper-abstract"><h4>1. 설계 목적</h4><p>{{designNarrative[selected.tag].objective}}</p></section>
        <section v-if="selected.flow" class="paper-section"><span>2. 설계 방향 및 개발 흐름</span><p class="design-approach">{{designNarrative[selected.tag].approach}}</p><code>{{selected.flow}}</code></section>
        <TechnicalEvidence :tag="selected.tag" />
        <section v-if="selected.details" class="feature-implementation">
          <span>4. 구현 방법</span>
          <div class="implementation-groups">
            <section v-for="group in implementationGroups(selected)" :key="group.heading" class="implementation-group">
              <h5>{{group.heading}}</h5>
              <ul><li v-for="item in group.items" :key="item">{{item}}</li></ul>
            </section>
          </div>
        </section>
        <section v-if="detailMedia(selected).length" class="feature-records"><span>5. 개발 및 실험 기록</span><div><figure v-for="(media,index) in detailMedia(selected)" :key="media.src" class="feature-inline-media" :class="{ 'autonomy-development-2': selected.tag === 'AUTONOMY' && index === 0 }"><img v-if="media.type==='image'" :src="media.src" :alt="media.caption" loading="lazy"><video v-else :src="media.src" :poster="media.poster" controls autoplay muted loop playsinline preload="metadata" :aria-label="media.caption"/><figcaption>그림 {{index+3}}. {{media.caption}}</figcaption></figure></div></section>
        <section v-if="selected.result" class="paper-conclusion"><span>6. 결과 및 고찰</span><p>{{selected.result}}</p></section>
      </article>
    </div>
  </div>
</template>
