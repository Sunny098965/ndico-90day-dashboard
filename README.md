# 은디코 90일 브랜딩 SNS 대시보드

정적 HTML/CSS/JS로 만든 90일 운영 체크 웹입니다.

## 사용 방법

1. `index.html`을 브라우저에서 엽니다.
2. 우측 상단에서 90일 시작일을 지정합니다.
3. `오늘 할 일`, `이번 주 핵심`, `12주 실행 캘린더`에서 상태를 체크합니다.
4. 상태는 브라우저 `localStorage`에 저장됩니다.

## 포함 내용

- 실제 날짜 기준 90일 캘린더
- 날짜별 메모 자동 저장
- 전체 완료율 도넛 차트
- 주차별 완료율 막대 차트
- 12주 실행 캘린더
- 요일별 주간 운영 루틴
- 월별 목표
- 무료자료/상품/CTA 흐름
- 핵심 지표 정리

## 배포

이 프로젝트는 빌드가 필요 없는 정적 사이트입니다. 아래 3가지 방식으로 바로 배포할 수 있습니다.

### GitHub Pages

1. 이 폴더 내용을 GitHub 저장소 루트에 업로드합니다.
2. 저장소 `Settings > Pages`로 이동합니다.
3. `Deploy from a branch`를 선택합니다.
4. 브랜치는 `main`, 폴더는 `/ (root)`로 지정합니다.
5. 몇 분 뒤 발급된 URL로 접속합니다.

참고:
- `.nojekyll` 파일을 포함해 GitHub Pages의 Jekyll 처리를 비활성화했습니다.
- 정적 파일만 있으므로 별도 빌드 명령은 필요 없습니다.

### Netlify

1. Netlify에서 `Add new site`로 새 사이트를 만듭니다.
2. Git 저장소를 연결하거나 폴더를 드래그 앤 드롭합니다.
3. Git 연결 시 build command는 비워두고, publish directory는 `.` 로 둡니다.
4. `netlify.toml`이 자동으로 적용됩니다.

### Vercel

1. Vercel에서 `New Project`로 저장소를 연결합니다.
2. Framework Preset은 `Other`로 두면 됩니다.
3. Build Command는 비워두고 Output Directory도 비워둡니다.
4. `vercel.json` 설정이 자동 적용됩니다.

## 도메인 연결

- GitHub Pages: `Settings > Pages > Custom domain`
- Netlify: `Domain management`
- Vercel: `Project > Settings > Domains`

루트 도메인이나 `www` 연결 시 DNS에서 `A`, `CNAME` 설정이 필요합니다.

## 배포 직전 체크리스트

- [ ] [index.html](/Users/sonny/ndico-90day-dashboard/index.html)의 제목, 설명, 공유 문구가 최종 문안인지 확인
- [ ] `og:image`, `twitter:image`에 사용할 실제 이미지 파일이 있는지 확인
- [ ] [favicon.svg](/Users/sonny/ndico-90day-dashboard/favicon.svg)이 원하는 브랜드 아이콘인지 확인
- [ ] 시작일 변경, 날짜 선택, 체크 상태 변경, 메모 입력 후 `저장` 버튼이 정상 동작하는지 브라우저에서 테스트
- [ ] 모바일 화면에서 히어로, 캘린더, 저장 버튼 위치가 깨지지 않는지 확인
- [ ] `localStorage` 기반 저장이라는 점을 운영 목적에 맞게 이해했는지 확인
- [ ] Vercel 프로젝트 연결 시 Framework Preset을 `Other`로 두고 Build Command를 비워뒀는지 확인
- [ ] 실제 도메인 연결 시 Vercel Domains에서 DNS 값이 정상 반영됐는지 확인
- [ ] 첫 배포 후 공유 링크 미리보기에서 제목, 설명, 썸네일이 원하는 대로 노출되는지 확인

## 저장 방식

- 체크 상태와 메모는 브라우저 `localStorage`에 저장됩니다.
- 같은 브라우저를 써야 기록이 유지됩니다.
- 다른 기기와 자동 동기화는 아직 없습니다.

## 파일

- `index.html`: 화면 구조
- `styles.css`: UI 스타일
- `app.js`: 90일 일정 데이터와 인터랙션
- `netlify.toml`: Netlify 배포 설정
- `vercel.json`: Vercel 배포 설정
- `.nojekyll`: GitHub Pages 호환 설정
