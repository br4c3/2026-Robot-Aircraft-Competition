export const githubUrl = 'https://github.com/br4c3/2026-Robot-Aircraft-Competition';

export interface HardwareItem {
  name: string;
  category: string;
  description: string;
  spec: string;
  icon: string;
  image?: string;
  source?: string;
}

export interface MissionItem {
  number: string;
  title: string;
  objective: string;
  technologies: string[];
  approach: string;
  result: string;
}

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
  github: string;
}

export interface GalleryItem {
  category: string;
  title: string;
  caption: string;
  image: string;
  video?: string;
}

export const hardware: HardwareItem[] = [
  { name: 'ARECADA 복합형 VTOL', category: '직접 설계·제작', description: 'CATIA와 XFLR5로 형상·공력·안정성을 검토하고, V-tail 동체와 주익, Lift-cruise 추진계, Tilt-rotor 구동부를 직접 제작한 기체', spec: '10 kg급 · 회전익 체공 15분', icon: 'aircraft', image: '/media/aircraft-hero.webp' },
  { name: '1차 예선 기술 설계 검증', category: '2026 로봇항공기대회', description: '기체 형상, 임무 수행 구조, 비행제어 및 자율비행 시스템의 기술개발계획을 제출해 1차 설계 심사를 통과했습니다.', spec: '기술개발계획서 심사 통과 · 본선 개발', icon: 'result', image: '/media/preliminary-pass.webp' },
  { name: 'CUAV Pixhawk V6X', category: '비행제어', description: 'PX4 기반 자세·항법·액추에이터 제어와 VTOL 천이·역천이를 담당하는 비행제어장치', spec: 'PX4 Autopilot · FMUv6X', icon: 'chip', image: '/media/hardware/pixhawk-v6x.png', source: 'CUAV 공식 이미지' },
  { name: 'Jetson Orin Nano', category: '임무 연산', description: 'ROS 2 임무 FSM, 영상 인식, 정밀 접근과 GCS 통신을 수행하는 동반 컴퓨터', spec: 'ROS 2 Companion Computer', icon: 'compute', image: '/media/hardware/jetson-orin-nano.jpg', source: 'NVIDIA 공식 이미지' },
  { name: 'RTK / GNSS', category: '항법', description: '정밀 위치 추정을 위한 SMC-2000 RTK GPS와 UBLOX GPS Compass', spec: 'SMC-2000 · UBLOX', icon: 'location', image: '/media/hardware/smc-2000.png', source: 'SYNEREX 공식 이미지' },
  { name: '1D LiDAR & IMU', category: '센서', description: '저고도 정밀 접근을 위한 고도 측정과 기체 상태 추정 센서', spec: 'Range · Attitude', icon: 'sensor' },
  { name: 'SIYI HM30', category: '통신', description: '에어·그라운드 모듈로 Telemetry와 영상 링크를 구성', spec: 'Telemetry · Video', icon: 'radio', image: '/media/hardware/siyi-hm30-product.png', source: 'SIYI 공식 이미지 기반 제품 컷' },
  { name: 'SIYI A8 mini', category: '비전', description: 'YOLO 객체 인식과 정밀 접근에 사용하는 짐벌 카메라', spec: 'Gimbal Camera', icon: 'camera', image: '/media/hardware/siyi-a8-mini.jpg', source: 'SIYI 공식 이미지' },
  { name: 'PT-B22000 6S', category: '전원', description: '추진계와 항전장비에 전력을 공급하는 LiPo 배터리 시스템', spec: '22.2 V · 22,000 mAh', icon: 'battery', image: '/media/hardware/pt-b22000.jpg', source: '제품 판매 페이지 이미지' },
];

