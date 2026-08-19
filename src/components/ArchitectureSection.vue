<script setup lang="ts">
import SectionHeading from './SectionHeading.vue'

const validationRows = [
  { item: '정밀 접근·착륙', multicopter: 'verified', sitl: '—', aircraft: 'transfer', ground: '—', evidence: '평균 Yaw 오차 2.59°' },
  { item: 'VTOL 비행 시퀀스', multicopter: '—', sitl: 'verified', aircraft: 'verified', ground: 'verified', evidence: '이륙–천이–순항–역천이–착륙' },
  { item: '도어·3단 그리퍼', multicopter: '—', sitl: '—', aircraft: 'integrated', ground: 'verified', evidence: 'Actuator 3–6 구동 및 중립 복귀' },
  { item: '영상 인식·송출', multicopter: 'verified', sitl: '—', aircraft: 'integrated', ground: 'verified', evidence: 'RTSP–YOLO–UDP H.264–QGC' },
]

const statusLabel: Record<string, string> = {
  verified: '검증',
  integrated: '통합',
  transfer: '이관',
  '—': '—',
}
</script>

<template>
  <section id="system" class="section anchor architecture"><div class="shell">
    <SectionHeading eyebrow="03 / 시스템 구조" title="아이콘으로 보는 소프트웨어 구조" description="센서 입력부터 비행제어, 임무 연산, 지상 통제와 구조장비까지 실제 데이터 흐름을 기준으로 정리했습니다."/>
    <div class="system-diagram reveal">
      <div class="diagram-layout">
        <section class="architecture-domain aircraft-domain">
          <p class="domain-label"><b>01</b> AIRCRAFT EDGE <span>Onboard System</span></p>
          <div class="edge-pipeline">
            <div class="service-column input-services">
              <small>DATA SOURCES</small>
              <article class="architecture-service product-service"><i><img src="/media/hardware/smc-2000.png" alt="SMC-2000 RTK GPS 제품 이미지"></i><div><b>Navigation</b><span>RTK GPS · IMU · LiDAR</span></div></article>
              <article class="architecture-service product-service"><i><img src="/media/hardware/siyi-a8-mini.jpg" alt="SIYI A8 mini 공식 제품 이미지"></i><div><b>SIYI A8 mini</b><span>RTSP Video Stream</span></div></article>
            </div>
            <div class="flow-connector"><span>Sensor Data<br>RTSP</span><b>→</b></div>
            <div class="service-column compute-services">
              <small>FLIGHT & MISSION COMPUTE</small>
              <article class="architecture-service brand-service"><i><img src="/media/brands/px4-symbol.png" alt="PX4 공식 로고"></i><div><b>PX4 Autopilot</b><span>Pixhawk V6X · uORB</span></div></article>
              <div class="internal-link"><b>↕</b><span>Micro XRCE-DDS · MAVLink</span></div>
              <div class="compute-boundary"><em>COMPANION COMPUTER</em><article class="architecture-service brand-service"><i><img src="/media/brands/nvidia-logo.png" alt="NVIDIA 공식 로고"></i><div><b>Jetson Orin Nano</b><span>YOLO · Mission FSM</span></div></article><article class="architecture-service brand-service compact"><i><img src="/media/brands/ros-logo.svg" alt="ROS 공식 로고"></i><div><b>ROS 2 Humble</b><span>LifecycleNode · px4_msgs</span></div></article></div>
            </div>
            <div class="flow-connector"><span>VehicleCommand<br>Actuator Set</span><b>→</b></div>
            <div class="service-column output-services">
              <small>VEHICLE & PAYLOAD</small>
              <article class="architecture-service aircraft-service"><i><img src="/media/brands/arecada-aircraft-blueprint.png" alt="ARECADA VTOL"></i><div><b>ARECADA VTOL</b><span>Lift · Cruise · Tilt</span></div></article>
              <article class="architecture-service arecada-service"><i><img src="/media/brands/arecada-flight-symbol.svg" alt="ARECADA 브랜드 심볼"></i><div><b>Rescue Payload</b><span>Door · 3-stage Gripper</span></div></article>
            </div>
          </div>
        </section>

        <div class="ground-link"><span>Telemetry · HTTP</span><b>⇄</b><span>UDP H.264 · ACK</span></div>

        <section class="architecture-domain ground-domain">
          <p class="domain-label"><b>02</b> GROUND SEGMENT <span>Operator System</span></p>
          <div class="ground-services"><article class="architecture-service brand-service"><i><img src="/media/brands/qgroundcontrol.svg" alt="QGroundControl 공식 로고"></i><div><b>QGroundControl</b><span>Mission · Video · MAVLink</span></div></article><article class="architecture-service arecada-service"><i><img src="/media/brands/arecada-flight-symbol.svg" alt="ARECADA 브랜드 심볼"></i><div><b>ARECADA GCS</b><span>Electron · Telemetry · ACK</span></div></article><div class="operator-box"><small>OPERATOR FUNCTIONS</small><span>Arm / Disarm</span><span>VTOL Transition</span><span>Flight Mode</span><span>Camera View</span></div></div>
        </section>
      </div>
      <footer class="protocol-legend"><b>DATA FLOW</b><span><i class="sensor-dot"></i>Sensor / Video</span><span><i class="control-dot"></i>Command / ACK</span><span><i class="telemetry-dot"></i>Telemetry / State</span><code>PX4 ↔ Jetson: DDS + MAVLink &nbsp;|&nbsp; Jetson ↔ GCS: HTTP + UDP H.264</code></footer>
    </div>
    <p class="figure-caption"><b>Fig. 1.</b> ARECADA 복합형 VTOL의 센서, 비행제어, 임무 연산 및 지상 운용 시스템 구성.</p>

    <section class="validation-figure reveal" aria-labelledby="validation-title">
      <header><div><small>VALIDATION EVIDENCE</small><h3 id="validation-title">시험 환경별 기능 검증 범위</h3></div><p>시험기 → Gazebo SITL → 지상시험 → 실기체</p></header>
      <div class="result-summary">
        <article><strong>10 <small>kg급</small></strong><span>자체 설계·제작 기체</span></article>
        <article><strong>15 <small>min</small></strong><span>회전익 최대 체공시간</span></article>
        <article><strong>2.59 <small>deg</small></strong><span>시험기 평균 최종 Yaw 오차</span></article>
      </div>
      <div class="table-caption"><p><b>Table 1.</b> 시험 환경별 시스템 검증 현황</p><small>이관: 시험기 검증 후 본 기체 적용 단계 · 통합: 장비와 소프트웨어의 결합 완료 단계</small></div>
      <div class="validation-table-wrap">
        <table class="validation-table">
          <thead><tr><th>기능</th><th>멀티콥터 시험기</th><th>Gazebo SITL</th><th>ARECADA VTOL</th><th>지상시험</th><th>검증 근거</th></tr></thead>
          <tbody><tr v-for="row in validationRows" :key="row.item"><th>{{row.item}}</th><td v-for="key in (['multicopter','sitl','aircraft','ground'] as const)" :key="key"><span :class="['validation-status',row[key]]">{{statusLabel[row[key]]}}</span></td><td>{{row.evidence}}</td></tr></tbody>
        </table>
      </div>
    </section>
  </div></section>
</template>
