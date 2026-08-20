<script setup lang="ts">
import SectionHeading from './SectionHeading.vue'

</script>

<template>
  <section id="system" class="section anchor architecture"><div class="shell">
    <SectionHeading eyebrow="04 / 시스템 구조" title="아이콘으로 보는 소프트웨어 구조" description="센서 입력부터 비행제어, 임무 연산, 지상 통제와 구조장비까지 실제 데이터 흐름을 기준으로 정리했습니다."/>
    <div class="system-diagram aws-architecture reveal">
      <header class="diagram-header"><div><small>ARECADA CLOUD / EDGE MAP</small><b>Runtime System Architecture</b></div><span><i></i> OPERATIONAL FLOW</span></header>
      <div class="diagram-layout">
        <section class="architecture-domain aircraft-domain">
          <p class="domain-label"><b>01</b> AIRCRAFT EDGE <span>Onboard Runtime Boundary</span></p>
          <div class="edge-pipeline">
            <div class="service-column input-services">
              <small>01 · DATA SOURCES</small>
              <article class="architecture-service product-service"><i><img src="/media/hardware/smc-2000.png" alt="SMC-2000 RTK GPS 제품 이미지"></i><div><b>Navigation</b><span>RTK GPS · IMU · LiDAR</span></div></article>
              <article class="architecture-service product-service"><i><img src="/media/hardware/siyi-a8-mini.jpg" alt="SIYI A8 mini 공식 제품 이미지"></i><div><b>SIYI A8 mini</b><span>RTSP Video Stream</span></div></article>
            </div>
            <div class="flow-connector"><span>Sensor Data<br>RTSP</span><i class="flow-line"></i></div>
            <div class="service-column compute-services">
              <small>02 · FLIGHT & MISSION COMPUTE</small>
              <article class="architecture-service brand-service"><i><img src="/media/brands/px4-symbol.png" alt="PX4 공식 로고"></i><div><b>PX4 Autopilot</b><span>Pixhawk V6X · uORB</span></div></article>
              <div class="internal-link"><i class="vertical-line"></i><span>Micro XRCE-DDS · MAVLink</span></div>
              <div class="compute-boundary"><em>COMPANION COMPUTER</em><article class="architecture-service brand-service"><i><img src="/media/brands/nvidia-logo.png" alt="NVIDIA 공식 로고"></i><div><b>Jetson Orin Nano</b><span>YOLO · Mission FSM</span></div></article><article class="architecture-service brand-service compact"><i><img src="/media/brands/ros-logo.svg" alt="ROS 공식 로고"></i><div><b>ROS 2 Humble</b><span>LifecycleNode · px4_msgs</span></div></article></div>
            </div>
            <div class="flow-connector"><span>VehicleCommand<br>Actuator Set</span><i class="flow-line"></i></div>
            <div class="service-column output-services">
              <small>03 · VEHICLE & PAYLOAD</small>
              <article class="architecture-service aircraft-service"><i><img src="/media/aircraft-hero.webp" alt="ARECADA VTOL 실제 기체"></i><div><b>ARECADA VTOL</b><span>Lift · Cruise · Tilt</span></div></article>
              <article class="architecture-service arecada-service"><i><img src="/media/brands/arecada-flight-symbol.svg" alt="ARECADA 브랜드 심볼"></i><div><b>Rescue Payload</b><span>Door · 3-stage Gripper</span></div></article>
            </div>
          </div>
        </section>

        <div class="ground-link"><span>Telemetry · HTTP</span><i class="bidirectional-line"></i><span>UDP H.264 · ACK</span></div>

        <section class="architecture-domain ground-domain">
          <p class="domain-label"><b>02</b> GROUND SEGMENT <span>Operator Runtime Boundary</span></p>
          <div class="ground-services"><article class="architecture-service brand-service"><i><img src="/media/brands/qgroundcontrol.svg" alt="QGroundControl 공식 로고"></i><div><b>QGroundControl</b><span>Mission · Video · MAVLink</span></div></article><article class="architecture-service arecada-service"><i><img src="/media/brands/arecada-flight-symbol.svg" alt="ARECADA 브랜드 심볼"></i><div><b>ARECADA GCS</b><span>Electron · Telemetry · ACK</span></div></article><div class="operator-box"><small>OPERATOR FUNCTIONS</small><span>Arm / Disarm</span><span>VTOL Transition</span><span>Flight Mode</span><span>Camera View</span></div></div>
        </section>
      </div>
      <footer class="protocol-legend"><b>DATA FLOW</b><span><i class="sensor-dot"></i>Sensor / Video</span><span><i class="control-dot"></i>Command / ACK</span><span><i class="telemetry-dot"></i>Telemetry / State</span><code>PX4 ↔ Jetson: DDS + MAVLink &nbsp;|&nbsp; Jetson ↔ GCS: HTTP + UDP H.264</code></footer>
    </div>
  </div></section>
</template>
