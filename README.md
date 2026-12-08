# MSDS 이레금속 — GitHub Pages 독립판

이레금속에서 사용하는 화학제품의 물질안전보건자료(MSDS)를 직원들이 휴대폰·태블릿·PC로 바로 볼 수 있는 사이트입니다.
Claude Artifact로 만든 사이트(2026-12-08 기준 버전)를 **Claude 로그인 없이** GitHub Pages에서 돌아가도록 옮겼습니다.

- 서버·데이터베이스·로그인·비밀번호·API 키가 **필요 없는** 정적 웹사이트입니다.
- HTML/CSS/JavaScript만 사용하며, 빌드 과정이 없습니다. 파일을 올리면 그대로 동작합니다.

---

## 1. 폴더 구조

```
iremetal-msds/
├─ index.html              ← 화면(프로그램). HTML·CSS·JavaScript가 한 파일에 들어 있음
├─ qr.html                 ← QR코드 만들기·PNG 다운로드·인쇄 (관리자용)
├─ data/
│  ├─ msds-data.js         ← ★ 업무 데이터(제품 MSDS 13종 + 교육자료 3건). MSDS 추가·교체는 이 파일만 수정
│  └─ site-config.js       ← QR에 넣을 공식 사이트 주소 설정
├─ pdf/                    ← 원본 MSDS·교육자료 PDF (27개)
├─ pages/                  ← PDF를 쪽별로 바꾼 이미지 (화면 뷰어가 사용, 쪽당 p01.jpg …)
├─ vendor/
│  ├─ qrcode-generator.js  ← QR 생성 라이브러리 (MIT, v2.0.4, 인터넷 없이 동작)
│  └─ LICENSE-qrcode-generator.txt
├─ tools/
│  ├─ check-data.js        ← 자료 점검 (npm run check)
│  └─ backup.js            ← 자료 백업 (npm run backup)
├─ docs/
│  └─ 기능비교_및_검증결과.md
├─ .github/workflows/check-data.yml  ← GitHub에 올릴 때마다 자료 점검 자동 실행
├─ package.json            ← 실행·점검·백업 명령 모음 (설치할 라이브러리 없음)
├─ .env.example            ← 환경변수 예시 (이 프로젝트는 필요 없음)
├─ .gitignore              ← 백업·비밀파일이 GitHub에 올라가지 않게 막음
└─ .nojekyll               ← GitHub Pages가 파일을 그대로 내보내도록 하는 빈 파일
```

**프로그램과 자료가 분리되어 있습니다.**
- 화면 디자인·기능을 고칠 때 → `index.html`, `qr.html`
- MSDS를 추가·교체할 때 → `data/msds-data.js` + `pdf/`, `pages/` 폴더
- 그래서 프로그램을 고쳐도 자료는 지워지지 않고, 자료를 고쳐도 프로그램은 그대로입니다.

---

## 2. GitHub Pages에 올리기 (처음 한 번)

> 파일이 430개가 넘고 전체 약 120MB라서, GitHub 웹 화면의 "파일 끌어다 놓기"(한 번에 100개 제한)보다
> **GitHub Desktop** 프로그램이나 **VS Code의 Git 기능**으로 올리는 것을 권장합니다.

1. GitHub 계정으로 로그인 → 오른쪽 위 **+ → New repository**
   - Repository name: `iremetal-msds` (권장. **이 이름이 주소에 들어가므로 나중에 바꾸지 마세요**)
   - **Public** 선택 (무료 계정의 GitHub Pages는 공개 저장소에서 사용 — 아래 6장 참고)
   - README 추가 등은 체크하지 않고 **Create repository**
2. 이 ZIP을 푼 `iremetal-msds` 폴더를 저장소에 올립니다.
   - **GitHub Desktop**: File → Add local repository → 폴더 선택 → "create a repository" → Publish repository
   - **VS Code**: 폴더 열기 → 왼쪽 "소스 제어" → Initialize Repository → 모두 커밋 → Publish Branch
   - **명령어(git)**:
     ```bash
     cd iremetal-msds
     git init
     git add .
     git commit -m "MSDS 이레금속 첫 등록"
     git branch -M main
     git remote add origin https://github.com/<계정이름>/iremetal-msds.git
     git push -u origin main
     ```
3. 저장소 화면 → **Settings → Pages**
   - Source: **Deploy from a branch**
   - Branch: **main**, 폴더: **/ (root)** → **Save**
4. 1~2분 뒤 같은 화면 위쪽에 주소가 나옵니다.
   예) `https://<계정이름>.github.io/iremetal-msds/`
