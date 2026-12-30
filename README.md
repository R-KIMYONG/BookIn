# 📚 책 In (BookIn)

> 지루하게 느껴지기 쉬운 책 탐색을 재밌게 풀어 보자는 아이디어로 시작한 도서 커뮤니티입니다. 1주 팀 MVP에서는 기본 기능에 머물렀던 것을 혼자 재설계해 처음 취지에 맞게 다시 만들었고, 지금도 운영하며 개발하고 있습니다.

🔗 **Live**: [book-in-two.vercel.app](https://book-in-two.vercel.app/)

**핵심 성과**

- **AI 추천**: 좋아요, 북마크, 댓글 기반 추천 레일과 로그인 없이 쓰는 선택형 디깅. 서버 하루 사용량 제한(비회원 1회, 회원 5회)으로 반복 사용을 제한 ([의사결정-3](#decision-3), [의사결정-4](#decision-4))
- **배포 성능**: 함수 실행 위치를 DB와 같은 서울로 옮기고 LCP 이미지,폰트, 섹션별 스트리밍을 개선해 홈 LCP약 2.8초-> 1초 (lighthouse 40점대 -> 90점대) ([의사결정-1](#decision-1))
- **외부 API종료 대응**: 알라딘 API 종료에 맞춰 전 화면을 YES24로 전환, 약관상 책 정보를 저장할 수 없어 추천을 온디맨드 임베딩 구조로 재설계 ([의사결정-2](#decision-2))
- **보안**: 데이터 소스를 옮기다 꺼져 있던 RLS를 발견해 전 테이블에 적용, 반응은 본인 것만, 책 정보와 집계는 서버만 쓰게 정리 ([의사결정-2](#decision-2))

![BookIn: 조회수 TOP5, 랭킹, 최근 본 책](docs/screenshots/home.gif)

<details>
<summary>📸 스크린샷 더보기</summary>

<br/>

|                AI 디깅                |        AI 추천 / 취향 리포트         |      상세(댓글, 좋아요, 북마크)      |
| :-----------------------------------: | :----------------------------------: | :----------------------------------: |
| ![디깅](docs/screenshots/digging.gif) | ![추천](docs/screenshots/mypage.gif) | ![상세](docs/screenshots/detail.gif) |

</details>

---

## 프로젝트 소개

팀 프로젝트 주제 회의에서 의견이 나오지 않아, 흔하지만 지루하게 느껴지는 소재를 재밌게 풀어 보자고 제안했습니다. 이미 재밌는 소재는 더 재밌게 만들기 어렵고 임팩트도 작다고 봤기 때문입니다. 그래서 대중적으로는 다소 지루하게 여겨지는 소재의 공개 API를 찾다가 책 정보를 주는 API를 발견했고, 이 방향과 잘 맞아 도서 커뮤니티로 정했습니다.

하지만 1주 팀 MVP는 검색, 상세, 댓글 같은 기본 기능 위주로 마무리되어, 처음 제안한 "재밌는 책 탐색"까지는 역부족이었습니다. 직접 낸 아이디어였던 만큼 아쉬움이 남아 프로젝트를 포크해 혼자 처음부터 다시 설계했고, 지금은 책을 찾고 -> 반응하고 -> 추천받는 흐름을 한 서비스 안에서 이어지게 만들었습니다. 그중에서도 탐색과 반응 남기기를 재밌게 만드는 데 집중했습니다.

- **탐색**: 매일 순위 변동을 보여주는 랭킹과 조회수 TOP5로, 검색하지 않아도 볼 만한 책이 눈에 띄게
- **반응**: 좋아요, 댓글, 북마크에 메모와 태그를 남겨 나만의 서재로
- **추천**: 남긴 반응을 바탕으로 한 맞춤 추천, 로그인 없이 질문에 답을 고르면 책을 찾아 주는 AI 디깅

## ⏳ 제작 기간

- 팀 MVP: 2024.07.08 ~ 07.14 (1주, FE 5명)
- 단독 재설계, 기능 확장, 운영: 2026.03 ~ 현재
- 2026.11 알라딘 OpenAPI 종료에 맞춰 데이터 소스를 YES24 API로 전면 전환

---

## 🏗 아키텍처

![BookIn 아키텍처](docs/architecture.jpg)

🔗 **[인터랙티브로 보기](https://book-in-two.vercel.app/architecture)**: 층별 역할과 관련 코드, 요청이 처리되는 순서를 직접 눌러 볼 수 있습니다.

- **읽기**: 서버 컴포넌트가 첫 화면을 그리고, 이후 목록 이동은 TanStack Query가 가져옴
- **쓰기**: 브라우저는 DB에 직접 쓰지 않음. 좋아요, 댓글, AI 호출은 Route Handler, 로그인과 회원가입은 Server Action을 거침
- **외부 API**: YES24, Claude Haiku, Voyage AI는 서버에서만 호출하고, 책 소개 원문과 벡터는 DB에 저장하지 않음

---

## 📑 주요 기능

### 🏠 메인

- YES24 분야별 베스트, 신간 섹션
- **조회수 TOP5 무한 슬라이드**, **종합 랭킹보드**(조회, 좋아요, 댓글로 점수를 매기고 어제보다 오르내린 순위를 표시)
- **최근 본 책**
- 섹션마다 Suspense로 나눠, 준비된 섹션부터 먼저 표시 ([의사결정-1](#decision-1))

### 🔎 검색 / 카테고리

- **YES24 검색**(`/search`): 헤더 검색바에서 진입, 결과 영역만 Suspense로 분리해 재검색 시 로딩 표시
- **YES24 분류 트리** 기반 카테고리 탐색 + 페이지네이션, 카테고리 칩 이동 시 목록만 스켈레톤
- 검색, 카테고리 페이지 하단 **연관 도서 레일**

### 📖 상세

- 도서 정보, 댓글, 연관 도서를 **섹션별 Suspense로 스트리밍**
- 댓글 CRUD(작성은 낙관적 업데이트), 좋아요, 북마크(+메모, 태그)
- 진입 시 최근 본 책 자동 기록
- 청소년 이용불가 도서: 표지를 가리고, 상세 진입과 반응(좋아요, 북마크, 댓글)을 서버에서 차단

### 🤖 AI 기능

- **개인화 추천 레일**: 좋아요,북마크,댓글을 남긴 책을 기준으로 '취향저격', '[oo]을 좋아한다면', 'oo분야에서 뜨는 책' 세 가지를 추천 ([의사결정-3](#decision-3))
- **AI 디깅**: 질문에 답을 고르면 Claude(Haiku)가 검색 방향을 정하고, YES24 후보를 임베딩 랭킹해 추천 (비회원 하루 1회, 회원 하루 5회)
- **취향 리포트**: 반응한 책의 장르 분포를 차트로 보여주고, "감성 수집가" 같은 독서 유형을 붙여 줌. AI가 취향을 풀어 주고 재미로 점도 쳐 줌

### 🏗 아키텍처 페이지 (`/architecture`)

- 층(클라이언트, 서버, DB, 외부 API)을 누르면 역할 설명과 노션 의사결정, GitHub 코드로 바로 연결
- 흐름 4가지(추천, 남용 방지, 좋아요, 스트리밍) 재생: 단계 진행바와 해당 층의 칩 하이라이트가 함께 움직임
- 노트북 화면 높이에 맞춰 한 화면에 들어가고, 모바일에서는 세로로 쌓이는 반응형 레이아웃

### 👤 마이페이지 / 인증

- 유저가 반응한 책: 좋아요, 북마크, 댓글 탭별 **검색, 정렬, 필터** 통합
- 계정 설정: 이메일(인증 메일 확인 후 변경),비밀번호,닉네임,아바타 변경, 탈퇴
- 이메일 회원가입과 로그인, 카카오, 깃허브, 구글 소셜 로그인, 메일로 비밀번호 재설정
- 탭 간 로그인, 로그아웃 상태 동기화

---

## ⚙️ 기술 스택

### Frontend

<div align='left'>
<img src="https://img.shields.io/badge/Next.js%2015-000000?style=for-the-badge&logo=Next.js&logoColor=white" />
<img src="https://img.shields.io/badge/React%2019-20232a?style=for-the-badge&logo=react&logoColor=61DAFB" />
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
<img src="https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
</div>

### State / Data

<div align='left'>
<img src="https://img.shields.io/badge/TanStack%20Query-FF4154?style=for-the-badge&logo=react%20query&logoColor=white" />
<img src="https://img.shields.io/badge/Zustand-000000?style=for-the-badge&logo=react&logoColor=white" />
</div>

### Backend / Infra

<div align='left'>
<img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" />
<img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
<img src="https://img.shields.io/badge/YES24%20API-0080FF?style=for-the-badge&logoColor=white" />
<img src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" />
</div>

- **데이터**: Supabase(Postgres)의 RLS, Trigger, View, RPC로 비즈니스 규칙을 DB에서 보장
- **배포**: Vercel 함수 리전을 DB와 같은 서울(`icn1`)로 지정, Vercel Cron(랭킹 스냅샷, 분류 동기화)

### AI / 추천

<div align='left'>
<img src="https://img.shields.io/badge/Anthropic%20Claude-D97757?style=for-the-badge&logo=anthropic&logoColor=white" />
<img src="https://img.shields.io/badge/Voyage%20AI-1A1A1A?style=for-the-badge&logoColor=white" />
<img src="https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white" />
</div>

- **LLM**: Claude Haiku 4.5, structured output, 서버 전용(`server-only`로 프롬프트가 클라이언트 번들에 들어가지 않게 차단)
- **임베딩**: Voyage AI(`voyage-4-lite`)로 요청 시점에 임베딩해 메모리에서 코사인 유사도로 랭킹, 벡터는 저장하지 않음
- **검증**: Zod로 AI 응답(디깅,취향 분석)

### Editor / Utilities

- **에디터**: Tiptap v3 (StarterKit + Placeholder)
- **HTML sanitize**: DOMPurify, sanitize-html
- **메일**: Nodemailer (이메일 변경 인증,비밀번호 재설정)
- **유틸**: dayjs, recharts, lucide-react
- **빌드 분석**: @next/bundle-analyzer

### Test / CI

<div align='left'>
<img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" />
<img src="https://img.shields.io/badge/MSW-FF6A33?style=for-the-badge&logo=mock-service-worker&logoColor=white" />
<img src="https://img.shields.io/badge/Testing%20Library-E33332?style=for-the-badge&logo=testing-library&logoColor=white" />
</div>

### 선택 이유

| 영역         | 기술                      | 선택 이유                                                                                                                                                                                                                  |
| ------------ | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Server State | TanStack Query            | 캐시 유지 시간(staleTime)과 무효화를 데이터마다 다르게 두고, 좋아요와 댓글의 낙관적 업데이트까지 한 방식으로 처리하려고 선택함                                                                                             |
| Client State | Zustand                   | 세션 만료 안내 모달처럼, 세션을 감시하는 훅과 화면 맨 위의 모달이 함께 봐야 하는 작은 전역 UI 상태에만 사용. 검색, 필터, 페이지 같은 화면 상태는 URL 쿼리에 두고(공유, 뒤로가기 복원), 서버 데이터는 TanStack Query가 맡음 |
| Backend / DB | Supabase (Postgres)       | **vs Firebase(NoSQL) / 직접 백엔드**: RLS, Trigger, View, RPC로 비즈니스 규칙을 DB에 둘 수 있음. NoSQL이면 가중합 랭킹 뷰, 원자적 카운트가 어려움. SSR 세션은 `@supabase/ssr` 미들웨어로 동기화                            |
| 임베딩, 추천 | Voyage AI + 온디맨드 랭킹 | 약관상 책 소개를 저장할 수 없어, 미리 저장해 두는 방식(pgvector) 대신 요청할 때 임베딩해 순위를 매기고 결과만 저장 ([의사결정-3](#decision-3))                                                                             |
| AI           | Claude Haiku 4.5          | **GPT-4o-mini / Gemini Flash**와 공개된 품질 자료를 비교하고, 평소 Claude를 쓰며 익숙했던 점까지 고려해 선택. JSON 형식을 지정해 응답을 받을 수 있어 화면에 바로 쓰기 좋음                                                 |
| 유효성 검증  | Zod                       | AI 응답이 약속한 형식인지 실행 중에 검증하고, 같은 스키마에서 타입까지 얻으려고 선택                                                                                                                                       |
| 에디터       | Tiptap v3                 | 처음 쓰던 React quill은 업데이트가 멈춰 있어 React19, Next.js15로 올리면서 교체. 여러 에디터의 기능, 학습 난이도, Next.js 호환성으로 비교해 선택                                                                           |

### DB 규칙 설계

| 기능      | 무엇을                                                                                      | 왜 DB에서                                    |
| --------- | ------------------------------------------------------------------------------------------- | -------------------------------------------- |
| RLS       | 테이블별 정책. 좋아요, 북마크, 댓글은 본인 행만, 책 정보와 집계는 서버만 쓰기                                            | 클라이언트가 직접 위변조하지 못하게          |
| Trigger   | `book_views` INSERT -> `view_count` 자동 +1                                                 | 조회 기록과 카운트를 원자적으로              |
| View      | `book_ranking` = 가중합 점수 (조회×2 + 좋아요×5 + 댓글×15)                                  | 랭킹 계산식을 한 곳에 고정                   |
| Cron      | 매일 KST 자정 -> `ranking_snapshots` 미리 계산                                              | 매 요청 집계 대신 미리 계산                  |
| RPC       | `increment_digging_usage` (`insert … on conflict do update … returning`)로 하루 사용량 +1 | 동시 요청에도 정확하게 집계                  |
| 함수 권한 | 실행 권한을 `service_role`에만 부여하고 public, anon 권한은 회수                            | 클라이언트가 남의 사용량을 소진시키지 못하게 |

---

## 🔩 프로젝트 구조

UI -> 훅 -> 도메인/어댑터 방향을 기준으로 폴더를 나눴습니다. 계산과 판단 규칙은 `shared/domain`에 모아, 화면 없이도 테스트할 수 있게 했습니다.

- **`app/`**: 라우팅, 페이지 셸, 서버 컴포넌트, Route Handler (라우트별 종속 컴포넌트는 `_components/`)
- **`components/`**: 라우트와 무관하게 재사용하는 UI
- **`hooks/`**: 도메인별 React 훅 (`useXxxQuery`, `useXxxMutation`, TanStack Query 통합)
- **`shared/domain/`**: 비즈니스 규칙, 도메인 모델 (클라이언트와 서버 공용)
- **`shared/lib/`**: 서버 실행 코드와 외부 시스템 어댑터 (Supabase, YES24, 임베딩, 메일, 추천 레일)
- **`stores/`**: Zustand 전역 UI 상태 (세션 만료 안내 모달). 검색, 필터 같은 화면 상태는 URL 쿼리로 관리

---

## 🚀 시작하기

### 환경 변수 (`.env.local`)

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...      # publishable 키
SUPABASE_SERVICE_ROLE_KEY=...          # secret 키 (RLS 우회, 서버 전용)

# 외부 API
YES24_API_KEY=...                      # 도서 목록, 검색, 상세, 분류
ANTHROPIC_API_KEY=...                  # 디깅, 취향 분석
VOYAGE_API_KEY=...                     # 추천, 디깅 임베딩

# 메일 (Nodemailer + 네이버 SMTP)
NAVER_EMAIL=...
NAVER_EMAIL_PASSWORD=...

# 보안, 운영
IP_HASH_SECRET=...                     # 조회수, 디깅 사용량 식별 해시
CRON_SECRET=...                        # Vercel Cron 인증
ADMIN_BUILD_TOKEN=...                  # 관리자 라우트(분류 동기화) 보호
```

### 스크립트

```bash
yarn dev          # 개발 서버
yarn build        # 프로덕션 빌드
yarn start        # 빌드 결과 실행
yarn lint         # ESLint
yarn test         # vitest watch
yarn test:run     # vitest 1회 실행 (CI)
yarn test:ui      # vitest UI
yarn genTypes     # supabase 스키마 -> TypeScript 타입 생성
```

---

## 🧪 테스트, CI

- **단위 / 통합**: Vitest + React Testing Library로 훅, 도메인 순수 함수, 디깅 화면, 주요 **API 라우트**(좋아요, 취향 분석 등)를 성공과 실패 상황으로 나눠 확인
- **모킹**: 훅은 MSW로 서버 응답을, 라우트는 `vi.mock`으로 Supabase, 로그인, Claude SDK를 대체해 외부 연결 없이 실행
- **CI**: GitHub Actions로 PR마다 타입체크, 린트, 테스트 실행
- **타입 안전성**: Supabase 스키마 -> TypeScript 타입 자동 생성(`yarn genTypes`)으로 DB-코드 불일치를 컴파일 타임에 차단

---

## 💡 기술적 의사결정

<a id="decision-1"></a>

<details>
<summary><b>1. 배포 성능: 느린 원인을 하나씩 좁혀 가며 개선 (홈 LCP 약 2.8초 -> 1.0초)</b></summary>

> **결론**: 로컬은 빠른데 배포에서만 느려서, 의심 가는 원인을 하나씩 측정하고 지워 나갔습니다. 렌더 구조(헤더, 스트리밍)와 LCP 이미지, 폰트를 고친 뒤에도 남은 느림의 원인은 함수가 미국에서 실행되던 것이었고, DB와 같은 서울(`icn1`)로 옮겨 해결했습니다.

- **의심 1, 하이드레이션**: 페이지를 옮길 때마다 하이드레이션을 다시 하는지 측정 -> 문제 없음, Lighthouse로 넘어감
- **구조 개선**: 모든 페이지에 있는 헤더의 분류 트리를 서버에서 미리 받아 두고, 상세 페이지는 섹션별 스트리밍으로 추천 레일을 기다리지 않게 함
- **LCP 개선**: 1위 슬라이드 배경 이미지 경량화, 일본어, 중국어 웹폰트 제거, 표지에 `fetchPriority="high"`
- **의심 2, 서버 위치**: 그래도 즉시 뜨는 수준이 아님 -> Vercel 설정과 응답 헤더 `x-vercel-id`로 함수가 미국 동부(`iad1`)에서 실행되는 것을 확인 -> 서울(`icn1`)로 변경

**결과**: Lighthouse 실측 홈 LCP 약 2.8초 -> 1.0초, 성능 점수 40~50점대 -> 90점대

> 근거: [`f6127e6` 함수 리전 서울로 지정](https://github.com/R-KIMYONG/BookIn/commit/f6127e6), [`b023b69` 웹폰트 제거](https://github.com/R-KIMYONG/BookIn/commit/b023b69), [`837cedf` 상세 섹션별 스트리밍](https://github.com/R-KIMYONG/BookIn/commit/837cedf), [`vercel.json`](vercel.json)

<details>
<summary>생각의 흐름 자세히 보기</summary>

**문제**

- 로컬에서는 빠른데, 배포하면 홈 첫 화면이 늦게 뜨고 페이지를 옮길 때도 느림

**의심 1: 하이드레이션**

- 처음에는 `page.tsx`의 하이드레이션이 잘못되어, 페이지를 옮길 때마다 하이드레이션을 다시 하는 것이 원인이라고 의심
- 측정해 보니 문제 없음 -> 감으로 고치지 말고 Lighthouse로 측정부터 하기로 함
- LCP가 원인의 전부라는 확신은 없었지만, 원인의 일부인 것은 분명해서 LCP 개선을 먼저 진행

**구조 개선: 페이지마다 반복되는 일과 기다릴 필요 없는 일 덜어내기**

- **헤더 분류 트리**: 햄버거 메뉴의 분류는 펼칠 때 가져오고 있었음. 헤더는 모든 페이지에 있으므로, 여기서 기다리면 모든 페이지가 함께 느려짐
  - 분류 트리를 서버에서 받아 `HydrationBoundary`로 캐시에 미리 넣고, 서버 데이터가 없을 때를 대비해 햄버거에 hover, focus, 누르는 순간 미리 받기 ([`9661440`](https://github.com/R-KIMYONG/BookIn/commit/9661440))
  - 같은 캐시 키를 쓰므로 페이지를 옮겨도 다시 가져오지 않음
- **상세 페이지 스트리밍**: 추천 레일은 계산이 느리지만 페이지 맨 아래에 있음 -> 위쪽 내용이 준비되면 먼저 보여주고 레일은 준비되는 대로 나와도 된다고 판단
  - 책 정보, 댓글, 추천을 독립 Suspense로 분리하고, 스켈레톤을 실제 레이아웃과 같은 크기로 맞춰 화면 밀림 제거 ([`837cedf`](https://github.com/R-KIMYONG/BookIn/commit/837cedf))

**LCP 개선: 가장 큰 이미지가 늦게 그려지는 이유 하나씩 제거**

| 원인                                                                                     | 조치                                                                                      | 근거                                                            |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| 1위 슬라이드의 흐린 배경 이미지가 lazy로 늦게 로드되고, 뭉개서 쓰는데도 큰 이미지를 받음 | 1위 배경만 `priority`로 미리 받고, `sizes="64px"`로 작은 이미지 사용                      | [`1f4721d`](https://github.com/R-KIMYONG/BookIn/commit/1f4721d) |
| 쓰지 않는 일본어, 중국어 웹폰트가 렌더링을 막음                                          | Noto Sans JP, SC 제거(렌더링을 막는 CSS 276KB -> 87KB), 한글 폰트는 가변 폰트 하나로 로드 | [`b023b69`](https://github.com/R-KIMYONG/BookIn/commit/b023b69) |
| Next 15의 `priority`는 preload만 하고 우선순위는 Low로 요청됨                            | 실제 표지 이미지에만 `fetchPriority="high"`                                               | [`7d6e4aa`](https://github.com/R-KIMYONG/BookIn/commit/7d6e4aa) |

- 각 변경을 하나씩 배포해 효과를 확인. 브라우저와 내 컴퓨터도 의심해서 다른 컴퓨터에서도 테스트 -> 조금 빨라졌지만 즉시 보이는 수준은 아님

**의심 2: 서버가 어디서 실행되나**

- 코드로 줄일 수 있는 부분을 줄였는데도 느려서, 서버가 실제로 어디서 실행되는지 의문이 생김
- Vercel 설정에서 "Vercel Functions가 실행될 지역" 항목을 먼저 확인하고, 브라우저 devtools Network의 응답 헤더 `x-vercel-id`로 실제 실행 위치를 확인 -> 기본값인 미국 동부(`iad1`)
- DB(Supabase)는 서울이라, 조회할 때마다 태평양을 왕복하고 있었음. 홈 상단 섹션은 DB 조회가 여러 단계 순차로 이어져 HTML 스트리밍이 2초 넘게 걸렸고, 그만큼 LCP 이미지 발견도 늦어짐
- `vercel.json`의 `regions`와 Vercel 설정을 서울(`icn1`)로 변경하고, `x-vercel-id`에 `icn1`이 찍히는 것을 다시 확인

**결과**

- 눈에 띄게 빨리 로드됨. Lighthouse 실측 홈 LCP 약 2.8초 -> 1.0초, 성능 점수 40~50점대 -> 90점대
- 상세 페이지는 느린 섹션이 빠른 섹션을 막지 않고, 한 섹션이 실패해도 그 섹션만 대체 화면으로 격리

</details>

</details>
<a id="decision-2"></a>

<details>
<summary><b>2. 외부 API 종료: 데이터 소스를 통째로 옮기기</b></summary>

> **결론**: 알라딘 OpenAPI 종료(2026-10-30)에 맞춰, 화면에 필요한 기능과 약관을 기준으로 YES24를 고르고, 책을 가리키는 키를 ISBN에서 YES24 `itemId`로 바꿔 전 화면을 옮겼습니다. 옮기는 김에 꺼져 있던 RLS도 전부 켰습니다. 추천은 구조 자체를 바꿔야 해서 [3번](#decision-3)에서 따로 다룹니다.

- **YES24 선택**: 카카오(목록, 카테고리 없음), 도서관 정보나루(대출 기준 순위)와 비교해 검색, 상세, 베스트, 분류 트리를 모두 주는 YES24 채택. 약관상 대량 저장이 금지라 화면 표시에만 쓰고 저장은 최소로
- **키 전환 ISBN -> `itemId`**: 세트 상품처럼 ISBN이 없는 상품도 좋아요, 북마크가 되도록. ISBN은 공공 데이터 연결용 nullable 컬럼으로 남김
- **복잡도 순 전환**: 가장 단순한 검색에서 공통 부품(API 클라이언트, normalize, `itemId` 타입, 목록 UI)을 만들고, 상세 -> 홈 -> 카테고리 -> 마이페이지로 재사용하며 확장
- **옮기다 발견**: 여러 테이블의 RLS가 꺼져 있음 -> 전 테이블 RLS를 켜고, 반응은 본인 것만, 책 정보와 집계는 서버(service_role)만 쓰게 함

**결과**: 2026-10-29 시작, 11월 초 전 화면 전환. 저장하는 것은 사용자 반응, 열어 보거나 반응한 책의 최소 정보, 추천 결과, 분류 목록뿐

**트레이드오프**: 키 체계가 달라 알라딘 데이터와 사용자 활동 기록은 초기화하고 회원 계정만 유지

> 근거: [`2dc8412` DB를 itemId 기준으로 전환, RLS 적용](https://github.com/R-KIMYONG/BookIn/commit/2dc8412), [YES24 클라이언트](src/shared/lib/yes24/client.ts), [반응할 때 책을 저장하는 ensureBook](src/shared/lib/book/ensureBook.ts), [스키마 전환 SQL](supabase/migrations/20261029000000_yes24_item_id_schema.sql)

<details>
<summary>생각의 흐름 자세히 보기</summary>

**문제**

- 2026-10-26 알라딘 OpenAPI 종료 공지 확인 -> 4일 뒤 종료되면 홈, 검색, 카테고리, 상세가 모두 깨짐
- 대안으로 떠올린 네이버 책 검색도 2026-07-31에 이미 종료됨

**탐색: 화면에 필요한 기능 기준으로 비교**

| 후보               | 검색, 상세 | 베스트, 신간 목록      | 카테고리      | 표지 | 판단                                                            |
| ------------------ | ---------- | ---------------------- | ------------- | ---- | --------------------------------------------------------------- |
| 카카오 책 검색     | O          | X                      | X             | 작음 | 홈, 카테고리를 만들 수 없음                                     |
| 도서관 정보나루    | 일부       | 대출 기준 인기, 급상승 | 도서관 분류   | O    | 판매가 아닌 대출 순위                                           |
| **YES24 Open API** | O          | O                      | O (분류 트리) | O    | **채택**. 키 즉시 발급, 하루 2만 회, 전체 개수(totalCount) 제공 |

- 단 YES24 약관은 "대량, 체계적 수집으로 별도 DB 구축"과 장기 저장을 금지함 -> 화면 표시는 문제없지만, 기존 추천 카탈로그는 확인이 필요해 1:1 문의를 넣고 화면 전환부터 진행 (회신과 추천 재설계는 3번 v3)

**결정**

- **책을 가리키는 키를 ISBN -> YES24 `itemId`로**
  - YES24 상품에는 ISBN이 없는 경우가 있음(세트 상품 등) -> ISBN을 키로 쓰면 이런 책은 좋아요, 북마크를 할 수 없음
  - `itemId`는 모든 상품에 있음 -> 기본 키로, ISBN은 공공 데이터와 연결할 때를 위해 nullable 컬럼으로 남김
- **저장은 최소로**: 사용자가 열어 보거나 반응한 책만 화면에 필요한 정보(제목, 저자, 표지 등)를 저장. 열어 본 책은 조회수와 랭킹 집계에 필요. 가격과 책소개는 저장하지 않고 상세 화면에서 짧게 캐시해 표시, YES24 출처와 상품 링크를 함께 표시
- **옮기는 순서는 복잡도 순**: 실패해도 화면이 깨지지 않게 하는 안전망 -> 검색 -> 상세 -> 홈 -> 카테고리 -> 마이페이지
  - 검색이 가장 단순하면서도 API 클라이언트, 응답 정리(normalize), `itemId` 타입, 목록 UI처럼 다른 화면이 모두 쓰는 부품을 먼저 만들게 됨
  - 그 부품을 다음 단계에서 재사용하며 한 단계씩 넓혀 감 (상세는 좋아요, 북마크까지, 홈은 랭킹까지, 카테고리는 분류 트리까지)
- 알라딘 데이터와 사용자 활동 기록은 키 체계가 달라 초기화하고, 회원 계정만 유지

**옮기다 발견한 것**

- 스키마를 다시 짜려고 테이블을 점검하다, `users`, `likes`, `bookmarks`, `comments` 등 여러 테이블의 **RLS가 꺼져 있는 것**을 발견
- 공개 키는 브라우저에 노출되므로, 이 상태면 다른 사람의 데이터를 읽거나 고칠 수 있었음 -> 새 스키마에서 전 테이블 RLS를 켜고, 반응은 본인 것만, 책 정보와 집계는 서버(service_role)만 쓰게 함

**결과**

- 2026-10-29에 시작해 11월 초에 홈, 검색, 카테고리, 상세, 마이페이지를 YES24로 전환. 책을 가리키는 키 자체를 바꾸는 작업이라 모든 테이블, API, 화면이 함께 바뀜. 알라딘의 부정확한 전체 개수 때문에 쓰던 마지막 페이지 이진 탐색도 `totalCount` 덕분에 필요 없어짐
- 서비스가 저장하는 것은 사용자 반응, 열어 보거나 반응한 책의 최소 정보, 추천 결과(화면용 정보), 분류 목록뿐

</details>

</details>
<a id="decision-3"></a>
<details>
<summary><b>3. AI 추천: AI에게 맡기던 일을 하나씩 걷어 내며 두번 다시 만듬</b></summary>

> **결론**: AI가 책을 고르던 구조(v1)를 임베딩 유사도 검색(v2)으로 바꾸고, 데이터 API 종료와 약관 제약을 만나 카탈로그 없이 요청할 때 계산하는 구조(v3)로 다시 바꿨습니다. 지금 추천 레일에서 AI는 책을 벡터로 변경하는 일에만 사용됨

- **v1. AI가 고름**: 후보 약 100권을 주고 Claude Haiku가 20권 선택, 서버가 후보 목록과 대조해 실측 환각 0
  -> 맞더라도 결과를 **예측할 수 없고**, 출력 토큰 비용이 사용자 수만큼 늘어남
- **v2. 임베딩 검색**: AI는 책을 벡터로 바꿀 때만 쓰고, 알라딘 책 카탈로그(pgvector)에서 가까운 책을 검색
  -> 알라딘 종료. 대체 API(YES24)는 책 정보 대량 저장 금지(1:1 문의로 확정), 저장할 수 있는 공공 데이터는 책소개가 거의 없음
- **v3. 요청할 때 계산**: 책 카탈로그를 삭제하고 YES24 분류 목록(약 1,300개)만 저장
  - **분류 임베딩(저장)으로 후보 범위를, 책소개 임베딩(쓰고 버림)으로 순위를** 정함
  - 반응 직후 백그라운드(`after()`)에서 계산해 결과만 저장 -> 이미 저장된 추천이 없거나 오래되면 다시 계산됨

**트레이드오프**: 매번 YES24 조회와 임베딩이 필요해 계산이 느림(공개 레일 첫 계산 약 1초) -> 반응 직후 미리 계산하고, 공개 레일은 하루 캐시해 기다리는 일을 줄임

> 근거: [`40132d8` v1](https://github.com/R-KIMYONG/BookIn/commit/40132d8), [`97834d9` v2](https://github.com/R-KIMYONG/BookIn/commit/97834d9), [`369ee1c` v3](https://github.com/R-KIMYONG/BookIn/commit/369ee1c), [분류로 후보 모으기](src/shared/lib/recommend/collectCategoryCandidates.ts), [3레일 계산과 저장](src/shared/lib/recommend/rebuildUserRails.ts)

<details>
<summary>생각의 흐름 자세히 보기 (v1 -> v2 -> v3)</summary>

#### v1. 추천을 넣기로 하고, AI에게 고르게 하다

**문제**

- 각 페이지가 기본 기능에만 충실해서, 들어가면 예상한 것만 보이고 의외의 발견이 없음
- 비슷한 서비스와 비교하면 최소한 같은 수준, 가능하면 플러스 알파가 필요
- "단조롭다"를 고치려면 무엇을 더할지 먼저 객관적으로 정의해야 함

**탐색**

- 다른 서비스를 보니, 짧은 제목 아래 어울리는 상품을 늘어놓는 레일 UI가 눈에 띔
- 예상한 내용 사이에 의외의 것이 있을 때 흥미가 생긴다고 판단

**결정**

- "의외의 것" = 서비스 정체성에 맞게 **지금 보는 책과 비슷한 다른 책** -> 각 페이지에 추천 레일
- 레일이 자주, 눈에 띄는 곳에 보이면 피로감으로 이탈할 수 있어서 **페이지 맨 아래**에 배치
- 추천의 기본 흐름을 찾아보니 **데이터 수집 -> 후보 생성 -> 순위 -> 재정렬**. 무엇을 기준으로 모으느냐가 품질을 좌우함
- 처음 구상은 베스트셀러, 신간 등 목록별로 책을 모아 기준과 함께 AI에게 넘기는 것. 하지만 만들기 전에 걱정이 생김
  - AI가 고른 책이 실제 API에 있나? 없으면 어떻게 하나?
  - 고른 책이 정말 맞는 추천인가?
  - 답이 매번 다른데, 위 두 문제가 한 번도 안 난다고 장담할 수 있나?

**구현**

- 알라딘 베스트셀러, 신간, 주목할 신간, 블로거 베스트를 모아 중복과 이미 반응한 책을 뺀 약 100권을 후보로
- 반응한 책과 후보 목록(ISBN, 제목, 저자, 분류)을 AI에게 주고 "이 중에서만 20권을 골라 취향 저격, 새로운 발견 두 그룹으로 나눌 것, 없는 책은 절대 지어내지 말 것"으로 범위를 제한
- 응답은 zod 스키마로 형식을 강제(structured output)하고, 서버가 AI가 고른 ISBN을 후보 목록과 다시 대조해 목록에 없거나 중복된 책은 걸러냄 -> 실측 환각 0 (10/10)
- 비용을 막기 위해 1시간 쿨다운 + 하루 3회 제한, 결과는 DB에 저장해 다시 열 때는 AI를 부르지 않음
- 모델은 공개된 품질 자료를 비교하고, 평소 써서 익숙한 점까지 고려해 Claude Haiku를 선택

> 근거: [`40132d8` AI 도서 추천 기능 구현](https://github.com/R-KIMYONG/BookIn/commit/40132d8), [프롬프트(후보 안에서만 고르기)](https://github.com/R-KIMYONG/BookIn/blob/40132d8/src/shared/domain/recommend/constants.ts), [후보 대조, 쿨다운](https://github.com/R-KIMYONG/BookIn/blob/40132d8/src/app/api/recommend/route.ts)

#### v2. AI에게서 "고르는 일"을 빼다

**문제 (v1을 써 보니)**

- 라벨별로 직접 가져온 목록이라 후보의 범위와 양이 적음
- 입력과 출력이 많아서 추천 1번의 출력 토큰 비용이 큼. 1,000~10,000명이 동시에 쓴다고 가정하면 감당하기 어려움
- 실측 환각은 0이었지만, 그건 지금까지의 결과일 뿐 **앞으로도 그렇다는 보장은 아님**. 10번, 100만 번 맞아도 그다음 한 번은 틀릴 수 있는 게 AI의 답
  - 검증으로 걸러내면 없는 페이지로 가는 사고는 막지만, 그만큼 추천 수가 줄어 결과가 들쭉날쭉해짐
  - 핵심은 "틀린 적이 있나"가 아니라 **"결과를 예측할 수 있나"** -> AI가 전부 하던 과정을 단계로 나누고, AI가 빠질 수 있는 단계에서는 빼기로 함

**탐색**

- 문제는 수집이 아니라 후보 생성 단계 -> 직접 고른 몇 개 목록이 아니라, **모든 책이 언제든 추천될 수 있는 상태**여야 함
- 후보를 AI에게 주지 않는다면 결과도 AI가 정하면 안 됨. 프롬프트를 아무리 다듬어도 가끔 틀리는 불안정한 요소이기 때문
- **임베딩**을 찾음. AI는 책을 벡터로 바꿀 때만 쓰고, 나머지는 기준과 가장 가까운 책을 검색하면 됨 -> 더 단순하고 결과가 예측 가능
- 다만 이때는 기능 구현에 집중해서 API 약관을 깊게 보지 못함 (-> v3의 원인)

**구현**

- AI에 의존하던 고르기와 순위를 모두 임베딩 검색으로 교체
- 관리자 라우트로 알라딘 목록을 분야별로 돌며 책(책소개 포함)을 `book_catalog` 테이블에 모으고, 다른 라우트로 임베딩 생성 (Supabase Edge Function의 gte-small, pgvector)
- 사용자가 반응한 책들의 벡터 평균으로 카탈로그에서 가까운 책을 검색 (`match_book_for_user` RPC)
- AI(Haiku)는 검색 결과를 한 줄로 요약하는 취향 요약과 라벨에만 사용

> 근거: [`97834d9` 임베딩, pgvector 기반 v2 추천](https://github.com/R-KIMYONG/BookIn/commit/97834d9), [카탈로그 수집](https://github.com/R-KIMYONG/BookIn/blob/97834d9/src/app/api/admin/build-catalog/route.ts), [gte-small 임베딩 함수](https://github.com/R-KIMYONG/BookIn/blob/97834d9/supabase/functions/embed/index.ts)

#### v3. 저장하지 않고, 요청할 때 계산하다

**문제**

- 알라딘 OpenAPI 종료로 데이터 소스를 YES24로 옮김 ([2번](#decision-2)). YES24 약관은 대량 수집으로 DB를 만드는 것을 금지해서, 기존 카탈로그를 유지할 수 있는지가 문제
- 기존 카탈로그 방식이 되는지 YES24에 직접 문의 -> **불가** 회신 (2026-10-29)
  - 목록 API로 받은 도서 정보와 임베딩을 주기적으로 모아 DB에 저장하는 것은, 외부에 제공하지 않더라도 약관 제6조 ③2호의 "대량, 체계적 수집으로 별도 DB 구축"에 해당
  - 허용되는 건 서비스 제공에 필요한 범위의 **일시 캐싱**과, **사용자가 직접 등록한 도서의 최소 정보** 저장뿐
  - 대량 저장을 위한 별도 승인이나 제휴 절차도 없음 -> 비용을 내거나 협의해서 풀 수 있는 길도 막힘
- 카탈로그를 다른 곳에서 채울 수 있는지 다시 탐색
  - 국립중앙도서관: 저장은 자유로움. API 키를 받아 베스트셀러 도서들로 직접 조회해 보니, 책소개가 있는 책도 있었지만 대부분 없음 -> 임베딩 품질을 낼 수 없음
  - 국립중앙도서관 + 카카오(책소개 일부): 책소개는 생기지만 책 1권에 요청이 2번이라 비효율적이고, 카카오도 영구 저장은 금지
  - 도서관 정보나루: "서비스 이용 외 목적의 복제" 금지 조항이 있어 카탈로그 원천으로는 회색 지대
  - 알라딘: 약관을 다시 보니 캐시를 포함한 저장을 금지해, 같은 방식으로 이어 갈 수 없음
- 결론: **책소개가 있는 곳은 저장이 안 되고, 저장이 되는 곳은 책소개가 없음**

**탐색**

- 영구 카탈로그 대신 몇백 권을 임베딩해 하루만 보관하는 방식을 검토 -> 하루 저장도 대량 수집으로 볼 수 있어 접음
- 금지되는 건 책 정보를 대량으로 쌓는 것 -> 책소개와 벡터는 쓰고 바로 버리고, 저장은 **추천 결과(화면에 그릴 최소 정보)**까지만
- 후보를 어디서 모을지: 처음엔 기준 책 작가의 다른 책을 후보로 썼지만, 같은 작가만 나와 추천이 억지스러움
  -> YES24 **분류 목록**(책 정보가 아님)을 저장해 분류 이름을 임베딩해 두고, 기준 책과 **비슷한 분류의 베스트셀러**를 후보로 쓰기로 함

**구현**

- **책 카탈로그는 전부 삭제**. 대신 YES24 분류 목록 약 1,300개와 분류 이름 임베딩만 `book_category_catalog`에 저장(월 1회 동기화)
- 임베딩을 두 층으로 나눠 씀: **분류 임베딩(저장)으로 "어디서 찾을지"를 정하고, 책 임베딩(쓰고 버림)으로 "어떤 순서로 보여줄지"를 정함**
- 사용자가 좋아요, 북마크, 댓글로 반응하면 응답을 보낸 뒤 백그라운드(`after()`)에서 계산
  - 기준 책의 소분류 확인 -> 분류 임베딩으로 비슷한 분류 선택 -> 그 분류들의 YES24 베스트셀러를 후보로(책소개 포함)
  - 같은 책의 다른 판, 세트, 참고서 등을 정리 -> 기준 책과 후보를 한 번에 임베딩 -> 메모리에서 코사인 유사도로 순위
  - 결과는 화면용 정보(제목, 저자, 표지 등)만 저장하고, **책소개와 벡터는 저장하지 않고 버림**
- 상세, 검색, 카테고리처럼 누가 봐도 같은 레일은 책(분류)별로 하루 캐시 -> YES24가 허용한 일시 캐싱 범위
- 임베딩 엔진은 Supabase Edge Function의 gte-small에서 **Voyage AI**로 교체. gte-small은 CPU 2초 제한에 모델 로딩만 약 1.9초가 걸려 후보 수십 권을 한 번에 처리할 수 없었음(Voyage는 무료 2억 토큰)
- 마이페이지는 대부분 저장된 결과만 읽고, 추천이 없거나 오래됐을 때만 다시 계산

> 근거: [`369ee1c` 추천 v3 분류 임베딩과 Voyage 랭킹 레일](https://github.com/R-KIMYONG/BookIn/commit/369ee1c), [분류 카탈로그 SQL](supabase/migrations/20261106000000_book_category_catalog.sql), [분류로 후보 모으기](src/shared/lib/recommend/collectCategoryCandidates.ts), [3레일 계산과 저장](src/shared/lib/recommend/rebuildUserRails.ts)

</details>

</details>
<a id="decision-4"></a>
<details>
<summary><b>4. AI 디깅: 로그인 없이 열어 두되, 반복 사용은 서버에서 제한</b></summary>

> **결론**: 로그인 없이 쓰는 유입 기능이라 열어 두되, 입력은 선택지로 막고 하루 사용량은 서버가 원자적으로 세서, 한 유저가 반복해서 쓰는 비용을 줄였습니다.

- **입력**: 자유 입력 대신 질문 은행의 선택지만 허용(서버 화이트리스트) -> 프롬프트 인젝션이 들어올 입력면 자체를 없앰
- **횟수**: 비회원 하루 1회, 회원 5회. 브라우저가 아니라 Postgres에서 한 문장 upsert(`insert … on conflict … returning`)로 +1 -> 연타나 동시 요청에도 정확하고, 외부 서비스를 늘리지 않음
- **권한**: 사용량 함수 실행 권한을 서버(`service_role`)에만 -> 공개 키로 남의 횟수를 소진시키는 것을 차단
- **실패 시**: 횟수를 셀 수 없으면 LLM을 부르지 않음(503, fail-closed)

**트레이드오프**: 비회원 키(IP + User-Agent + 언어의 해시)는 네트워크나 브라우저 정보를 바꾸면 다시 1회가 생김 -> 일반 사용자의 반복 사용은 막지만, 작정한 스크립트까지는 막지 못함

> 근거: [`4735cfd` 디깅 API 남용 방지](https://github.com/R-KIMYONG/BookIn/commit/4735cfd), [입력 검사 `route.ts`](src/app/api/digging/route.ts), [사용량 SQL](supabase/migrations/20261126000000_digging_usage.sql), [`consumeDiggingQuota.ts`](src/shared/lib/digging/consumeDiggingQuota.ts)

<details>
<summary>생각의 흐름 자세히 보기</summary>

#### 1. 고민한 문제

디깅은 **처음 온 사람이 로그인 없이** 취향에 맞는 책을 발견하게 하는 유입용 기능입니다. 그런데 요청 1번이 Claude Haiku 1회 + Voyage 임베딩 + YES24 조회로 이어져서, 다음 문제가 서로 부딪혔습니다.

- **비용**: 열어 두면 비용이 사용자 수가 아니라 **요청 수**에 비례해서 늘어남. 누가 반복 호출하면 상한이 없음
- **입력 악용**: 자유 입력을 받으면 프롬프트 인젝션, 긴 입력으로 토큰 낭비가 가능
- **유입 목적**: 로그인을 강제하면 비용은 막히지만, "가볍게 해 보는" 첫 경험이 사라짐
- **우회**: 브라우저에서 횟수를 세면 저장소만 지우면 초기화됨
- **동시성**: 같은 사람이 버튼을 연타하면 요청 여러 개가 동시에 "아직 0회"로 판단할 수 있음

#### 2. 고려한 방향

| 영역      | 후보                                 | 판단                                                                                          |
| --------- | ------------------------------------ | --------------------------------------------------------------------------------------------- |
| 입력      | 자유 입력 + "악용하지 마" 프롬프트   | ✗ 프롬프트로 프롬프트 인젝션을 막을 수 없음                                                   |
|           | **선택형 문답 (정해진 선택지만)**    | ✓ 입력면 자체가 사라짐                                                                        |
| 접근      | 로그인 필수                          | ✗ 유입 목적과 충돌                                                                            |
|           | **비회원 1회, 회원 5회**             | ✓ 체험은 열고, 더 쓰고 싶으면 가입 동기                                                       |
| 횟수 저장 | localStorage, 쿠키                   | ✗ 지우면 초기화                                                                               |
|           | 미들웨어 rate limit (Upstash 등)     | △ 분당 제한은 쉽지만 "하루 n회, 회원 차등"은 결국 저장소가 필요하고 외부 서비스가 하나 늘어남 |
|           | **이미 쓰는 Postgres**               | ✓                                                                                             |
| 횟수 계산 | 앱에서 읽고 -> 비교하고 -> 쓰기      | ✗ 동시 요청에서 둘 다 통과                                                                    |
|           | **DB 한 문장으로 +1 하고 결과 받기** | ✓                                                                                             |

#### 3. 결정 기준

1. **유저 한명의 하루 사용 횟수를 제한할 수 있는가**: 완벽한 차단보다 일반적인 반복 사용을 막는게 목표
2. **로그인 없이 한 번은 써 볼 수 있는가**: 유입 기능이라는 존재 이유를 지킴
3. **횟수의 진실이 서버에 있는가**: 브라우저는 표시만, 판단은 서버
4. **새 인프라 없이 되는가**: 혼자 운영하는 서비스라 외부 서비스가 늘면 장애 지점과 비용도 늘어남

#### 4. 코드로 푼 방법

**입력: 선택지 밖의 값은 400** ([`route.ts`](src/app/api/digging/route.ts))

```ts
const isValidSignals = (value: unknown): value is string[] =>
  Array.isArray(value) &&
  value.length > 0 &&
  value.length <= QUESTIONS_COUNT && // 최대 5개
  value.every((s) => VALID_SIGNALS.has(s)); // 질문 은행 선택지 안의 값만
```

- 이 검사를 횟수 차감보다 **먼저** 해서, 잘못된 요청은 횟수를 쓰지 않음
- 시스템 프롬프트는 `import 'server-only'` 파일([`prompt.ts`](src/shared/lib/digging/prompt.ts))에 둬서 브라우저 번들에 섞이면 빌드가 실패함

**횟수: 한 문장으로 +1, 결과로 판단** ([`digging_usage.sql`](supabase/migrations/20261126000000_digging_usage.sql), [`consumeDiggingQuota.ts`](src/shared/lib/digging/consumeDiggingQuota.ts))

```sql
insert into public.digging_usage (actor_key, used_on, count)
values (p_actor_key, p_used_on, 1)
on conflict (actor_key, used_on)
do update set count = digging_usage.count + 1
returning count
```

- 같은 행에 대한 동시 요청은 DB가 순서대로 처리 -> 연타해도 정확히 셈
- +1 한 결과가 한도를 넘으면 429 (비회원 1, 회원 5)
- 누구인지: 회원은 `user:<uuid>`, 비회원은 `device:<IP + User-Agent + 언어의 HMAC 해시>` -> 원본 IP는 저장하지 않음
- 이 함수를 브라우저가 공개 키로 직접 부르면 **남의 횟수를 소진**시킬 수 있음 -> 실행 권한을 서버(`service_role`)에만 줌

```sql
revoke execute on function public.increment_digging_usage(text, date) from public, anon, authenticated;
grant  execute on function public.increment_digging_usage(text, date) to service_role;
```

#### 5. 이 선택의 단점, 그리고 어떻게 메웠나

| 단점                                                                                        | 대응                                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **선택지만 고르면 표현이 단조롭고, 매번 같은 질문이면 다시 할 이유가 없음**                 | 질문 은행에서 매번 5문항을 뽑되, 분위기와 목적 차원은 꼭 넣고 나머지는 차원이 겹치지 않게 시드 셔플([`selectQuestions.ts`](src/shared/domain/digging/selectQuestions.ts)). 선택지는 고정이어도 조합은 매번 다르고, AI는 그 조합으로 검색 문장을 새로 씀 |
| **같은 공유기 뒤의 다른 사람이 같은 키로 묶여 대신 막힐 수 있음**                           | IP만이 아니라 브라우저(User-Agent)와 언어까지 섞어 충돌을 줄임. 막혀도 429 응답이 "로그인하면 더 할 수 있어요"를 안내해서, 회원 키(`user:`)로 빠져나갈 길이 있음                                                                                        |
| **횟수를 확인하는 DB가 실패하면 기능 전체가 멈춤**                                          | 의도한 선택(fail-closed). "셀 수 없으면 통과"로 두면 장애 순간이 비용 구멍이 됨(기준 1 > 가용성). 503과 "잠시 후 다시" 안내로 구분                                                                                                                      |
| **브라우저가 아는 상태와 서버 기록이 어긋남** (로그아웃하면 화면은 "1회 가능", 서버는 거부) | 저장소를 역할별로 분리하고, 에러에 `status`를 담아 429면 "다시 시도" 대신 로그인 안내 -> [트러블슈팅 1](#-트러블슈팅)                                                                                                                                   |
| **네트워크나 브라우저 정보를 변경하면 다시 1회가 생김**                                     | 일반 사용자의 반복 사용을 막는 것이 목표라 받아들임.                                                                                                                                                                                                    |

#### 6. 아직 남은 것

- **횟수를 먼저 차감하고 LLM을 부르기 때문에, 그 뒤에서 실패(502)해도 횟수는 돌아오지 않음.** 비회원은 하루 1회라 이 경우 그날은 다시 못 씀
  - 차감을 뒤로 미루면 동시 요청이 한도를 넘어 LLM을 부를 수 있어서(기준 1 위반) 지금 순서를 유지
  - 다음 방향: 실패한 단계(`stage`)가 외부 API 쪽이면 횟수를 1 되돌리는 RPC 추가
- **사용량 로직(라우트, RPC)은 자동 테스트가 없음.** 수동으로 검증했고, 라우트 테스트(400 -> 429 -> 503 순서) 추가 예정

</details>

</details>
<a id="decision-5"></a>
<details>
<summary><b>5. 조회수: 로그인하지 않은 사용자도 하루 1회만 세기</b></summary>

> **결론**: 조회수를 랭킹 점수에 쓰기 때문에 "한 사람이 한 책을 하루 1회"만 세야 했습니다. 로그인 여부와 관계없이 사람을 구분할 단서로 브라우저의 "지문"을 떠올렸고, 기기 쿠키(1차)와 IP, 브라우저, 언어 조합 해시(2차)를 함께 써서 화면, 서버, DB 4개 층에서 중복을 막았습니다.

- **기준**: 한 사람이 한 책에 하루 여러 번 들어와도 +1만. 하루는 KST 기준
- **1차 기기 쿠키**: httpOnly 쿠키에 랜덤 키를 두고, DB unique `(device_key, item_id, view_date)`로 하루 1회를 DB가 보장
- **2차 복합 해시**: 쿠키를 지우거나 시크릿 모드여도, 오늘 같은 책에 같은 IP + 브라우저 + 언어 해시가 있으면 건너뜀
- **숫자 관리**: 기록(`book_views`)이 들어갈 때만 트리거가 `book_stats.view_count +1` -> 카드는 목록의 책들을 한 번의 쿼리로 읽음

**트레이드오프**: 같은 와이파이, 같은 브라우저, 같은 언어인 두 사람은 한 명으로 셀 수 있음 -> 많이 세는 것보다 적게 세는 쪽을 택함

> 근거: [조회 기록 라우트](src/app/api/view/route.ts), [화면에서 한 번만 보내는 `ViewTracker`](src/app/%28public%29/%28detailMainPage%29/%5Bid%5D/_components/ViewTracker.tsx), [unique 인덱스와 트리거 SQL](supabase/migrations/20261029000000_yes24_item_id_schema.sql), [카드 숫자 일괄 조회](src/shared/lib/server/entities/getBookStatsByItemIds.ts)

<details>
<summary>생각의 흐름 자세히 보기</summary>

**문제**

1. 책 카드마다 조회수를 보여줘야 하는데, 카드마다 따로 가져오면 요청이 카드 수만큼 늘어남 -> 좋아요, 북마크처럼 한 번에 가져와야 함
2. 한 사용자가 같은 책 상세에 하루에도 여러 번 들어올 수 있음 -> 조회수는 랭킹 점수(조회 × 2)에 들어가므로 정확해야 함. 기준은 **한 사람, 한 책, 하루 +1**
3. 로그인 유저는 계정으로 구분하면 되지만, 로그인하지 않은 게스트는 무엇으로 "같은 사람"을 판단할지가 문제

**탐색**

- 포인트는 로그인 여부와 관계없이 "지금 이 사용자"를 특정할 단서
- 사람마다 유일한 것 -> 지문. 지문을 스캔할 수는 없으니 브라우저에서의 지문은 무엇인지 찾아봄 -> IP, 브라우저 정보(User-Agent), 언어, 쿠키를 조합하면 지문과 비슷한 효과를 낼 수 있음
- 다만 단서 하나만으로는 부족함
  - **쿠키만**: 시크릿 모드나 쿠키 삭제로 뚫림
  - **IP만**: 같은 와이파이를 쓰는 사람들이 한 명으로 묶이고, 모바일은 IP가 자주 바뀜
  - -> 쿠키를 기본으로, IP 조합을 보조로 함께 쓰기로 함

**구현: 4개 층**

| 층          | 막는 것                      | 방법                                                                                                                         |
| ----------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| ① 화면      | 리렌더로 요청이 여러 번 나감 | `ViewTracker`가 `useRef`로 마운트당 1번만 보냄                                                                               |
| ② 기기 쿠키 | 새로고침 반복                | httpOnly 쿠키(랜덤 키, 1년) + DB unique `(device_key, item_id, view_date)`. 동시 요청으로 충돌(23505)해도 "이미 셈"으로 처리 |
| ③ 복합 해시 | 쿠키 삭제, 시크릿 모드       | `IP + User-Agent + 언어`를 해시해 오늘 같은 책에 같은 값이 있으면 건너뜀                                                     |
| ④ DB 트리거 | 숫자를 직접 올리기           | `book_views`에 행이 들어갈 때만 `book_stats.view_count +1`                                                                   |

```ts
const compositeHash = hashIdentifier(`${ip}::${ua}::${acceptLang}`);
const todayKST = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date());

// 2차: 오늘 같은 책에 같은 해시가 있으면 이미 센 것으로 처리
const { data: softMatch } = await admin
  .from('book_views')
  .select('id')
  .eq('item_id', itemId)
  .eq('view_date', todayKST)
  .eq('composite_hash', compositeHash)
  .limit(1);
if (softMatch?.length) return NextResponse.json({ ok: true, reason: 'soft_dedup' });

// 1차: (device_key, item_id, view_date) unique 충돌은 "이미 셈"
const { error } = await admin.from('book_views').insert({
  /* device_key, composite_hash, ip_hash ... */
});
if (error && error.code !== '23505') return NextResponse.json({ error: error.message }, { status: 500 });
```

- 서버는 UTC라 날짜를 그냥 쓰면 오전 9시에 하루가 바뀜 -> KST 날짜로 맞춤
- 우려 1번은 숫자를 따로 관리해서 해결: 기록은 `book_views`, 숫자는 `book_stats`. 카드는 매번 기록을 세지 않고, 목록의 책들을 `.in(item_id)` 한 번의 쿼리로 읽음
- IP는 원문을 저장하지 않고 비밀 키로 해시한 값만 저장

**단점과 판단**

| 단점                                                                                               | 판단                                                                                                                                        |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 같은 와이파이, 같은 브라우저, 같은 언어인 두 사람은 2차 해시가 같아 한 명으로 셀 수 있음 (적게 셈) | 받아들임. 많이 세는 것보다 적게 세는 쪽이 낫다고 판단. 조회수 부풀리기를 줄일 수 있고, 같은 와이파이에서 같은 날 같은 책을 보는 경우는 드묾 |
| 같은 계정이라도 폰과 PC에서 보면 2회로 셈                                                          | 의도함. 조회수는 계정이 아니라 기기 기준. 게스트로 보다가 로그인해도 같은 기기면 다시 세지 않음                                             |
| 봇이 빠르게 반복 호출하는 것은 막지 못함                                                           | 남은 과제. 같은 IP, 브라우저가 N분 안에 올린 조회 수를 제한하는 방향 검토 중                                                                |

</details>

</details>

---

## 🛠 트러블슈팅

<details>
<summary><b>1. 같은 사용자, 다른 기록: 화면은 "오늘 1회 가능", 서버는 "이미 사용함"</b></summary>

- **증상**: 비회원으로 디깅 -> 로그인 -> 로그아웃하면 화면은 다시 "오늘 1회 가능"인데 누르면 서버가 거부(429). 다른 답을 골라도 이전 결과가 남고, 횟수를 다 써도 "다시 시도" 버튼이 뜸
- **원인**: localStorage 값 하나가 "개인 결과"와 "오늘 썼는지"를 겸함 + 결과에 어떤 답으로 받았는지 없음 + 에러가 `status` 없는 `Error`라 429와 503을 구분 못 함
- **해결**: 저장소를 역할별로 분리, 결과에 답을 함께 저장, `status`를 담은 에러 클래스로 429면 로그인 안내
- **교훈**: 상태를 "결과", "사용 여부", "에러 종류"로 나누고, 사용 가능 여부는 서버가 알려준 상태로 판단하게 하니 화면 처리가 명료해짐

> 근거: [`e827ecd` 디깅 화면을 서버 사용량 제한과 맞춤](https://github.com/R-KIMYONG/BookIn/commit/e827ecd), [`dailyStore.ts`](src/shared/domain/digging/dailyStore.ts), [`DiggingResult.tsx`](src/app/%28public%29/digging/_components/DiggingResult.tsx)

<details>
<summary>자세히 보기</summary>

**배경**

서버에 하루 사용량 제한(비회원 1회, 회원 5회, [의사결정 4번](#decision-4))을 넣자, 그전까지 브라우저가 혼자 판단하던 "오늘 했는지"가 서버 기록과 어긋나기 시작함

**원인 분석: 문제 3개가 겹쳐 있었음**

1. **값 하나가 두 역할**: `digging_daily_v2` 하나에 오늘의 결과를 저장하고, 그 값이 있는지로 "오늘 썼는지"도 판단
   - 결과는 개인 정보라 로그아웃하면 지워야 함 -> 지우면 "오늘 썼다"는 사실도 함께 사라짐 -> 화면은 다시 1회 가능, 서버는 이미 1회 사용
2. **결과에 질문이 없음**: 저장값이 `{ date, reader, books }`뿐이라, 다른 답으로 다시 해도 "오늘 결과가 있다"만 보고 이전 결과를 보여줌
3. **에러에 상태 코드가 없음**: `throw new Error(message)`라 화면은 "오늘 다 씀(429)"과 "일시 오류(503)"를 구분할 수 없음 -> 429에도 "다시 시도"가 떠서 같은 실패를 반복

**해결**

```ts
// 역할별 키 분리: 결과는 로그아웃 때 지우고, 비회원 사용 기록은 남김
export const STORAGE_KEY = 'digging_daily_v2'; // 오늘의 결과 (answers 포함)
export const GUEST_USED_KEY = 'digging_guest_used'; // 이 기기에서 오늘 썼는지

// 결과는 같은 답일 때만 다시 보여줌
if (JSON.stringify(saved.answers) === answersKey) {
  setReader(saved.reader);
  setBooks(saved.books);
}

// 상태 코드를 담은 에러 -> 429면 "다시 시도" 대신 로그인, 회원가입 안내
export class DiggingRequestError extends Error {
  status: number; /* ... */
}
```

- 로그아웃할 때는 결과(`STORAGE_KEY`)만 지움 ([`HeaderLogoutForm.tsx`](src/components/layout/header/HeaderLogoutForm.tsx))
- 서버가 429를 주면 화면도 "오늘 사용함"으로 기록을 고침 -> 다른 경로로 어긋나도 한 번 요청하면 서버 기준으로 맞춰짐
- 시크릿 모드처럼 저장이 안 되는 환경은 그냥 넘어감 -> 마지막 방어선은 서버의 429

**남은 한계**: 브라우저 저장소는 표시용이라 지우면 버튼은 다시 열림. 다만 서버가 거부하므로 비용과 횟수에는 영향 없음

</details>

</details>

<details>
<summary><b>2. 로컬은 멀쩡한데 배포에서만 느린 목록, 마지막 페이지 504</b></summary>

- **증상**: 배포에서만 목록의 탭, 페이지 이동이 느리고, 카테고리 마지막 페이지 계산은 504 / "Connection closed"
- **원인**: 알라딘의 전체 개수가 부정확해 마지막 페이지를 여러 번 순차 호출로 찾았는데, 이 계산과 무거운 서버 작업이 렌더링 경로(RSC)에 묶여 이동할 때마다 다시 실행됨
- **해결**: 1차로 shallow 이동(`replaceState`)으로 빨라졌지만 뒤로가기가 깨짐 -> 2차로 마지막 페이지 계산을 렌더 경로에서 분리해 캐시하고, 목록은 클라이언트 `useQuery` + `pushState`로 히스토리까지 복원
- **교훈**: 문제를 고친 뒤에는 개발, 빌드, 배포 단계에서 각각 다시 테스트하고, 그 과정을 메모로 남김

> 근거: [`f829484` shallow 이동 전환](https://github.com/R-KIMYONG/BookIn/commit/f829484), [`0aa38bc` "Connection closed" 해결](https://github.com/R-KIMYONG/BookIn/commit/0aa38bc), [`f944b03` 마지막 페이지 계산 분리, 캐시](https://github.com/R-KIMYONG/BookIn/commit/f944b03), [`69fed48` pushState로 뒤로가기 복원](https://github.com/R-KIMYONG/BookIn/commit/69fed48)

<details>
<summary>자세히 보기</summary>

**배경**

알라딘 API는 `totalResults`가 실제 페이지 수와 맞지 않아(특히 외국도서, eBook), 마지막 페이지를 직접 찾아야 했음. 1, 2, 4, 8…로 페이지를 두 배씩 늘려 빈 페이지를 찾고, 그 사이를 이진 탐색(O(log n), 조합당 약 12회 호출)

**원인 분석: 로컬에서는 안 보인 이유**

- 이 탐색이 서버 컴포넌트(`CategoryListWrapper`) 렌더 안에서 돌았음 -> 페이지나 탭을 옮길 때마다 서버 렌더 전체가 탐색 최대 12회를 기다림
- 로컬에서는 티가 안 났지만, 배포에서는 최대 12번의 순차 호출이 쌓여 타임아웃 -> RSC 스트림이 끊기며 "Connection closed". 나중에 함수가 미국에서 실행되고 있던 것을 확인했는데([의사결정 1번](#decision-1)), 호출마다 왕복이 길어진 것도 영향을 줬을 것으로 봄
- 여기에 서버 캐시 fetch(`next.revalidate`)에 `AbortSignal`을 함께 넘겨, 캐시된 요청이 취소되며 스트림이 끊기는 문제도 겹쳐 있었음

**1차: 빨라졌지만 임시방편**

- 페이지, 탭 이동을 서버 이동 대신 `history.replaceState`(shallow)로 바꾸고 목록은 React Query로 클라이언트에서 가져옴 -> 즉시 빨라짐
- 그런데 `replaceState`는 히스토리를 쌓지 않아 **뒤로가기가 이전 페이지로 가지 않음** -> 사용자 경험을 깨는 수습이라고 판단

**2차: 원인 해결**

- 마지막 페이지 탐색을 렌더 경로에서 빼고 `unstable_cache`(1시간)로 감싼 별도 계산으로 분리, 라우트에 `maxDuration = 60` -> 처음 한 번만 느리고 이후는 캐시
- 서버 캐시 fetch에서는 `AbortSignal`을 빼고, 취소는 클라이언트 fetch에서만
- shallow 이동을 `pushState` 기본으로 바꿔 뒤로, 앞으로 가기 복원. 마이페이지는 탭, 섹션, 페이지는 `push`(되돌아올 수 있게), 정렬, 필터, 검색은 `replace`(히스토리가 지저분해지지 않게)로 나눔

**이후**: YES24로 옮기면서 `totalCount`를 정확히 주므로 마지막 페이지 탐색 자체가 사라짐 ([의사결정 2번](#decision-2))

</details>
</details>

<details>
<summary><b>3. 도서 검색 결과에 음반, DVD가 섞임</b></summary>

- **증상**: "데미안"을 검색하면 블루레이, LP, CD가 책보다 먼저 노출
- **원인**: YES24 검색 범위 `ALL`은 "모든 책"이 아니라 "모든 상품"
- **해결**: 1차로 상품 유형(도서, 외서, eBook)만 허용 -> 만화, 전집, 수입 원서까지 빠짐 -> 2차로 실제 응답을 조사해 상품 분류 경로의 대분류(국내도서, 외국도서, eBook)로 필터
- **교훈**: API 값의 의미를 이름만 보고 추측하지 않고, 만들려는 기능에 맞는 결과가 오는지 여러 검색어로 직접 확인함

> 근거: [`e832475` 책이 아닌 상품 제외](https://github.com/R-KIMYONG/BookIn/commit/e832475), [`getYes24Search.ts`](src/shared/lib/yes24/getYes24Search.ts), [`constants.ts`](src/shared/lib/yes24/constants.ts)

<details>
<summary>자세히 보기</summary>

**원인 분석**

- YES24 검색 API의 범위는 `ALL`, `BOOK`, `FOREIGN`, `EBOOK` 네 가지. 화면의 "전체"를 `ALL`로 보냈는데, `ALL`은 책뿐 아니라 음반, DVD, 문구까지 포함한 전체 상품
- 인기도 순이면 같은 제목의 영화 블루레이나 LP가 책보다 위에 올라옴

**1차: 유형 이름으로 허용 -> 너무 많이 걸러짐**

- 응답의 상품 유형이 도서, 외서, eBook인 것만 남김 -> 검증해 보니 만화, 전집, 수입 원서처럼 **책인데 유형 이름이 다른 상품**까지 빠짐
- 책 유형을 하나하나 나열하는 방식은 새 유형이 생기면 또 빠짐

**2차: 실제 응답 조사 -> 대분류로 필터**

- 15개 검색어로 실제 응답을 모아 보니 책 유형은 8가지였고, 모두 상품 분류 경로(`goodsSortNm`)의 첫 단계가 국내도서, 외국도서, eBook 중 하나
- 유형 나열 대신 이 대분류로 거름 -> 만화, 전집, 원서는 남고 음반, DVD, 문구만 빠짐

```ts
export const SEARCH_BOOK_ROOT_CATEGORIES = new Set(['국내도서', '외국도서', 'eBook']);

items: data.items
  .filter((item) => SEARCH_BOOK_ROOT_CATEGORIES.has(item.goodsSortNm.split('-')[0]))
  .map((book) => toBookSummary(book));
```

**남은 한계**: 검색 결과 수(`totalCount`)는 YES24 원본 값 그대로라, 걸러진 상품만큼 실제 표시 수보다 클 수 있음. 정확히 세려면 모든 페이지를 조회해야 해서 비용 대비 효과가 낮다고 판단

</details>

</details>

<details>
<summary><b>4. 날짜 표시 하이드레이션 에러</b></summary>

- **증상**: 상세 페이지 댓글 시각에서 하이드레이션 에러(React #418), 첫 화면에 UTC 시각이 잠깐 보였다가 바뀜
- **원인**: 시간대 없이 날짜를 포맷해서 서버(Vercel, UTC)와 브라우저(KST)가 9시간 다른 값을 그림. 자정 근처에는 날짜 자체가 하루 어긋남
- **해결**: dayjs에 시간대 플러그인을 켜고 날짜 포맷을 KST로 고정, 시간대 설정을 공통 모듈로 통일, 피할 수 없는 상대 시간("3분 전")만 경고 무시 범위를 좁힘
- **교훈**: 서버와 브라우저의 시간대가 다를 수 있으니, 날짜를 표시할 때는 기준 시간대(KST)부터 하나로 정해야 함

> 근거: [`083bac7` 날짜 표시를 KST로 고정](https://github.com/R-KIMYONG/BookIn/commit/083bac7), [`72eb8ac` 시간대 설정 공통 모듈로 통일](https://github.com/R-KIMYONG/BookIn/commit/72eb8ac), [`5079406` 경고 무시 범위 축소](https://github.com/R-KIMYONG/BookIn/commit/5079406), [`dayjs.ts`](src/shared/lib/date/dayjs.ts)

<details>
<summary>자세히 보기</summary>

**원인 분석**

- `formatDateTime`, `formatDate`가 시간대 없이 `dayjs(value).format()`을 호출 -> 실행 환경의 시간대를 따름
- 서버 렌더(Vercel은 UTC)와 브라우저(KST)의 결과가 9시간 차이 -> React가 서버 HTML과 클라이언트 렌더가 다르다고 판단해 에러
- 로컬 개발 서버는 KST에서 돌아서 재현되지 않았음

**해결**

- dayjs에 `utc`, `timezone` 플러그인을 켜고 `KST` 상수를 둔 공통 모듈에서만 가져다 씀 -> 날짜 포맷 함수는 모두 `.tz(KST)`
- 랭킹처럼 따로 dayjs 시간대를 설정하던 곳도 공통 모듈로 통일
- "3분 전" 같은 상대 시간은 렌더 시각에 따라 서버와 브라우저 값이 다를 수밖에 없음 -> `suppressHydrationWarning`을 카드 문단 전체가 아니라 상대 시간 `<span>`에만 걸어 범위를 최소화

```tsx
<p className="...">
  <span suppressHydrationWarning>{formatRelativeTime(created_at)}</span>
</p>
```

**재발 방지**: UTC 시각을 넣으면 KST로 나오는지(자정을 넘겨 날짜가 바뀌는 경우 포함) 확인하는 테스트 추가. CI(ubuntu)는 UTC에서 돌아서, 시간대 실수가 다시 들어오면 PR에서 걸림 ([`formatDateTime.test.ts`](src/shared/lib/date/__tests__/formatDateTime.test.ts))

</details>

</details>

<details>
<summary><b>5. 클릭하지 않은 책까지 API 호출: YES24 하루 한도 초과</b></summary>

- **증상**: 배포 사이트에서 디깅이 실패하고, 이어서 사이트 전체를 쓸 수 없게 됨. YES24가 429(`RATE_002`)를 반환했고, YES24 콘솔에서 하루 한도 2만 회를 모두 쓴 것을 확인
- **원인**: 12월 25~26일에는 하루 3천 회 아래였던 호출이 24일과 27일에는 한도인 2만 회까지 급증. Vercel 기록과 코드를 확인하니 최근 접속의 72.6%가 봇이었고, 책 링크가 화면에 보이기만 해도 `<Link>`의 prefetch가 YES24를 호출하고 있었음. 급증한 날의 요청별 기록은 없어 봇과 prefetch의 비중은 확정하지 못함
- **해결**: 마우스를 올리거나 터치한 책만 prefetch, 봇은 필요한 것만 허용
- **교훈**: 외부 탓부터 하지 말고, 침착하게 내 코드의 작동 흐름을 따라가며 문제가 될 만한 곳을 하나씩 확인해야 함

> 근거: [`ad29d88` 책 링크 prefetch 제한](https://github.com/R-KIMYONG/BookIn/commit/ad29d88), [`9472a2c` 봇 접근 제한](https://github.com/R-KIMYONG/BookIn/commit/9472a2c), [`BookLink.tsx`](src/components/book/BookLink.tsx), [`robots.ts`](src/app/robots.ts)

<details>
<summary>자세히 보기</summary>

**원인 분석**

YES24 응답 헤더의 남은 한도를 동작 전후로 비교해 호출 횟수를 측정

| 동작 | YES24 호출 |
|---|---|
| 책 링크 6개 prefetch (클릭 안 함) | 5회 |
| 상세 6권을 처음 열기 | 26회 |

- `loading.tsx`가 있어 prefetch 때 본문은 실행되지 않지만, `generateMetadata`가 실행되며 책 정보를 조회함
- 원인을 찾으며 확인한 Vercel 기록에서 최근 하루 접속의 72.6%가 봇이었음

**해결**

- 책 링크(`next/link`)를 `BookLink` 컴포넌트로 통일해 prefetch 규칙을 한 곳에서 관리
- `robots.ts`는 검색(Google, 네이버)과 링크 미리보기 봇만 허용, 사이트맵에서 책 상세 제외
- AI 수집 봇과 접속이 많았던 검색 수집 봇(Exa)은 Vercel 방화벽에서 차단

**트레이드오프**: prefetch를 완전히 끄면 클릭 반응이 느려질 수 있어, 관심을 보인 책만 미리 받도록 절충

**결과**: 프로덕션 빌드에서 홈의 책 링크 54개를 모두 화면에 지나가게 해도 책 prefetch 0건, 마우스를 올린 책만 1건 요청

**남은 한계**: 상세 페이지를 대량으로 직접 열면 여전히 한도를 쓸 수 있음

</details>

</details>

<details>
<summary><b>6. 배포 사이트의 책 표지가 깨짐: Vercel 이미지 변환 월 한도 초과</b></summary>

- **증상**: 배포 사이트에서 책 표지가 대부분 표시되지 않음
- **원인**: `next/image`가 표지마다 Vercel 이미지 변환을 사용해 월 한도 초과 (5,598 / 5,000). 5번에서 확인한 봇 접속도 사용량을 늘렸을 것으로 추정
- **해결**: 표지는 변환하지 않고 YES24 원본을 그대로 사용 (`unoptimized`)
- **교훈**: 가장 쉬운 길이 꼭 효율적인 길은 아님. 기본 기능도 한도와 비용을 확인하고 써야 함

> 근거: [`5e1ab8b` 표지 원본 사용](https://github.com/R-KIMYONG/BookIn/commit/5e1ab8b)

<details>
<summary>자세히 보기</summary>

**원인 분석**

- `/_next/image` 요청이 402를 반환 -> 코드나 원본 이미지가 아니라 이미지 변환 한도 문제
- 책이 계속 바뀌는 서비스라 새 표지가 보일 때마다 변환이 쌓이는 구조

**해결**

- YES24 표지는 이미 270x400으로 작아 변환으로 얻는 이득이 크지 않다고 판단
- 유료 플랜 대신 원본을 그대로 사용

**트레이드오프**: WebP 변환과 Vercel 이미지 캐시를 포기

**결과**: 표지 정상 표시. 배포 후 다시 측정한 Lighthouse 데스크톱 성능 92점

</details>

</details>

<details>
<summary><b>그 외 이슈</b></summary>

- **디깅 "책 찾기"가 배포에서 504** -> LLM 호출 + 후보 조회 + 임베딩 순차 처리가 Vercel 기본 시간 초과, 라우트에 `maxDuration = 60` 지정
- **카테고리 하이드레이션 불일치** -> 첫 SSR에 `useSearchParams`가 비어 있음, `initialData` + prop fallback
- **댓글 수정과 삭제가 즉시 반영 안 됨** -> 성공하면 관련 목록 캐시를 무효화해 다시 가져옴
- **디깅 진행상태가 날짜 지나도 남음** -> 저장과 복원 양쪽에 KST 날짜 확인 통일

</details>

---

## 📌 진행 중 / 예정

- [ ] 디깅 결과 기록(기기 간 이어보기)
- [ ] E2E 테스트 도입 (Playwright)
- [ ] 에러 모니터링(Sentry)
- [ ] Next.js 16 업그레이드
