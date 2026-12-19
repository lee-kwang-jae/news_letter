# 📬 우리동네 하남소식 — 뉴스레터 제작 지침 (확정판)

> 2026-11-10 사용자 확정: "앞으로 이 양식으로 뉴스레터를 완성한다."
> 76호(2026-11-10)부터 모든 호는 이 지침대로 만든다. **견본은 마지막으로 푸시한 76호(커밋 fe4a323)** — 다음 호는 이 화면 그대로 내용만 바꾼다. 세부 규칙 원문은 `AGENTS.md`(번호 규칙)와 `rules/` 폴더에 있고, 이 문서는 그 전체를 한곳에 모은 **작업 기준서**다. 둘이 다르면 이 문서를 고치고 사용자에게 알린다.

---

## 0. 기본

| 항목 | 내용 |
|---|---|
| 이름 | **우리동네 하남소식** (메타 제목: `매일전하는 이광재의원의 우리동네 하남소식`, 줄여서 '우하소') |
| 주소 | https://lee-kwang-jae.github.io/news_letter/ (GitHub Pages, 3주소 순환 — 0-1) |
| 파일 | `index.html` **한 파일**에 그날 호만 덮어쓴다. 날짜별 사본·아카이브를 만들지 않는다. |
| **매일 발행·전날 삭제** | 새 호를 만들면 **어제 호는 내용·사진·영상·썸네일까지 모두 지운다** (사용자 재확인 2026-11-10). 남기는 것은 고정 자산(`kjicon.png`·`top01.png`·`top.png`·`hanamnow.png`)과 **하남 행사일정 달력(`events.json`)뿐** — 달력만 한 달치를 누적한다. |
| 발행 | 평일 발행. 호수는 전 호 +1 (예: 75호 11.9 → 76호 11.10) |
| 배포 | 사용자가 채팅에 **`/git push`** 라고 쓸 때만 커밋·푸시. 그 전에는 로컬 저장까지만. 커밋 메시지: `NN호 뉴스레터 발행 (YYYY-MM-DD)` (호 발행이 아닌 수정만 올릴 때는 바뀐 내용을 적는다) |
| **이모티콘** | **장소 표시 `📍`만 쓰고 나머지 이모티콘은 쓰지 않는다** (2026-11-18 사용자 요청). 목차·섹션 제목·카드 배지·출처·맘카페 번호(`1.` `2.` `3.`)·주민 포인트/반응·공공기관 항목(일시/대상/신청/문의)·달력 문구 모두 글자로만. 화살표 `→`와 달력 넘김 `◀ ▶`는 기호라서 그대로 둔다. |
| 폴더 | 이 폴더는 하남소식 전용. 다른 프로젝트 파일 금지. `dashboard/`, `vercel.json`은 건드리지 않는다. (옛 `skill.md/` 초기 자료 폴더는 2026-11-10 삭제) |

## 0-1. 3주소 순환 (2026-11-15 사용자 결정)

