<script setup lang="ts">
interface FlowNode { label: string; meta: string; icon?: string }
interface Evidence { heading: string; flow: FlowNode[]; columns: string[]; rows: string[][] }

const props = defineProps<{ tag: string }>()

const evidence: Record<string, Evidence> = {
  AIRFRAME: {
    heading: '설계 기준 및 기체 제원',
    flow: [
      { label: 'CATIA', meta: '형상·조립체 설계' }, { label: 'XFLR5', meta: '공력·안정성 해석' },
      { label: '구조 제작', meta: 'PLA-LW·카본 파이프' }, { label: '하중시험', meta: '정적·동적·반복 틸트' },
    ],
    columns: ['검토 항목', '설계값', '설계 의미'],
    rows: [['기체 형식', 'Lift-cruise & Tilt-rotor VTOL', '수직이착륙과 고정익 순항 결합'], ['전체 중량', '10 kg', '항전장비 포함 제작 기체'], ['날개 면적', '0.47 m²', 'XFLR5 해석 모델 기준'], ['실속 속도', '15.1 m/s', '저속 운용 한계'], ['순항 속도', '22.4 m/s', '받음각 1.9° 조건'], ['익형', 'SD7062 / NACA0012', '주익 / V-tail 미익']],
  },
  FLIGHT: {
    heading: 'PX4 비행 시퀀스와 안전 대응',
    flow: [
      { label: '수직이륙', meta: 'Multicopter' }, { label: '전진 천이', meta: 'Tilt·가속' },
      { label: '고정익 비행', meta: 'Position·Attitude' }, { label: '역천이', meta: '감속·Lift motor' }, { label: '수직착륙', meta: 'Multicopter' },
    ],
    columns: ['이상 상황', '감지 조건', '대응 로직'],
    rows: [['배터리', '전압 임계값 이하', 'RTL'], ['통신 상실', 'GCS·조종기 연결 불안정', '재접속 후 실패 시 RTL'], ['Geofence', '설정 비행구역 이탈', '회전익 Hold → Manual 판단'], ['Quad-chute', '천이·고정익 자세 불안정', '회전익 Hold'], ['Offboard 상실', '제어 명령 중단', 'Hold → 재진입 → 실패 시 RTL']],
  },
  SYSTEM: {
    heading: '기체–지상 런타임 아키텍처',
    flow: [
      { label: '항법·영상 센서', meta: 'RTK·IMU·LiDAR·A8 mini' },
      { label: 'PX4', meta: '상태추정·비행제어', icon: '/media/brands/px4-symbol.png' },
      { label: 'Jetson', meta: '임무·비전 연산', icon: '/media/brands/nvidia-logo.png' },
      { label: 'HM30', meta: 'Telemetry·Video Link' },
      { label: 'GCS', meta: '운용·상태 감시', icon: '/media/brands/qgroundcontrol.svg' },
    ],
    columns: ['구간', '인터페이스', '전달 데이터'],
    rows: [['PX4 ↔ Jetson', 'TELEM2 · DDS Serial', 'PX4 message·제어 명령'], ['Jetson ↔ GCS', 'HTTP API', 'Telemetry·Control Command'], ['Camera → GCS', 'H.264 · RTSP/UDP', '1920×1080 영상'], ['기체 ↔ 지상', 'SIYI HM30', '데이터링크·영상링크']],
  },
  AUTONOMY: {
    heading: 'PHASE–TASK 임무 상태 전이',
    flow: [{ label: 'IDLE', meta: 'Home 저장' }, { label: 'MISSION', meta: 'Waypoint' }, { label: 'TRAY', meta: 'Move·Approach·Gripper' }, { label: 'MISSION', meta: '재업로드' }, { label: 'VERTIPORT', meta: 'Move·Approach' }, { label: 'LAND', meta: 'Auto Land' }],
    columns: ['PHASE / TASK', '주요 동작', '완료 조건'],
    rows: [['IDLE', 'Home 좌표 저장', 'QGC Start·nav_state=MISSION'], ['TRAY / MOVE', '조난자 LLA 이동', '목표 반경 진입 또는 인식 성공'], ['TRAY / APPROACH', 'YOLO·Yaw 정렬·하강', '지상고도 1.5 m 이하'], ['TRAY / GRIPPER', 'Land 상태·그리퍼 작동', '구조 여부 확인'], ['MISSION / UPLOAD', 'PX4 Mission 재업로드', 'nav_state=MISSION'], ['VERTIPORT / APPROACH', '모델 교체·정밀 유도', '지상고도 1.5 m 이하']],
  },
  PERCEPTION: {
    heading: '영상 기반 정밀 접근 연산',
    flow: [{ label: 'YOLO', meta: 'Bounding Box' }, { label: '형상 추출', meta: 'Otsu·Morphology' }, { label: '역투영', meta: 'Pixel·Altitude' }, { label: '좌표 변환', meta: 'Camera→Body→NED' }, { label: 'Kalman Filter', meta: '중심점 안정화' }, { label: 'PID', meta: 'Velocity·Yaw rate' }],
    columns: ['연산 단계', '입력', '출력'],
    rows: [['객체 검출', 'A8 mini 영상', 'Bounding Box 중심·신뢰도'], ['Yaw 정렬', '사각형 짧은 변', '-90°~+90° 오차각'], ['Back Projection', '중심 픽셀·고도', '카메라 기준 상대 위치'], ['자세 보정', '짐벌각·Quaternion', 'NED 상대 위치'], ['접근 제어', 'Filtered Center Point', 'NED 속도·Yaw rate']],
  },
  GROUND: {
    heading: 'GCS 데이터 수집 및 표시 주기',
    flow: [{ label: 'PX4', meta: '5 Hz 수집', icon: '/media/brands/px4-symbol.png' }, { label: 'ROS 2', meta: 'PX4 Messages', icon: '/media/brands/ros-logo.svg' }, { label: 'HTTP API', meta: '250 ms Polling' }, { label: 'Electron GCS', meta: '최대 4 Hz 갱신' }],
    columns: ['표시 항목', '설정값', '운용 목적'],
    rows: [['센서 그래프', '50 samples · 약 12.5초', '단기 응답 추세 확인'], ['영상', '1920×1080 · 최대 15 FPS', '인식·접근 상황 감시'], ['영상 버퍼', '80 ms', '끊김 완화·누적 지연 제한'], ['상태 데이터', 'IMU·자세·고도·속도·Motor·EKF', '기체 건전성 판단']],
  },
  VALIDATION: {
    heading: '단계별 시험 및 검증 결과',
    flow: [{ label: '해석', meta: 'XFLR5' }, { label: '부품시험', meta: 'Motor mount' }, { label: '지상시험', meta: 'Door·Gripper' }, { label: '비행시험', meta: 'PID·Transition' }, { label: '후속 검증', meta: '통합 Mission' }],
    columns: ['검증 대상', '시험 방법', '결과 / 상태'],
    rows: [['공력·안정성', 'XFLR5 Cm-α·CL/CD 검토', '공력 특성 양호'], ['모터 마운트', '정적·동적 하중·반복 틸트', '운용 환경 모사 시험'], ['Yaw 정렬', '다양한 초기 오차 비행', '평균 최종 오차 2.59°'], ['VTOL 시퀀스', '장비 장착 전·후 자동비행', '전 과정 성공'], ['전체 미션 코드', '기체 통합 비행시험', '후속 검증 항목']],
  },
}

