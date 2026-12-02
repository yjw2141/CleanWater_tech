# CleanWaterTech 프론트엔드 MVP

React + TypeScript + Vite 기반의 국문 B2B 기업 홈페이지입니다. 로컬 더미데이터만 사용하며 백엔드, 로그인, 실제 문의 접수 기능이 없습니다.

## 실행

```sh
npm install
npm run dev
```

터미널에 출력된 로컬 주소로 접속합니다.

## 검증 및 빌드

```sh
npm run build
npm run preview
```

빌드 결과는 `dist/`에 생성됩니다. 정적 호스팅 시 모든 페이지 요청을 `/index.html`로 연결하는 SPA fallback이 필요합니다.

## 구성

- `src/App.tsx`: 라우트 및 이전 주소 리디렉션
- `src/components/`: 공통 헤더·푸터, 공정 흐름, 관제 예시, 서비스·사례 행, FAQ, 진단 폼
- `src/pages/`: 홈, 설비 솔루션, 유지관리, 진단 사례, 기술 자료, 고객지원
- `src/data/roData.ts`: 첨부 화면 소스를 기반으로 한 로컬 예시 데이터
- `src/data.ts`: 다운로드 자료 목록
- `src/styles.css`: 흰색·중성 회색 중심의 8px 간격 체계와 반응형 디자인
- `public/downloads/`: 내려받을 수 있는 예시 TXT 자료
- `docs/MVP_PLAN.md`: PRD를 바탕으로 코드 작성 전에 정리한 구현 계획
- `docs/REFERENCE_REDESIGN.md`: 첨부 파일 기준 화면 구성 및 디자인 변경 내용

연락처와 주소는 사용자가 첨부한 자료를 기준으로 반영했습니다. 관제 수치·제품 사양·사례·지역 거점은 검토용 예시입니다. 문의 입력은 메모리에서만 관리하며 페이지를 떠나거나 시연을 완료하면 폐기됩니다. 개인정보 저장·전송 API 및 분석 도구는 없습니다. 전화·이메일 링크는 사용자의 기기 앱을 엽니다.

CleanWaterLabs의 산업용 순수·초순수 엔지니어링 사이트입니다. Inter Variable과 Pretendard Variable을 로컬 번들로 제공하며, `src/brand-theme.css`에서 현재 브랜드 색상과 가독성 중심의 공통 스타일을 관리합니다. 네이비 히어로의 Canvas 물 흐름은 반도체·전자, 제약·바이오, 화장품, 정밀·화학, 식품의 다섯 산업으로 분기합니다. 본문은 흰색 및 밝은 회청색 배경을 사용합니다. 기존 경로와 계산기·필터·문의 시연 기능은 유지합니다.

히어로 구현은 `components/ui/industrial-water-flow.tsx`에 있습니다. 산업 선택, 일시정지, 화면 밖 자동 정지, 고해상도 Canvas 크기 조정 및 동작 줄이기 설정을 지원합니다. 산업 참고 사진의 출처와 라이선스는 카드 아래에서 확인할 수 있습니다. 데이터와 예시 문서는 로컬에 포함되어 있으며, robots.txt와 noindex로 검색 노출을 차단합니다. `DESIGN.md`와 `docs/SAP_RESTYLE_VERIFICATION.md`는 이전 SAP 스타일 적용 당시의 참고 기록입니다.