export const airframeDesign = [
  {
    step: '01',
    title: '분할형 동체 설계',
    text: '동체를 Nose, MID, Tail 3개 구간으로 나누고 각 구간을 전·후 파트로 분할했습니다. 대형 동체를 제작 가능한 크기로 나누면서 내부 장비 접근성과 조립성을 확보했습니다.',
    meta: 'Nose · MID · Tail / Front · Back',
  },
  {
    step: '02',
    title: '모듈형 주익 구성',
    text: '좌·우 주익을 루트, 동체 연결부, 모터 장착부, 팁 1–4로 세분화했습니다. 에일러론 서보면과 우측 Winglet까지 별도 부품으로 설계해 출력·교체·정비가 가능하도록 구성했습니다.',
    meta: 'Root · Connector · Motor · Tip 1–4 · Aileron',
  },
  {
    step: '03',
    title: '구조장비 내장 설계',
    text: '동체 하부 개폐 도어와 레일·풀리·기어 방식의 3단 그리퍼를 동체 중앙부에 통합했습니다. 도어 개방·폐쇄 조립체와 서보 마운트까지 CATProduct로 간섭을 검토했습니다.',
    meta: 'Door Assembly · Rail · Pulley · 3-stage Gripper',
  },
  {
    step: '04',
    title: '제작 데이터 전환',
    text: 'CATIA 원본을 CATShape와 STL로 변환하고 Cura에서 실제 출력용 G-code를 생성했습니다. 동체 파트는 0.2 mm 레이어로 슬라이싱했으며 파트별 예상 출력시간은 약 5.3–11.6시간입니다.',
    meta: 'CATIA → STL → Cura G-code / 0.2 mm',
  },
  {
    step: '05',
    title: '반복 설계와 개선',
    text: '그리퍼는 1차부터 5차까지 Holder, Rail, Gear, Connector 형상을 반복 수정했습니다. 최종 단계에서는 Nose·MID·Tail 동체와 주익 루트까지 함께 불러와 실제 수납과 작동 공간을 검토했습니다.',
    meta: 'Gripper Revision 1–5',
  },
];

export const fabricationParts = [
  {
    category: '조종면 연결',
    parts: ['1 mm 링키지 강선', '메탈 RC 턴버클·로드 링크'],
    use: '서보의 운동을 에일러론 등 조종면에 전달하는 기계식 링키지 구성',
  },
  {
    category: '체결·조립',
    parts: ['M3–M6 볼트·너트', 'M8·M10 나일론 락너트', '인서트 너트'],
    use: '주익 연결부, 모터·서보 마운트와 출력 부품의 풀림 방지 및 반복 조립',
  },
  {
    category: '구조장비 구동',
    parts: ['RDS3225 디지털 서보', 'GT2 20T·5 mm 풀리'],
    use: '하부 도어와 레일·풀리 기반 그리퍼 구조의 구동 및 동력 전달',
  },
  {
    category: '항전·통신 조립',
    parts: ['SMA 수 플러그·암 벌크헤드', 'P068 방열판', '벨크로 테이프'],
    use: '안테나 연결, 전자장비 방열과 동체 내부 장비 고정·정비성 확보',
  },
  {
    category: '제작 설비·소모품',
    parts: ['Ender-3 V3 Plus 핫엔드 어댑터', '프린터 압출 키트', '글루건 심'],
    use: '동체와 구조장비 출력·조립에 사용한 3D 프린터 정비 부품 및 제작 소모품',
  },
];