5. **`data/site-config.js`의 `siteUrl`에 이 주소를 적고** 다시 올립니다. (QR 주소 고정용, 끝은 `/`)
   ```js
   siteUrl: "https://<계정이름>.github.io/iremetal-msds/",
   ```

---

## 3. QR코드

### 주소 규칙 (항목별 고유 ID)
| 용도 | 주소 |
|---|---|
| 전체 목록 | `https://<계정>.github.io/iremetal-msds/` |
| 제품 카드로 이동 | `…/iremetal-msds/#water` |
| 원본 MSDS 바로 열기 | `…/iremetal-msds/#view-water` |
| 이전 판 열기 | `…/iremetal-msds/#view-welding-rod-nc--old0` |
| 교육자료 | `…/#view-edu-ko`, `…/#view-edu-zh`, `…/#view-easy-ko` |

현재 제품 ID (Claude 버전과 동일):
`welding-rod-nc`, `bentonite`, `sodium-silicate-tp`, `meg`, `alumina-lining`, `ap-900`, `most-cut-sg802g`,
`ferrosilicon`, `slax`, `exomer-304`, `hydraulic-aw`, `kixx-rd-hd68`, `water`

### 만들기·인쇄
1. 배포된 사이트 맨 아래 **"QR코드 만들기·인쇄 (관리자용)"** 클릭 (또는 `…/iremetal-msds/qr.html`)
2. 위쪽 "QR 기준 주소"가 GitHub Pages 주소인지 확인 (초록색 안내)
3. 필요한 QR만 체크 → **선택한 QR 인쇄** (A4 한 장에 9개, 약 4.2cm 크기)
   또는 각 QR의 **PNG 받기**(제품명·주소가 적힌 이미지) / **이 QR만 인쇄**
