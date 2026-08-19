# ARECADA — 2026 Robot Aircraft Competition

Vue 3, Vite, Tailwind CSS로 만든 ARECADA 자율비행 VTOL 프로젝트 쇼케이스입니다.

사이트의 기술 내용은 2026년 1차 예선 기술개발계획서와 2차 기술개발보고서를 바탕으로 정리했으며, 계획 단계와 실제 구현 결과를 구분해 표시합니다. 원문에 포함된 주민번호, 전화번호, 이메일 등 개인정보는 웹사이트에 게시하지 않습니다.

## 로컬 실행

```bash
npm install
npm run dev
```

프로덕션 검증과 빌드:

```bash
npm run check
npm run build
npm run preview
```

## 콘텐츠 수정

- 팀원, 하드웨어, Mission, Gallery, Repository: `src/data/site.ts`
- Hero, GCS, Gallery 이미지: `public/media`
- 전역 디자인 토큰과 반응형 스타일: `src/styles/global.css`

Gallery의 `image` 또는 `video` 값을 수정하면 사진과 영상 항목을 교체할 수 있습니다. 웹에 사용하는 자료는 `public/media`에 최적화본으로 저장되어 있고 `자료/`의 원본은 변경하지 않습니다.

## Firebase Hosting

1. Firebase Console에서 Hosting 프로젝트를 생성합니다.
2. 로컬 연결 후 배포합니다.

```bash
npx firebase login
npx firebase use --add
npm run deploy
```

GitHub 자동 배포를 사용하려면 저장소 Settings → Secrets and variables → Actions에 다음 값을 등록합니다.

- `FIREBASE_PROJECT_ID`: Firebase 프로젝트 ID
- `FIREBASE_SERVICE_ACCOUNT`: Firebase Hosting 배포 권한을 가진 서비스 계정 JSON 전체

`main` 브랜치에 push하면 `.github/workflows/firebase-hosting.yml`이 타입 검사, 빌드, 운영 배포를 수행합니다.

## License

Website source code는 저장소의 Apache License 2.0을 따릅니다. 사진, 영상, 로고, 문서 및 기타 미디어는 © 2026 ARECADA. All Rights Reserved.