export const softwareFeatures = [
  { title: '기체 설계', images: ['/media/aircraft-hero.webp','/media/competition-aircraft-upright.webp','/media/hardware-check.webp'], text: 'CATIA로 10 kg급 V-tail 복합형 VTOL을 설계하고, XFLR5 해석을 통해 공력 특성과 종안정성을 검토한 뒤 실제 기체로 제작했습니다.', tag: 'AIRFRAME', flow: 'CATIA 형상 설계 → XFLR5 공력·안정성 해석 → 구조 분할 → 3D 출력·조립 → 모터 마운트 하중시험', details: ['Lift-cruise와 Tilt-rotor를 결합한 V-tail 형상이며, 항전장비 포함 전체 중량은 10 kg입니다.', '주익은 SD7062, 미익은 NACA0012 익형을 적용했고 날개 면적은 0.47 m², 평균 공력 시위는 224.8 mm입니다.', 'XFLR5 해석 기준 최대이륙중량 20.1 kg, 실속속도 15.1 m/s, 순항속도 22.4 m/s(받음각 1.9°)로 산출했습니다.', 'Nose·MID·Tail 분할 동체와 탈착식 모듈형 주익으로 제작성과 장비 접근성을 확보했습니다.', '전방 틸트·후방 모터 마운트에 최대 추력 정적하중, 변칙 추력 동적하중, 반복 틸트 시험을 수행했습니다.'], result: 'PLA-LW·PLA+·카본 파이프 기반 10 kg급 기체를 제작했으며, 회전익 비행 조건에서 최대 체공시간 15분을 확인했습니다.' },
  { title: '비행 제어', images: ['/media/flight-hover.webp','/media/field-test.webp'], videos: [{ src: '/media/vtol-takeoff-0-30.mp4', poster: '/media/aircraft-hero.webp', title: 'VTOL 수직이륙 및 초기 비행시험' }, { src: '/media/vtol-transition-flight.mp4', poster: '/media/field-test.webp', title: '천이·고정익 비행·역천이 시험' }], text: 'CUAV Pixhawk V6X와 PX4를 기반으로 회전익 자세제어부터 천이·고정익 비행·역천이·착륙까지 자동비행 시퀀스를 구성했습니다.', tag: 'FLIGHT', flow: 'QGC Mission → PX4 Navigator → 위치·자세·각속도 제어기 → 모터·틸트 서보·조종면', details: ['QGroundControl 파라미터를 이용해 Roll·Pitch·Yaw rate 응답을 확인하며 회전익 Manual PID를 조정했습니다.', '수직이륙 → 전진 천이 → 고정익 비행 → 역천이 → 수직착륙의 전 과정을 Mission으로 구성했습니다.', '조난자 트레이 구조장비 장착 이전과 이후의 두 기체 조건에서 동일한 전 과정 자동비행을 수행했습니다.', '배터리 저전압·통신 상실·Geofence 이탈·Quad-chute·Offboard 상실에 대해 Hold·Loiter·RTL 대응을 구성했습니다.', 'PX4 Flight Review의 3D 궤적과 Mission Setpoint를 이용해 천이 고도 침하, 가속도 및 고정익 PID 보완 항목을 확인했습니다.'], result: '구조장비 장착 전후 모두 이륙–천이–고정익 비행–역천이–착륙 전 과정 자동비행에 성공했으며, 로그 기반 성능 튜닝 항목을 도출했습니다.' },
  { title: '시스템 구성', images: ['/media/hardware-check.webp','/media/gcs.webp'], text: '비행제어기·온보드 컴퓨터·항법센서·영상장비·데이터링크·지상컴퓨터를 역할별 계층으로 나누고 실제 통신 인터페이스로 연결했습니다.', tag: 'SYSTEM', flow: 'SMC2000 RTK·IMU·A8 mini → Pixhawk V6X / Jetson Orin Nano → SIYI HM30 → GCS', details: ['Pixhawk V6X는 비행 상태 추정과 전방·후방 모터, 틸트 서보, Aileron·Elevator 조종면 출력을 담당합니다.', 'Jetson Orin Nano의 ROS 2 환경에서 YOLO·OpenCV 객체 인식과 유도제어 명령을 계산합니다.', 'PX4와 Jetson은 TELEM2의 DDS Serial Transport를 통해 PX4 message와 제어 명령을 교환합니다.', 'SIYI A8 mini 영상은 H.264로 전송하며, HM30 Air·Ground 모듈을 통해 지상컴퓨터까지 연결합니다.', 'SMC2000 RTK GPS, UBLOX GPS Compass, 1D LiDAR를 위치·방위·고도 정보원으로 구성했습니다.'], result: 'PX4–Jetson–GCS 사이의 ROS 2·HTTP·RTSP/UDP 통신 구조를 구성하고 비행 데이터와 카메라 영상을 지상 화면에 통합했습니다.' },
  { title: '자율 임무 제어', images: ['/media/competition-demo.webp','/media/hardware-check.webp'], text: 'ROS 2 LifecycleNode와 FSM을 이용해 이륙 대기부터 조난자 구조, 버티포트 접근과 착륙까지 임무 단계를 상태 기반으로 관리합니다.', tag: 'AUTONOMY', flow: 'IDLE → MISSION → TRAY(MOVE·APPROACH·GRIPPER) → MISSION UPLOAD → VERTIPORT(MOVE·APPROACH) → LAND', details: ['FSM이 각 노드에 State 메시지를 발행하고, 노드는 현재 PHASE와 TASK에 해당할 때만 기능을 수행합니다.', 'TRAY APPROACH에서는 Tray YOLO 모델, Yaw 정렬과 하강 유도를 실행하며 지상고도 1.5 m 이하를 종료 조건으로 사용합니다.', 'GRIPPER 단계에서 Land 상태 전환과 구조장비 작동을 수행하고 구조 여부를 확인합니다.', 'VERTIPORT APPROACH에서는 모델을 Vertiport·ArUco로 교체하고 정밀 유도 후 Auto Land를 명령합니다.', 'Offboard 재진입과 객체 재탐색 로직을 FSM Failsafe로 구성하고, 재사용되는 TASK로 미션 프로파일을 단순화했습니다.'], result: '개별 핵심 기술과 FSM 기반 통합 코드 구조를 구현했으며, 보고서에서는 기체 통합 후 전체 미션 코드의 비행 성능 검증을 후속 과제로 명시했습니다.' },
  { title: '영상 인식·유도', images: ['/media/precision-landing-test.webp','/media/gcs.webp'], text: 'YOLO 검출 결과와 카메라·기체 자세·고도 정보를 결합해 목표물의 상대 위치와 Yaw 오차를 계산하고 PX4 속도 명령으로 변환합니다.', tag: 'PERCEPTION', flow: 'A8 mini 영상 → YOLO Bounding Box → Back Projection·좌표변환 → Kalman Filter → Approach PID → PX4', details: ['YOLO로 트레이를 검출한 뒤 관심영역을 Crop하고, Otsu 이진화와 모폴로지 연산으로 배경 노이즈와 내부 구멍을 제거합니다.', '외곽선에서 사각형의 짧은 변 벡터를 추출해 화면 수직축 기준 Yaw 오차를 -90°~+90° 범위로 정규화합니다.', '목표 중심 픽셀과 고도로 Back Projection을 수행한 뒤 카메라 좌표를 Body 좌표로 변환합니다.', '기체 쿼터니언으로 NED 상대 위치를 산출하고 Kalman Filter로 중심점 변동을 완화합니다.', '상대 위치 벡터에 비례한 Approach PID의 Body 속도 명령을 NED로 변환해 PX4에 전달합니다.'], result: '다양한 초기 Yaw 오차 조건의 비행시험에서 평균 최종 Yaw Heading 오차 2.59°를 확인했습니다.' },
  { title: '지상 통제', images: ['/media/gcs.webp','/media/hardware/siyi-hm30.webp'], text: 'Electron 기반 GCS에 PX4 비행 상태, 센서 이력, 지도·미션 경로와 카메라 영상을 통합해 운용자가 한 화면에서 판단하도록 구성했습니다.', tag: 'GROUND', flow: 'PX4 Messages → ROS 2 → HTTP API / A8 mini H.264 → GStreamer → Electron GCS', details: ['PX4 데이터를 5 Hz로 수집하고 GCS는 250 ms HTTP Polling으로 화면을 최대 4 Hz 갱신합니다.', 'IMU·자세·고도·속도·모터 출력·EKF 상태를 표시해 통신과 상태추정 이상을 확인합니다.', '각 축의 최근 50개 샘플, 약 12.5초 구간을 그래프로 유지해 단기 응답 추세를 비교합니다.', '카메라 영상은 1920×1080, 최대 15 FPS로 표시하고 80 ms Receive Latency Buffer를 적용했습니다.', 'PX4–Jetson–GCS 명령·Telemetry는 ROS 2와 HTTP로, 영상은 RTSP/UDP H.264로 분리했습니다.'], result: '비행·센서 데이터와 카메라 영상의 통합 시각화를 구현했으며 GPS·배터리 상태와 Arm/Disarm·비행모드 제어 확장을 후속 항목으로 정의했습니다.' },
  { title: '임무 검증', images: ['/media/field-test.webp','/media/flight-hover.webp','/media/competition-demo.webp'], videos: [{ src: '/media/flight-test.mp4', poster: '/media/flight-hover.webp', title: 'ARECADA 본 기체 야외 비행시험' }, { src: '/media/vtol-takeoff-30-end.mp4', poster: '/media/flight-hover.webp', title: 'VTOL 비행시험 후반 구간' }], text: '공력해석·구조시험·회전익 PID·정밀 접근·VTOL 전 과정 비행·구조장비 작동을 단계별로 검증하고 남은 통합 과제를 구분했습니다.', tag: 'VALIDATION', flow: 'XFLR5 해석 → 모터 마운트 하중시험 → 회전익 PID → 정밀 접근시험 → VTOL 전 과정 비행 → 구조장비 지상시험', details: ['전방 틸트·후방 모터 마운트에 정적·동적 하중과 반복 틸트 동작을 인가해 운용 환경을 모사했습니다.', '회전익 Roll·Pitch·Yaw rate 추종을 확인하며 QGC 파라미터 기반 PID 튜닝을 수행했습니다.', '정밀 접근 알고리즘은 YOLO·Back Projection·Kalman Filter·PID 구조로 시험하고 평균 Yaw 최종 오차 2.59°를 기록했습니다.', '구조장비 장착 전후 모두 이륙–천이–고정익–역천이–착륙 전 과정 자동비행에 성공했습니다.', 'Crank Arm 하부도어와 레일·도르래·기어식 그리퍼의 좌우·상하 이동 및 동시 개폐를 지상시험했습니다.'], result: '개별 핵심 기술의 구현과 검증은 완료했습니다. 최종 보고서 기준으로 기체 통합 후 전체 미션 코드 비행시험, 고정익 PID·천이 고도침하·가속도 튜닝은 후속 검증 항목입니다.' },
];