- 고객이 **최근 3일치 뉴스레터가 링크에 살아 있기**를 원해 주소 3개를 돌려 쓴다. 새 호는 **가장 오래된 주소에 덮어쓴다.** 나머지 두 주소의 기사는 건드리지 않는다.
  | 순서 | 로컬 폴더 (`D:\github
ewsletter\`) | 주소 |
  |---|---|---|
  | 1 | `newsletter` | https://lee-kwang-jae.github.io/news_letter/ |
  | 2 | `news_letter_02` | https://lee-kwang-jae.github.io/news_letter_02/ |
  | 3 | `news_letter_03` | https://lee-kwang-jae.github.io/news_letter_03/ |
- 어느 주소에 몇 일자 호가 있는지는 `D:\github
ewsletter
otation.json`에 적는다.
- **우하소 달력의 원본은 언제나 `newsletter`(news_letter) 폴더의 `events.json`이다.** 자동 수집(4장)은 이 폴더에서만 한다. 사용자가 보내 주는 수동 일정도 언제든 여기에 넣는다.
- **새 호의 달력은 하루 전날 호(바로 전 주소)의 데이터를 가져온다.** 그 위에 `newsletter`에만 쌓인 자동 수집분을 더해 누적이 끊기지 않게 한다:
  `python -I .agents/tools/carry_calendar.py ../<전날 폴더>` → `python -I .agents/tools/build_calendar.py 발행일`
  (같은 일정은 전날 것을 쓰고, newsletter에만 있는 일정을 더한다. newsletter 자신이 새 호일 때도 같은 명령으로 전날 폴더와 합친다.)
- 이전 주소에서 가져오는 것은 **달력뿐**이고, 기사·사진은 사용자가 준 내용으로 새로 쓴다.
- 카카오톡 인사말 링크는 **그날 올린 주소**로 쓴다. 각 주소는 자기 저장소에 `/git push` 한다.

---

## 1. 섹션 구성 (순서 고정, 5개)

목차 제목: `<span class="brand-script">우하소</span> 뉴스레터 목차` — '우하소'만 필기체(나눔손글씨 펜, 파란색).
목차 항목은 **글자만 보여 준다 — 클릭하면 이동하는 링크를 넣지 않는다** (`<li>섹션 이름</li>`, 2026-11-10 사용자 요청).

**목차 바로 아래에는 '지금의 하남' 배너를 매호 고정으로 둔다** (2026-11-30 사용자 요청) — 누르면 https://hanamnow.com/ (하남시 실시간 생활상황판, 이광재 의원실 운영)이 새 창으로 열린다. 마크업은 5장 '지금의 하남 배너'.

| # | 섹션 | id | 타이틀 색 | 내용 |
|---|---|---|---|---|
| 1 | 우리동네 국회의원 이광재 | `#lawmaker` | 파랑 + 48px `kjicon.png` | 공약이행 → 정책반영 → 현장일지 → 이광재TV → 언론보도 |
| 2 | 하남 지역 주요 뉴스 | `#local-news` | green | 기사 2~3건 |
| 3 | 하남 맘카페 HOT 이슈 | `#mom-cafe` | pink | TOP 3 |
| 4 | 공공기관 소식지 | `#public-news` | purple | (바로 위에 복지 길잡이 배너 고정) 공고·모집·안내 2~3건 |
| 5 | 하남 행사일정 '우하소' 달력 | `#event-calendar` | orange | 월 달력 (매호 유지) |

(2026-11-11 '오늘의 하남일정' 섹션 삭제 — 달력에서 날짜를 누르면 그날 일정을 볼 수 있어 중복)

- ALL IN 하남라이프 메뉴는 2026-11-10에 **없어졌다.** 다시 만들지 않는다.
- 레이아웃·디자인·메뉴는 매일 같고, **내용과 이미지만 바꾼다.**

---

## 2. 매일 작업 순서

1. **링크 받기** — 사용자가 `현장일지 / 이광재TV / 언론보도 / 하남지역주요뉴스 / 공공기관소식지`(가끔 `공약이행`·`정책반영`) 제목 아래 링크를 붙여 준다. 맘카페는 링크가 없으면 직접 수집한다.
2. **내용 읽기** — curl로 원문을 받고, 포스터에만 정보가 있으면 이미지를 내려받아 직접 읽는다. 사실만 쓰고 지어내지 않는다.
3. **전 호 정리** — `images/`의 전 호 기사 사진·썸네일·쇼츠 영상/포스터를 지운다. 남기는 것: `kjicon.png`, `top01.png`, `top.png`, `hanamnow.png`.
4. **이미지 저장** — `images/MMDDnn.jpg` (예: 111001, 111002…), 가로 최대 1200px. 사진을 쓰는 곳은 현장일지·공약이행·공공기관 포스터뿐이다 (**언론보도·하남 지역 주요 뉴스는 사진 없음**). 공유 썸네일 `images/thumbnail-MMDD.jpg` 1200×630 — **현장일지 내용이 있으면 현장일지 사진을, 현장일지가 비어 있으면 이광재TV 화면(쇼츠 포스터)을 잘라서** 만든다 (2026-12-04 사용자 지정).
5. **본문 교체** — 섹션 1~4 카드만 바꾼다. 섹션 5(달력)와 스크립트·CSS는 그대로 둔다.
6. **머리 정보 갱신** — 배너 아래 `NN호 | YYYY년 M월 D일 발행`, `top01.png?v=MMDD`, og/twitter 이미지 `thumbnail-MMDD.jpg?v=YYYYMMDD01` (5곳 모두). **`og:url`은 `그날 주소/?NN`(NN=호수, 예: `.../news_letter_02/?83`)로 바꾼다** — 텔레그램·카카오톡은 같은 주소의 미리보기를 캐시해서, 3주소 순환으로 주소를 다시 쓰면 지난 호 사진이 나온다 (2026-11-19 사용자 요청).
7. **달력 반영** — 새 호의 공공기관 소식지·사용자가 보낸 행사를 `events.json`에 추가 → `python -I .agents/tools/build_calendar.py YYYY-MM-DD`(발행일). 다른 날짜로 시험할 때는 **반드시 `--check`** 를 붙인다(안 붙이면 그 날짜 기준으로 신청 마감 교육이 실제로 지워짐).
8. **확인** — 미리보기(`.claude/launch.json`의 `newsletter`, 포트 8765)로 이미지 깨짐·콘솔 오류·휴대폰 폭(375px) 가로 스크롤 없음 확인.
9. **보고 후 대기** — `/git push`를 기다린다.
10. **카카오톡 인사말로 마무리** — 신문이 완성되면 매번 그 호 내용으로 카카오톡 인사말을 써서 끝낸다 (2026-11-11 사용자 요청). **카카오톡 전송용이라 전체 300자 이내**(공백·줄바꿈 포함). 양식:
    ```
    [우리동네 하남소식 NN호 | M월 D일]   ← 맨 윗줄, 호수·발행일 필수 (2026-11-12 사용자 요청)

    안녕하십니까
    하남갑 국회의원 이광재입니다.

    [신문 내용 브리핑 — 현장일지·언론보도·하남 소식·맘카페 요점]

    하남 일정, 행사달력으로 매일 한눈에!   ← 달력 표어 (2026-11-12 사용자 확정, 2026-11-17부터 이모티콘 없이)

    오늘의 '우하소' 보기
    https://lee-kwang-jae.github.io/news_letter/?NN   ← 그날 주소 + `?호수` (og:url과 같게, 미리보기 캐시 방지)

    (마무리 인사 한 줄, 이모티콘 없이)   ← **매 호마다 새로 쓴다** (2026-11-15 사용자 요청). 그 호의 날씨·요일·행사·내용에 맞춘 따뜻한 한 줄, 전 호와 같은 문장 금지. 예: '주민 삶에 힘이 되는 결실을 계속 만들어 내겠습니다. 오늘 하루도 행복하십시오!'

    -우리동네 국회의원 이광재-

    ※ 우하소 수신을 원하지 않는 분은 메세지를 보내주세요.   ← **매 호 고정, 서명 바로 아래 맨 끝** (2026-12-03 사용자 요청, 2026-12-07 이 문장으로 변경). 300자 안에 들도록 브리핑·마무리를 줄인다
    ```

---

## 3. 섹션별 작성 규칙

### 3-1. 우리동네 국회의원 이광재
- **카드 순서**: 공약이행(있을 때만, 맨 앞) → 정책반영(있을 때만) → 현장일지 → 이광재TV → 언론보도 (배지도 글자만)
- **제목(h3)**: 항상 **'이광재의원'** 중심. `이광재의원, "…"` / 언론보도는 `이광재의원 "핵심 발언"` — **제목에 신문사 이름(`[매체]`)을 넣지 않는다** (2026-12-02 사용자 요청, 매체는 원문 링크 문구·출처 줄에만). '이광재' 단독 표기 금지.
- **공약이행**: `pledge-card` — 제목 아래 상자에는 **글자 없이 가운데 빨간 원형 직인('공약/이행', 둘레에 '우리동네 국회의원 이광재' 회전)**만. 페이지 열고 2초 뒤 '쿵' 찍힘. 그 아래 • 불릿 요약, 사진, `공약이행 전문 보기 (이광재 블로그) →`.
- **정책반영** (2026-11-15 새 메뉴): 공약이행과 **같은 디자인**. 카드 클래스 `pledge-card policy-card`, 배지 `정책반영`, 직인 글자만 **'정책/반영'**, 둘레 글자 '우리동네 국회의원 이광재'는 **돌지 않고 도장 아래쪽에 고정** (2026-11-15), 2초 뒤 '쿵'은 그대로. • 불릿 요약, 사진, `정책반영 전문 보기 (이광재 블로그) →`. 견본 마크업은 `.agents/rules/newsletter_design_guide.md` '정책반영 카드'.
- **현장일지**: `• 요점<br/>• 요점` 불릿 **4~5줄, 300자 이내**, 개조식 끝맺음, 1인칭(제/저) 금지. 사진 1장 + `현장일지 전문 보기 (이광재 블로그) →`.
- **이광재TV**: **요약글 없음.** 영상 플레이어와 `유튜브에서 보기 (이광재 TV) →`만.
  - 쇼츠는 `yt-dlp`로 `images/shorts_MMDD.mp4`(H.264) + `shorts_MMDD_poster.jpg` 저장 후 `<video>` 재생 (`rules/youtube_embedding_rule.md`).
  - 3분 넘는 긴 영상이거나, 유튜브가 다운로드를 막으면(봇 확인) **9:16 유튜브 iframe**으로 대체하고 사용자에게 알린다. 브라우저 쿠키는 읽지 않는다.
  - 이광재TV 칸이 비어 있으면 링크를 물어본다 (채널: https://www.youtube.com/channel/UCGQQZrLdCplaD3nktXBdmSw).
- **언론보도**: 지역뉴스처럼 **문장형(~했습니다), 300자 이내**. **사진은 절대 넣지 않는다** — 글로 요점만 정리하고 `기사 원문 보기 (매체) →` 원문 링크, 출처에 기자명. (2026-11-10 고정 지침, 변경 없음)

### 3-2. 하남 지역 주요 뉴스
- 기사당 **문장형 요약 300자 내외**(260~300자), 핵심 수치·인물만. **분야 배지(🚇 교통 같은 글자·이모티콘)는 넣지 않는다**(2026-11-15 사용자 요청), `기사 원문 보기 (매체) →`, 출처 기자명. **사진은 절대 넣지 않는다** — 글로 요점만 정리하고 원문 링크를 건다. (2026-11-10 고정 지침, 변경 없음)
- 아래 의원이 나오면 **이름을 반드시 요약에 넣는다**: 하남시의원 `정혜영`·`최승태`, 경기도의원 `오민용`·`강성삼`.

### 3-3. 하남 맘카페 HOT 이슈 (TOP 3)
- 링크가 없으면 **curl로 네이버 카페 검색**(`search.naver.com … ssc=tab.cafe.all … nso=so:r,p:1w`)을 하남 관련 검색어 15~20개로 돌려 최근 1주 글을 모은다. 크롬·브라우저 불필요.
- **전 호와 같은 주제 반복 금지.**
- 카드 형식: `1. [분야] "대표 인용"… 요약 제목` → **현황** → **주민 포인트**(실용 정보, 관련 시 이광재 의원 활동 연결) → **주민 반응** → 출처(카페 이름들).
- 실제 글에서 확인한 내용만 쓴다. 다른 지역 카페 글을 하남 이야기처럼 쓰지 않는다.

### 3-4. 공공기관 소식지
- `flex-summary` 카드: 왼쪽 글(굵은 한 줄 인용 → 설명 → 일시 / 📍 장소 / 대상 / 신청 / 문의 — 이모티콘은 장소 📍만) + 오른쪽 포스터 이미지(240px).
- 링크 문구: `공지 보기 (기관명) →`, 신청 링크가 따로 있으면 `신청하기 →` 추가.
- **네이버 폼(form.naver.com)** 은 내용을 읽을 수 없다 → 제목(og:title)과 카페 검색 등 확인 가능한 사실만 쓰고, 모르는 것은 "신청폼에서 확인"으로 두고 사용자에게 알린다.
- 날짜가 있는 행사·신청은 **달력(`events.json`)에도 넣는다.** (교육은 신청이 아직 열려 있을 때만)

### 3-5. 하남 행사일정 '우하소' 달력 (2026-11-13 제목 변경: 하남 행사일정 달력 → 하남 행사일정 '우하소' 달력, 목차도 같게)
- **데이터**: `events.json` 한 파일. **한 달치 누적**(유일한 예외 — 매호 지우지 않음). 달이 바뀌면 지난달에 끝난 행사는 스크립트가 정리.
- **6분류·고정색** (파스텔 바탕 + 진회색 글자 `#2d3748`)

  | 분류 | 색 | 넣는 것 |
  |---|---|---|
  | 행사 | `#ffd8a8` | 축제·이벤트 |
  | 공연.전시 | `#d0bfff` | 공연·연주회·경연대회·전시회 |
  | 강의 | `#a5d8ff` | 한 번 듣는 특강·강연 |
  | 교육 | `#b2f2bb` | **신청이 아직 열려 있는** 교육·강좌·체험 (수업 날짜에 표시) |
  | 접수일정 | `#dee2e6` | 모든 신청·접수·모집 기간 (교육·강의·행사 접수, 이용권·지원사업·위원 모집 등) |
  | 기타 | `#fcc2d7` | 위 5개에 해당하지 않는 일정 (설명회·박람회·상담회 등) |

  분류와 범례는 **이 순서(행사 → 공연.전시 → 강의 → 교육 → 접수일정 → 기타)** 로 둔다. (2026-11-10: 축제→행사, 공연→공연.전시, 기타 다시 추가)

- **표시 규칙**
  - 기간 행사는 가로막대. **요일 지정(매주 금, 화·목)은 `"weekdays": ["금"]`**, 회차 날짜는 `"dates": [...]` → 그날만 색칠.
  - **접수일정는 막대 없이 시작일('○○ 시작')·마감일('○○ 마감', 테두리) 칸에만**, 같은 주 행사 줄 아래에.
  - 행사일과 그 접수기간은 **별도 항목**(행사는 행사 분류, 기간은 접수일정).
  - **'접수' 분리 규칙 (2026-11-10)**: 포스터·크롤링 글에 **'접수'(신청기간·모집기간 포함)가 날짜와 함께** 나오면, 그 기간은 **접수일정**에 따로 넣고 본 교육(수업) 날짜는 **교육**에 넣는다. 행사·강의도 같다(행사일은 행사/강의, 접수기간은 접수일정). 마감일 없이 '○일부터 선착순'뿐이면 접수일정 칩은 만들지 않고 교육 카드의 '✍️ 신청' 줄로만 안내한다.
  - **'접수' 말이 없으면** 내용을 보고 직접 나눈다: 한 번 듣는 특강·강연·설명 위주 → **강의**, 여러 회차 수업·실습·체험(만들기 등) → **교육**.
  - **교육 규칙 (2026-11-10)**: 접수가 마감된 교육은 넣지 않는다. 넣을 때는 `signup`(신청 방법·기한 한 줄)을 꼭 적고, 신청 마감일이 정해져 있으면 `signup_end`(YYYY-MM-DD)도 적는다. `signup_end`가 지나면 `build_calendar.py`가 **자동으로 지운다.** 선착순처럼 마감일이 없으면 마감 소식을 들을 때 지운다. 달력 상세에 '✍️ 신청: …' 줄이 나온다.
- **넣는 출처**: 공공기관 소식지 기사, 사용자가 보낸 포스터·링크, 자동 수집 8곳(아래 4장).
- **넣지 않는 것**: 채용·봉사자 모집·대관·공모, 할인·캐시백, 설문·당첨 발표, 성료 보도, 제도·주의 안내, 하남 밖 행사, 접수가 끝났거나 절반 넘게 진행된 강좌, 끝 날짜가 없는 기간. 같은 행사는 중복으로 넣지 않는다.
- 달력 상세창·카드 링크 문구: **`공고원문클릭 →`**. 달력 위 안내 문장은 두지 않는다.
- **링크 보안 (2026-11-10)**: `events.json`의 `link`는 **`http://` 또는 `https://` 주소만** 쓴다. 다른 주소(`javascript:` 등)가 있으면 `build_calendar.py`가 멈추고 알려 준다 → 그 링크를 고치거나 빼고 다시 실행한다. 달력 화면도 http/https가 아닌 링크는 걸지 않는다.

---

## 4. 자동 수집 (달력)

- 목록: `.agents/tools/calendar_sources.json` · 스캐너: `.agents/tools/scan_sources.py` · 검토 기록: `sources_seen.json`
- **수집 8곳**: ① 하남시 홈페이지 팝업존 ② 하남시 문화행사 안내 ③ 하남시 공지사항 ④ 하남시보건소 공지사항 ⑤ 하남문화재단 공연·전시 일정 ⑥ 하남문화재단 공지사항 ⑦ 하남시 평생학습포털 ⑧ 하남스토리(시 공식 블로그 RSS)
- **자동 수집은 위 지정 8곳뿐이다.** 그 밖의 일정은 사용자가 **수동으로** 링크·포스터를 보내 준다. 사용자가 보낸 링크·목록(복지관, 생활문화센터, 도서관 강좌 목록 등)은 **그때 한 번만 읽어 넣고, 자동 수집 목록에 절대 추가하지 않는다.** 지정 목록은 사용자가 바꾸라고 할 때만 바꾼다. (2026-11-10)
- **수집하지 않는 곳**(사용자가 직접 보내 줌): **모든 하남시립도서관, 하남문화원** — 다른 출처에 나와도 자동으로 넣지 않는다. 기술적으로 못 읽는 곳: 청소년수련관, 가족센터, 역사박물관, 네이버 폼.
- **주기**: 예약 작업 `하남 행사일정 달력 자동 수집 (3일마다)` — **3일에 한 번 오전 9시**(매달 1·4·7…일). 앱이 켜져 있을 때 실행, 꺼져 있었으면 다음 실행 때.
- 예약 작업은 커밋·푸시하지 않는다. 결과는 다음 `/git push` 때 함께 배포된다.

---

## 5. 고정 요소 (매호 그대로 유지)

- 상단 배너 `images/top01.png` (onerror → `top.png`), 오른쪽 아래 작은 호수·발행일 표시
- **지금의 하남 배너** (2026-11-30): 목차(`.toc`) 바로 아래, 섹션 1 앞. 짙은 청록 `#0a4f4a` 상자 한 칸 — 로고 `images/hanamnow.png`(고정 자산) + 제목 '지금의 **하남**' 오른쪽에 민트색 알약 버튼 **'바로가기 (→)'**(글씨와 동그란 화살표가 한 버튼, 화살표가 살짝 움직여 클릭 유도, 마우스를 올리면 흰색으로) / '하남시 실시간 생활상황판 · **이광재 의원실** 운영' / 맨 아래 작은 흐린 글씨(투명도 0.5) '날씨 · 교통 · 의료 · 전기차 충전소 현황 · 교산·감일 분양공고' — 이 중 **'교산·감일 분양공고'만 노란색 `#fcd34d` 굵게** 강조(2026-11-30 사용자 요청). 상자 전체가 https://hanamnow.com/ 링크. 자리를 적게 차지하게(칸 나눈 바로가기 금지), 이모티콘 없이. 블록 안의 `<style>`까지 **통째로** 매호 그대로 둔다:
  ```html
  <!-- [고정] 지금의 하남 배너 (목차 바로 아래, 매호 유지 · 2026-11-30 사용자 요청 · 아래 style 포함 통째로 유지) -->
  <style>
    .hn-box { margin: 0 0 28px; background: #0a4f4a; border-radius: 14px; overflow: hidden; box-shadow: 0 4px 14px rgba(10, 79, 74, 0.22); }
    .hn-head { display: flex; align-items: center; gap: 14px; padding: 15px 18px; text-decoration: none; }
    .hn-head img { width: 52px; height: 52px; border-radius: 12px; flex-shrink: 0; display: block; }
    .hn-text { display: block; flex: 1; min-width: 0; text-align: left; line-height: 1.35; word-break: keep-all; }
    .hn-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 2px; }
    .hn-title { display: block; font-size: 1.45rem; color: #99f6e4; letter-spacing: -0.5px; }
    .hn-title b { color: #ffffff; font-weight: 800; }
    .hn-sub { display: block; font-size: 0.9rem; color: #b9e3dc; margin-top: 2px; }
    .hn-sub b { color: #ffffff; }
    .hn-sub span { white-space: nowrap; }
    .hn-tags { display: block; font-size: 0.74rem; color: rgba(255, 255, 255, 0.5); margin-top: 5px; letter-spacing: -0.1px; }
    .hn-tags .hn-hot { color: #fcd34d; font-weight: 700; }
    .hn-tags span { white-space: nowrap; }
    .hn-go { display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0; padding: 9px 12px 9px 15px; border-radius: 999px; background: #99f6e4; color: #0a4f4a; font-size: 0.88rem; font-weight: 800; letter-spacing: -0.3px; white-space: nowrap; box-shadow: 0 2px 0 rgba(0, 0, 0, 0.18); transition: background 0.15s, transform 0.15s; }
    .hn-go i { display: inline-flex; align-items: center; justify-content: center; width: 20px; height: 20px; border-radius: 50%; background: #0a4f4a; color: #99f6e4; font-style: normal; font-size: 0.8rem; line-height: 1; animation: hn-nudge 1.8s ease-in-out infinite; }
    .hn-head:hover .hn-go { background: #ffffff; transform: translateY(-1px); }
    .hn-head:active .hn-go { transform: translateY(1px); box-shadow: none; }
    @keyframes hn-nudge { 0%, 60%, 100% { transform: translateX(0); } 30% { transform: translateX(3px); } }
    @media (prefers-reduced-motion: reduce) { .hn-go i { animation: none; } }
    @media (max-width: 380px) { .hn-go { padding: 7px 9px 7px 12px; font-size: 0.82rem; } }
  </style>
  <div class="hn-box hanamnow-banner">
    <a class="hn-head" href="https://hanamnow.com/" target="_blank" rel="noopener" title="지금의 하남 — 하남시 실시간 생활상황판 열기">
      <img src="images/hanamnow.png" alt="지금의 하남 로고">
      <span class="hn-text">
        <span class="hn-top"><span class="hn-title">지금의 <b>하남</b></span><span class="hn-go">바로가기 <i>→</i></span></span>
        <span class="hn-sub"><span>하남시 실시간 생활상황판 ·</span> <span><b>이광재 의원실</b> 운영</span></span>
        <span class="hn-tags"><span>날씨 · 교통 · 의료 ·</span> <span>전기차 충전소 현황 ·</span> <span class="hn-hot">교산·감일 분양공고</span></span>
      </span>
    </a>
  </div>
  ```
- 이광재 섹션 타이틀 **스티키 헤더** + 하단 동그란 **맨위로 버튼**(누르면 고정 해제)
- 공약이행·정책반영 도장 CSS·SVG 잉크 필터·도장 스크립트 (두 카드가 없어도 둔다)
- **복지 길잡이 배너** (2026-11-30 사용자 요청): **공공기관 소식지(섹션 4) 바로 위**에 매호 고정. 취지는 '받을 수 있는 정부·지자체 복지를 신청 기한 때문에 놓치지 말라'. 연한 민트 `#f0fdfa` 상자 + 왼쪽 짙은 청록 띠, 제목 '받을 수 있는 복지, **신청 기한**(주황 `#c2410c`) 놓치지 마세요', 설명 '하남시·경기도·정부 혜택을 마감이 가까운 순서로… 로그인 없이 30초', 작은 흐린 글씨 '정부24 공공서비스 정보 기준 · 입력한 내용은 저장하지 않습니다', 청록 알약 버튼 '내 혜택 찾기 (→)'(휴대폰에서는 버튼이 한 줄 전체). 상자 전체가 https://hanamnow.com/bokji 링크. 문구는 사이트에 적힌 사실만 쓴다. 블록 안의 `<style>`까지 **통째로** 유지 (화살표 움직임 `hn-nudge`는 지금의 하남 배너 style에 있으니 두 배너를 함께 둔다):
  ```html
  <!-- [고정] 복지 길잡이 배너 (공공기관 소식지 바로 위, 매호 유지 · 2026-11-30 사용자 요청 · 아래 style 포함 통째로 유지) -->
  <style>
    .bj-box, .bj-box * { box-sizing: border-box; }
    .bj-box { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 18px; margin: 34px 0 24px; padding: 18px 20px; background: #f0fdfa; border: 1px solid #99f6e4; border-left: 5px solid #0a4f4a; border-radius: 14px; text-decoration: none; color: #1f2d2b; transition: box-shadow 0.15s, transform 0.15s; }
    .bj-box:hover { box-shadow: 0 6px 18px rgba(10, 79, 74, 0.14); transform: translateY(-1px); }
    .bj-text { flex: 1 1 260px; min-width: 0; text-align: left; word-break: keep-all; line-height: 1.45; }
    .bj-eyebrow { display: block; font-size: 0.78rem; font-weight: 700; color: #0f766e; letter-spacing: 0.2px; margin-bottom: 3px; }
    .bj-title { display: block; font-size: 1.28rem; font-weight: 800; color: #0a4f4a; letter-spacing: -0.5px; }
    .bj-title em { font-style: normal; color: #c2410c; }
    .bj-sub { display: block; font-size: 0.9rem; color: #3f5753; margin-top: 4px; }
    .bj-sub b { color: #0a4f4a; }
    .bj-note { display: block; font-size: 0.74rem; color: rgba(31, 45, 43, 0.5); margin-top: 6px; }
    .bj-go { display: inline-flex; align-items: center; justify-content: center; gap: 8px; flex-shrink: 0; padding: 11px 14px 11px 18px; border-radius: 999px; background: #0a4f4a; color: #ffffff; font-size: 0.95rem; font-weight: 800; letter-spacing: -0.3px; white-space: nowrap; box-shadow: 0 2px 0 rgba(0, 0, 0, 0.2); transition: background 0.15s; }
    .bj-go i { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 50%; background: #99f6e4; color: #0a4f4a; font-style: normal; font-size: 0.85rem; line-height: 1; animation: hn-nudge 1.8s ease-in-out infinite; }
    .bj-box:hover .bj-go { background: #0f766e; }
    @media (prefers-reduced-motion: reduce) { .bj-go i { animation: none; } }
    @media (max-width: 600px) {
      .bj-box { padding: 15px 16px 14px; gap: 12px; margin-bottom: 4px; }
      .bj-title { font-size: 1.15rem; }
      .bj-go { width: 100%; padding: 12px 14px; }
    }
  </style>
  <a class="bj-box" href="https://hanamnow.com/bokji" target="_blank" rel="noopener" title="복지 길잡이 — 나에게 맞는 복지제도 찾기 (지금의 하남)">
    <span class="bj-text">
      <span class="bj-eyebrow">지금의 하남 · 복지 길잡이</span>
      <span class="bj-title">받을 수 있는 복지, <em>신청 기한</em> 놓치지 마세요</span>
      <span class="bj-sub">하남시·경기도·정부 혜택을 <b>마감이 가까운 순서</b>로 정리해 드립니다. 빈칸만 채우면 <b>로그인 없이 30초</b>.</span>
      <span class="bj-note">정부24 공공서비스 정보 기준 · 입력한 내용은 저장하지 않습니다</span>
    </span>
    <span class="bj-go">내 혜택 찾기 <i>→</i></span>
  </a>
  ```
- **휴대폰 가로폭 넓게 쓰기** (2026-11-30 사용자 요청): CSS `/* ---- 휴대폰 가로폭 넓게 쓰기` 블록(600px 이하) — 바깥 여백 7px, 카드 안 글 옆 여백 14px, 카드 안 흰 요약 상자(`.summary`·`.flex-summary`)를 휴대폰에서만 풀어 글이 화면 폭의 약 88%를 쓴다(375px 화면에서 글이 양쪽 끝에서 21px). PC는 그대로. 매호 유지. (같은 날 2차 요청: '화면에 너무 붙는다'며 바깥·글 옆을 각각 약 0.3mm=2px 더 띄움 — 이 값에서 더 줄이거나 크게 늘리지 않는다.)
- 이미지 클릭 확대 모달, `playNewsletterVideo()` (이광재TV 영상 id에 맞춤)
- 달력 CSS·섹션 마크업·달력 스크립트, `EVENTS-DATA` 표시
- **GoatCounter 방문 통계** `</body>` 바로 앞: `<script data-goatcounter="https://hanamnews.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>` (통계: https://hanamnews.goatcounter.com)
- 글꼴: 본문 Pretendard, 섹션 타이틀 GmarketSansBold, 목차 '우하소' Nanum Pen Script
- 섹션 카드 배경(파스텔): 현장일지 `#f0f7ff`, 언론보도 `#e0f2fe`, 지역뉴스 `#f2fbf5`, 공공기관 `#f8f5ff`, 맘카페 `#fff5f8`

---

## 6. 파일 지도

| 파일 | 역할 |
|---|---|
| `index.html` | 그날 호 (유일한 발행 파일) |
| `events.json` | 달력 데이터 (한 달치 누적) |
| `images/` | 그날 호 이미지 + 고정 자산 3개 |
| `.agents/NEWSLETTER_GUIDE.md` | **이 문서 (작업 기준서)** |
| `.agents/AGENTS.md` | 번호 규칙 원문 (1~9) |
| `.agents/rules/newsletter_design_guide.md` | 디자인 상세 (메타태그·카드 스타일) |
| `.agents/rules/youtube_embedding_rule.md` | 유튜브 쇼츠 처리 |
| `.agents/rules/git_deployment_rule.md` | 배포 규칙 |
| `.agents/tools/build_calendar.py` | 달력 데이터 반영 |
| `.agents/tools/carry_calendar.py` | 새 호 달력 승계 (전날 주소 + newsletter 자동 수집분) |
| `.agents/tools/scan_sources.py`, `calendar_sources.json`, `sources_seen.json` | 자동 수집 |
| `.claude/launch.json` | 미리보기 서버 (`newsletter`, 8765) |