const spec = evidence[props.tag]
</script>

<template>
  <section class="technical-evidence" :aria-label="spec.heading">
    <h4>3. {{ spec.heading }}</h4>
    <figure class="technical-flow-figure">
      <div class="technical-flow" role="img" :aria-label="`${spec.heading} 흐름도`">
        <template v-for="(node,index) in spec.flow" :key="node.label + index">
          <article class="technical-node">
            <img v-if="node.icon" :src="node.icon" alt="">
            <span v-else>{{ String(index + 1).padStart(2, '0') }}</span>
            <div><b>{{ node.label }}</b><small>{{ node.meta }}</small></div>
          </article>
          <i v-if="index < spec.flow.length - 1" class="technical-arrow" aria-hidden="true" />
        </template>
      </div>
      <figcaption>그림 2. {{ spec.heading }} 흐름도</figcaption>
    </figure>
    <div class="technical-table-wrap">
      <table><caption>표 1. {{ spec.heading }}</caption><thead><tr><th v-for="column in spec.columns" :key="column">{{ column }}</th></tr></thead><tbody><tr v-for="(row,index) in spec.rows" :key="index"><td v-for="(cell,cellIndex) in row" :key="cellIndex">{{ cell }}</td></tr></tbody></table>
    </div>
  </section>
</template>