export const controlImplementations = [
  {
    area: '영상 파이프라인',
    title: 'A8 mini → Jetson → QGC',
    summary: 'SIYI A8 mini의 RTSP 원본 영상을 FFmpeg로 입력하고, Jetson에서 YOLO를 적용한 뒤 GStreamer로 QGC에 송출합니다.',
    details: ['UDP H.264 · Port 5600', '1920 × 1080 · 15 FPS', 'x264 zerolatency · 2 Mbps'],
  },
  {
    area: '비전 유도제어',
    title: '임무 상태별 표적 인식',
    summary: 'idle·tray·vertiport 상태에 맞춰 YOLO 모델을 교체하고 바운딩박스 중심, 짐벌각, 기체 자세를 유도제어 입력으로 사용합니다.',
    details: ['/yolo/detections', '/siyi/image_raw', 'Back Projection · PID'],
  },
  {
    area: '구조장비 제어',
    title: '도어·3단 그리퍼 통합',
    summary: 'PX4 VehicleCommand와 MAV_CMD_DO_SET_ACTUATOR를 사용해 하부 도어와 3단 그리퍼를 제어하고 파지 완료 이벤트를 발행합니다.',
    details: ['Actuator Set 3–6', 'LifecycleNode', '/mission/event'],
  },
  {
    area: 'SITL 검증',
    title: 'PX4–ROS 2 반복 미션',
    summary: 'Gazebo x500, Micro XRCE-DDS와 MAVSDK를 연결해 미션 삭제·업로드·실행·RTL 과정을 반복 검증했습니다.',
    details: ['Ubuntu 22.04 · ROS 2 Humble', 'PX4 Gazebo SITL', 'MAVSDK Mission API'],
  },
];