4. "QR을 찍으면"에서 `제품 카드로 이동`(#water) 또는 `원본 MSDS 바로 열기`(#view-water) 선택

### 기존 QR을 계속 쓰려면
- **저장소 이름(주소)과 제품 ID를 바꾸지 않으면**, MSDS를 최신본으로 교체해도 인쇄한 QR은 그대로 씁니다.
  (QR에는 `#water` 같은 ID만 들어 있고, 어떤 PDF를 보여줄지는 `msds-data.js`가 정합니다.)
- 최신본으로 바꿀 때 **새 id를 만들지 말고 기존 항목의 `file`·`pages`만 바꾸세요.** (4장 참고)
- 주소를 절대 바꾸지 않으려면, 나중에 회사 도메인(예: `msds.iremetal.co.kr`)을 연결하는 방법도 있습니다
  (Settings → Pages → Custom domain). 이 경우 QR은 회사 도메인으로 다시 만들어야 합니다.

> ⚠ **이미 인쇄한 Claude 주소 QR**(`https://claude.ai/artifact/AfMptttvHdoT8wy8yoVvVb`)은
> GitHub 사이트로 **자동 연결되지 않습니다.** 그 QR을 찍으면 계속 Claude에 있는 예전 사이트가 열립니다.
> GitHub 주소로 QR을 새로 인쇄해 교체하세요.

---

## 4. MSDS 추가·교체 방법 (VS Code)

### 준비 (처음 한 번)
- [VS Code](https://code.visualstudio.com/) 설치 → `iremetal-msds` 폴더 열기
- 확장 "Live Server" 설치(권장) → `index.html` 우클릭 → **Open with Live Server** 로 미리보기
- `npm run check`, `npm run backup`을 쓰려면 [Node.js LTS](https://nodejs.org/) 설치
  (설치하지 않아도 사이트는 동작합니다. 점검·백업 명령만 못 씁니다.)

### 쪽 이미지 만들기
사이트는 PDF를 쪽별 이미지로 보여줍니다(휴대폰에서 PDF 뷰어 없이 보이도록).
새 PDF가 `pdf/slax_2027-01-10.pdf`라면 `pages/slax_2027-01-10/p01.jpg, p02.jpg …`를 만들어야 합니다.

- 방법 A (무료 프로그램): PDF를 이미지로 내보내는 프로그램(예: 알PDF·PDF-XChange·Adobe Acrobat의 "이미지로 내보내기")으로
  **JPG, 가로 약 1,000~1,600픽셀**로 저장 → 파일 이름을 `p01.jpg`, `p02.jpg` … 로 바꿔 폴더에 넣기
- 방법 B (명령어, poppler 설치 시):
  ```bash
  pdftoppm -r 130 -jpeg -jpegopt quality=80 pdf/slax_2027-01-10.pdf pages/slax_2027-01-10/p
  ```
  생성된 `p-01.jpg` → `p01.jpg` 처럼 하이픈을 빼서 이름을 맞춥니다. (쪽수가 9쪽 이하면 `p-1.jpg` → `p01.jpg`)

### 최신본으로 교체 (예: 스락스)
`data/msds-data.js`에서 `id: "slax"` 항목을 찾아:
```js
{ id: "slax", dept: "주물부", file: "pdf/slax_2027-01-10.pdf", pages: 7,     // ← 새 PDF로
  msdsNo: "AA09093-0000000001", updatedOn: "2027-01-12",                     // ← 교체한 날
  history: [
    { label: "개정횟수 4회", date: "2026-01-08", file: "pdf/slax_2026-01-08.pdf", pages: 7 },  // ← 방금까지 최신본이던 판
    { label: "개정횟수 3회", date: "2023-09-01", file: "pdf/slax.pdf", pages: 5 }
  ],
  ...
  hazards: [["H335","호흡기계 자극을 일으킬 수 있음"]],   // ← 원본 2항 그대로
  revised: "2027-01-10", revisedText: "2027-01-10 (개정횟수 5회)" },
```
- `history`의 순서가 바뀌면 `#view-slax--old0` 같은 이전 판 링크 번호도 바뀝니다(이전 판 QR은 보통 만들지 않으므로 문제 없음).
- **예전 PDF·이미지는 지우지 말고 그대로 두세요.** (이전 자료로 계속 열람)

### 새 제품 추가
`items: [ ... ]` 안에 항목을 하나 더 넣습니다. `id`는 **영문 소문자·숫자·하이픈**으로, 한 번 정하면 바꾸지 않습니다.
```js
{ id: "new-product", dept: "가공부", file: "pdf/new-product_2027-01-10.pdf", pages: 8,
  msdsNo: "AA00000-0000000000",
  name: "새 제품명", use: "용도(원본 1항)",
  company: "공급사", phone: "긴급전화",
  signal: "경고",                       // "위험" / "경고" / "자료없음" / "해당없음"
  hazards: [["H315","피부에 자극을 일으킴"]],
  revised: "2027-01-10", revisedText: "2027-01-10 (개정횟수 1회)" },
```
- `dept`는 `"주물부"` 또는 `"가공부"`. 부서를 새로 만들려면 `index.html`의 `DEPTS`와 부서 버튼도 함께 수정해야 합니다.
- `revised`(YYYY-MM-DD)로 "3년 경과/최신본 확인 필요"가 자동 계산됩니다. 개정일을 모르면 `revised: ""`.

### 저장 전 점검 → 올리기
```bash
npm run check      # 오류 0건인지 확인 (PDF·쪽 이미지 누락, id 중복 등)
```
그다음 GitHub Desktop/VS Code에서 **커밋 → Push**. 1~2분 뒤 사이트에 반영됩니다.
GitHub에도 같은 점검이 자동으로 돌아가며(Actions 탭), 문제가 있으면 빨간 ✗로 표시됩니다.

---

## 5. 백업과 복원

| 방법 | 내용 |
|---|---|
| **GitHub 자체(기본)** | 커밋할 때마다 모든 파일의 이전 상태가 저장됩니다. 실수로 지워도 History에서 되돌릴 수 있습니다. |
| **ZIP 내려받기** | 저장소 화면 → Code → **Download ZIP** = 그 시점 전체 백업 |
| **npm run backup** | `backups/msds-backup-날짜-시간.tar.gz` 생성 (data·pdf·pages·화면 파일). `backups/`는 GitHub에 안 올라감 |
| **수동 백업** | `data/`, `pdf/`, `pages/` 세 폴더를 회사 공유폴더·USB에 복사 |

권장: MSDS를 교체할 때마다 한 번, 그리고 분기마다 한 번 **GitHub 밖**(회사 PC·공유폴더)에도 백업을 두세요.

**복원**
- 특정 파일만: GitHub 저장소 → 파일 → History → 원하는 시점 → 내용 복사 또는 GitHub Desktop의 "Revert"
- 전체: 백업 ZIP/tar.gz를 풀어 `data/`, `pdf/`, `pages/`를 프로젝트 폴더에 덮어쓰기 → `npm run check` → 커밋·Push
  (tar.gz 풀기: `tar -xzf msds-backup-....tar.gz`)

---

## 6. 공개 범위·보안 (중요)

- **무료 계정의 GitHub Pages 사이트는 인터넷에 공개됩니다.** 주소를 아는 누구나 볼 수 있고, 저장소(Public)의 파일도 누구나 내려받을 수 있습니다.
  - 지금 Claude 사이트도 "링크가 있으면 누구나 볼 수 있는" 공개 상태였으므로 공개 범위는 같습니다.
  - Pages를 **회사 내부 사람만** 보게 하려면 조직(Organization) 계정 + **GitHub Enterprise Cloud**(유료)가 필요합니다.
- 이 사이트에 들어 있는 정보: 공급사가 배포한 MSDS 원본, 공급사 긴급전화번호, 산업안전보건공단·연구원 공개 교육자료.
  **비밀번호·API 키·직원 개인정보는 들어 있지 않습니다.**
- 앞으로 올리면 안 되는 것: 직원 명단·연락처, 건강검진 결과, 거래 단가, 내부 비밀번호.
  그런 자료가 필요하면 `private/` 폴더에 두세요(`.gitignore`로 GitHub에 안 올라감). 단, 그 폴더의 자료는 사이트에서도 보이지 않습니다.
- `<meta name="robots" content="noindex">`로 검색엔진 노출을 줄였지만, 완전한 차단은 아닙니다.

---

## 7. 여러 직원이 함께 쓸 때

- **직원(열람자)**: 휴대폰으로 QR을 찍거나 주소를 열어 **보기만** 합니다. 몇 명이 동시에 봐도 문제없습니다.
  로그인·설치가 필요 없습니다. (GitHub 계정도 필요 없음)
- **관리자(수정자)**: 자료 수정은 GitHub 저장소에서만 합니다. 여러 명이 고칠 때는
  - 저장소 Settings → Collaborators에 관리자 계정 추가
  - 고치기 전에 항상 **Pull(최신 내용 받기)** → 수정 → 커밋 → **Push**
  - 같은 파일을 동시에 고치면 GitHub가 "충돌"을 알려주고 덮어쓰지 않습니다. 이때 두 사람의 수정을 합쳐서 다시 올립니다.
- 사이트 자체에는 **저장 기능이 없습니다.** (Claude 버전에도 없었습니다.)
  QR 페이지의 "기준 주소"만 그 브라우저에 저장(localStorage)되며, 업무 자료와는 관계없습니다.
- 나중에 "직원이 사이트에서 직접 확인 서명·교육 이수 체크" 같은 **입력·저장 기능**이 필요해지면
  GitHub Pages만으로는 안 되고 저장소가 따로 필요합니다(예: Google 스프레드시트 + Apps Script, Firebase, Supabase).
  그때는 키·비밀번호를 `.env`에만 두고 공개 저장소에 올리지 않아야 합니다.

---

## 8. 내 PC에서 시험하기

- 가장 쉬움: `index.html`을 더블클릭 → 브라우저에서 열림 (목록·검색·원본 보기 모두 동작)
- GitHub Pages와 같은 방식으로 보기: VS Code Live Server, 또는
  ```bash
  npm start          # http://localhost:8080 에서 열림 (http-server 자동 실행)
  ```
- PC에서 연 `qr.html`은 주소가 `file://`이나 `localhost`라서 **인쇄용 QR을 만들면 안 됩니다.** (화면에 경고가 나옵니다.)
  `site-config.js`에 GitHub 주소를 적어 두면 어디서 열어도 GitHub 주소로 QR이 만들어집니다.

---

## 9. 외부 연결

| 항목 | 설명 | 인터넷이 안 될 때 |
|---|---|---|
| Google Fonts (IBM Plex Sans KR) | 글꼴 | 맑은 고딕·Apple SD 고딕 등 기기 기본 글꼴로 표시 (기능 영향 없음) |
| 그 외 | 없음 | QR 라이브러리·자료는 모두 저장소 안에 포함 |

---

## 10. 출처·라이선스

- MSDS 원본: 각 공급사(조선선재, 한국엘코, 티피, 한화토탈에너지스, 신아케미칼, 해원에프엠, 동일캠, GS칼텍스, 파텍) 배포 자료
- 「MSDS의 경고표지를 이해하고 산업재해를 예방해요!」 한국어·중국어: 고용노동부·한국산업안전보건공단 — 원본의 오타(H315·H411 문구, P261, P501 등)를 이레금속에서 바로잡은 수정본(`*_fix1.pdf`). 수정 전 원본도 `pdf/edu-ghs-label_ko.pdf`, `pdf/edu-ghs-label_zh.pdf`에 보관
- 「알기쉬운 MSDS」(2023.11): 산업안전보건연구원
- QR 생성: qrcode-generator (Kazuhiko Arase, MIT) — `vendor/LICENSE-qrcode-generator.txt`
- "QR Code"는 DENSO WAVE INCORPORATED의 등록상표입니다.