export const missions: MissionItem[] = [
  { number: '01', title: '멀티콥터 시험기 기반 정밀 착륙 검증', objective: '본 VTOL의 고정익 비행에 적용하기 전, 별도 멀티콥터 시험기로 표적 인식과 정밀 접근 제어를 검증', technologies: ['시험용 드론', 'YOLO', 'OpenCV', 'Kalman Filter'], approach: '시험용 드론에서 Bounding Box와 고도 정보를 Back Projection하고 PID 속도 명령과 Yaw 정렬을 반복 시험했습니다.', result: '트레이·버티포트 접근 및 착륙 로직을 검증하고 Yaw Heading 평균 최종 오차 2.59°를 확인했습니다.' },
  { number: '02', title: 'VTOL 비행 모드 천이 검증', objective: '수직이륙, 고정익 전환, 순항, 역천이 및 수직착륙으로 이어지는 자동 비행 시퀀스 검증', technologies: ['PX4', 'VTOL', 'Flight Log'], approach: 'Lift-cruise 및 Tilt-rotor 형상에 대해 PX4 Mission과 천이 파라미터를 단계적으로 조정하고 로그를 분석했습니다.', result: '구조장비 통합 전후의 기체 조건에서 전체 자동 비행 시퀀스가 동작함을 확인했습니다.' },
  { number: '03', title: '조난자 구조 임무', objective: '조난자 트레이 접근 후 하부 도어와 3단 그리퍼로 구조·이송', technologies: ['ROS 2 FSM', 'MAV_CMD 187', 'LifecycleNode'], approach: 'PHASE/TASK FSM이 구조 노드를 활성화하고 PX4 Actuator Set 3–6으로 그리퍼와 도어를 제어한 뒤 /mission/event로 파지 완료를 전달합니다.', result: '도어 개폐와 그리퍼 단계별 구동, 종료 시 중립값 복귀를 코드와 지상시험으로 검증했습니다.' },
];

export const timeline = [
  { phase: '01', title: 'Concept & Airframe', period: '설계', text: 'CATIA 기체 설계와 XFLR5 공력·안정성 해석' },
  { phase: '02', title: '하드웨어 통합', period: '제작', text: 'Pixhawk, Jetson, RTK GPS, 카메라와 구조장비 통합' },
  { phase: '03', title: 'PX4 Flight Stack', period: '비행제어', text: '회전익 PID와 Failsafe, 천이·역천이 파라미터 구성' },
  { phase: '04', title: 'ROS 2 Mission FSM', period: '자율비행', text: 'LifecycleNode 기반 PHASE/TASK 임무 자동화' },
  { phase: '05', title: 'Vision Guidance', period: '인지', text: 'YOLO 인식, Yaw 정렬과 정밀 접근 제어 구현' },
  { phase: '06', title: 'Integrated GCS', period: '지상 통제', text: 'Electron 기반 Telemetry·센서·카메라 통합 시각화' },
  { phase: '07', title: '비행 검증', period: '시험', text: '정밀 착륙과 VTOL 전 과정 자동비행 성공' },
  { phase: '08', title: 'Competition', period: '2026', text: '제24회 한국로봇항공기 경연대회 참가' },
];

export const developmentEvolution = [
  { area: '기체', planned: 'Lift-cruise와 Tilt-rotor를 결합한 10 kg급 복합형 VTOL 개념 설계', delivered: 'V-tail 복합형 VTOL 제작 완료, 회전익 기준 최대 체공시간 15분 확보' },
  { area: '항전장비', planned: 'Pixhawk 6C, Jetson Orin Nano, RTK/GPS와 LiDAR 중심의 항전 구성', delivered: 'CUAV Pixhawk V6X와 Jetson, SMC2000 RTK GPS, SIYI HM30/A8 mini 통합' },
  { area: '자율비행', planned: 'QGC 경로점 비행과 ROS 2 Phase–Task 미션 구조 설계', delivered: 'LifecycleNode 기반 FSM과 Offboard 재진입·객체 재탐색 Failsafe 구현' },
  { area: '컴퓨터 비전', planned: 'YOLO 기반 이중 카메라 탐색·근접 정밀 착륙 파이프라인', delivered: '본 기체 적용 전 멀티콥터 시험기에서 Back Projection, Kalman Filter, PID 유도제어를 검증하고 평균 Yaw 오차 2.59° 달성' },
  { area: '임무장비', planned: '하부 개폐 도어와 그리퍼로 트레이를 동체 내부에 수납', delivered: 'Crank Arm 도어와 레일·도르래·기어식 그리퍼 제작 및 반복 작동 시험' },
  { area: '시험 및 검증', planned: 'SILS/HILS 후 지상시험과 단계별 실제 비행시험 수행', delivered: 'SILS, 트레이·버티포트 정밀 착륙, 천이·고정익·역천이 전 과정 자동비행 성공' },
];

export const gallery: GalleryItem[] = [
  { category: '기체', title: 'ARECADA VTOL Aircraft', caption: 'Lift-cruise & Tilt-rotor 방식으로 제작한 10 kg급 V-tail VTOL 기체.', image: '/media/aircraft-hero.webp' },
  { category: '비행시험', title: '자율비행 시험', caption: '천이·역천이와 고정익 비행을 검증한 현장 비행 시험.', image: '/media/flight-hover.webp', video: '/media/flight-test.mp4' },
  { category: '개발', title: '기체 점검', caption: '비행 전 기체 구조와 항전장비를 점검하는 과정.', image: '/media/hardware-check.webp' },
  { category: '개발', title: 'ARECADA GCS', caption: 'PX4 센서, 자세, 위치, EKF 상태를 확인하는 Electron 기반 GCS.', image: '/media/gcs.webp' },
  { category: '비행시험', title: '야외 비행 검증', caption: '실제 야외 환경에서 수행한 비행 및 임무 검증.', image: '/media/field-test.webp' },
  { category: '대회', title: '대회 기체 전시', caption: '제24회 한국로봇항공기 경연대회 기체 전시.', image: '/media/competition-aircraft-upright.webp' },
  { category: '대회', title: '기술 시연', caption: '대회 현장에서 기체와 통합 시스템을 소개하는 ARECADA.', image: '/media/competition-demo.webp' },
  { category: '대회', title: 'ARECADA 팀', caption: '인하대학교 ARECADA 팀과 완성 기체.', image: '/media/team.webp' },
];

export const team: TeamMember[] = [
  { name: '김범규', role: '프로젝트 총괄', focus: '팀 일정과 기술 의사결정을 관리하고 기체·비행제어·임무 시스템의 전체 통합을 주도했습니다.', github: '#' },
  { name: '이예준', role: '하드웨어 팀장', focus: '기체 구조 설계와 제작 일정을 총괄하고 항전장비 및 구조장비의 기체 통합을 담당했습니다.', github: '#' },
  { name: '국상원', role: '기체 설계', focus: 'CATIA 기반 동체 형상 설계와 분할 구조의 조립성 검토를 수행했습니다.', github: '#' },
  { name: '김현재', role: '기체 설계', focus: '모듈형 주익과 기체 연결부를 설계하고 제작 부품의 조립 및 보강을 담당했습니다.', github: '#' },
  { name: '이효진', role: '기체 설계', focus: 'V-tail과 조종면 구조를 설계하고 서보·링키지 결합 구조를 제작했습니다.', github: '#' },
  { name: '임효정', role: '기체 설계', focus: '기체 부품의 3D 출력 데이터를 준비하고 출력·후가공·조립 과정을 수행했습니다.', github: '#' },
  { name: '최호연', role: '기체 설계', focus: '모터 마운트와 추진계 장착 구조를 제작하고 지상 구조시험 및 기체 점검에 참여했습니다.', github: '#' },
  { name: '김선우', role: '구조장비 설계', focus: '하부 개폐 도어의 구동 구조와 서보 마운트를 설계·제작했습니다.', github: '#' },
  { name: '김미주', role: '구조장비 설계', focus: '레일·풀리·기어 기반 3단 그리퍼의 부품 제작과 반복 작동시험을 수행했습니다.', github: '#' },
  { name: '최은서', role: '구조장비 팀장', focus: '구조장비 설계를 총괄하고 도어·그리퍼의 동체 수납과 간섭 검토를 담당했습니다.', github: '#' },
  { name: '김윤환', role: '소프트웨어 팀장', focus: 'PX4·ROS 2·GCS 간 인터페이스를 정의하고 비행 및 임무 소프트웨어 통합을 주도했습니다.', github: '#' },
  { name: '김민섭', role: '임무 제어', focus: 'ROS 2 LifecycleNode와 PX4 통신 노드를 구현하고 구조장비 제어 명령을 연동했습니다.', github: '#' },
  { name: '유성우', role: '임무 제어 팀장', focus: 'PHASE/TASK 기반 임무 FSM과 Offboard 복구·재탐색 Failsafe 로직을 설계했습니다.', github: '#' },
  { name: '정다은', role: '컴퓨터 비전', focus: 'YOLO 표적 인식과 바운딩박스 좌표 처리, 정밀 접근 시험을 수행했습니다.', github: '#' },
  { name: '한상연', role: '컴퓨터 비전 팀장', focus: '영상 좌표 역투영과 Kalman Filter·PID 기반 유도제어 파이프라인을 설계했습니다.', github: '#' },
  { name: '김경협', role: '지상 통제', focus: 'PX4 Telemetry 수집과 기체 자세·위치·센서 상태 표시 기능을 구현했습니다.', github: '#' },
  { name: '김승범', role: '지상 통제', focus: '비행 데이터 화면과 로그 확인 기능을 구성하고 현장 비행 데이터 분석을 지원했습니다.', github: '#' },
  { name: '박예찬', role: '지상 통제 팀장', focus: 'Electron GCS 개발을 총괄하고 Telemetry·영상·시스템 모니터링 화면을 통합했습니다.', github: '#' },
];

export const teamGroups = [
  { name: '기체 설계', code: 'AIRFRAME / HW', lead: '이예준', members: ['국상원', '김현재', '이효진', '임효정', '최호연'], focus: '개념설계 · CATIA · 기체 제작' },
  { name: '구조장비 설계', code: 'RESCUE / HW', lead: '최은서', members: ['김선우', '김미주'], focus: '하부 도어 · 그리퍼 · 트레이 수납' },
  { name: '임무 제어', code: 'MISSION / SW', lead: '유성우', members: ['김민섭'], focus: 'ROS 2 FSM · 임무 자동화 · Failsafe' },
  { name: '컴퓨터 비전', code: 'VISION / SW', lead: '한상연', members: ['정다은'], focus: 'YOLO · 정밀 접근 · 착륙 유도' },
  { name: '지상 통제', code: 'GROUND / GCS', lead: '박예찬', members: ['김경협', '김승범'], focus: 'Electron GCS · Telemetry · 비행 분석' },
];

export const repositories = [
  { name: 'Flight Stack', description: 'PX4 설정, 기체 파라미터와 비행 제어 코드', language: 'C++', url: githubUrl },
  { name: 'Jetson ROS 2', description: '동반 컴퓨터의 ROS 2 노드와 통신 패키지', language: 'Python / C++', url: githubUrl },
  { name: '지상 통제 Station', description: 'Electron 기반 실시간 비행 모니터링 앱', language: 'TypeScript', url: githubUrl },
  { name: 'Vision', description: '임무용 영상 처리 및 객체 인식 파이프라인', language: 'Python', url: githubUrl },
  { name: 'Documentation', description: '시스템 설계, 인터페이스와 시험 기록', language: 'Markdown', url: githubUrl },
];
