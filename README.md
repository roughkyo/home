<div align="center">

<a href="https://roughkyo.github.io/home/">
  <img src="assets/hero-banner.svg" alt="roughkyo (YangPhago) GitHub Home Bento Banner" width="100%" />
</a>

<br />
<br />

<a href="https://roughkyo.github.io/home/"><img src="https://img.shields.io/badge/Live_Bento_Portal-roughkyo.github.io%2Fhome-22c55e?style=for-the-badge&logo=githubpages&logoColor=white" alt="GitHub Pages Live Portal" /></a>
<a href="https://github.com/roughkyo"><img src="https://img.shields.io/badge/Profile-@roughkyo-18181b?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Profile" /></a>
<img src="https://img.shields.io/badge/Weekend_Auto_Sync-Sat%20%C2%B7%20Sun%2022%3A00%20KST-0ea5e9?style=for-the-badge" alt="Weekend Auto Sync" />

</div>

<br />

# roughkyo (YangPhago) GitHub Home

> **roughkyo의 Public 저장소 허브** — 교육 현장 자동화, AI 에이전트 스킬, 웹/앱 프로젝트, 수업 실습 도구, 시뮬레이션을 분야별로 정리한 인덱스 저장소입니다.  
> *A curated hub of public repositories by **roughkyo (YangPhago)** — organized across AI Agent Skills, Projects, Education, Simulation, Research, and Practice.*

<div align="center">
  <img src="assets/category-overview.svg" alt="분야별 저장소 분포 (Category Distribution)" width="100%" />
</div>

<details>
<summary>허브 구조 및 자동 동기화 흐름 보기 (Hub Architecture & Auto-Sync Flow)</summary>

```mermaid
flowchart LR
    P["github.com/roughkyo<br/>(Profile README)"] --> H["roughkyo/home<br/>(Index Hub & README)"]
    H --> G["roughkyo.github.io/home/<br/>(Interactive Bento Web Portal)"]
    H --> C1["Skill & MCP & Agent"]
    H --> C2["Project"]
    H --> C3["Education"]
    H --> C4["Simulation"]
    H --> C5["Research"]
    H --> C6["Practice & Etc"]
    W["Weekend Cron Sync<br/>(Sat · Sun 22:00 KST)"] -->|Auto Classify & Push| H
    H -->|GitHub Actions Deploy| G
```

</details>

---

## 분야별 바로가기 (Categories)

| 분야 (Category) | 설명 (Description) | 저장소 수 (Repos) |
|---|---|---:|
| [Skill & MCP & Agent](#cat-skill-mcp-agent) | AI 코딩 에이전트 스킬, 플러그인, 문서/영상 자동화 에이전트 패키지 | 10 |
| [Project](#cat-project) | 학교·교육 현장 및 실생활용 웹앱, 데스크톱/안드로이드 앱, 자동화 서비스 | 24 |
| [Education](#cat-education) | 수업 실습용 인터랙티브 웹 Lab, AI 개념 설명기(Explainer), 실습 데이터셋 | 13 |
| [Simulation](#cat-simulation) | 에이전트 기반 모델(ABM) 및 현상 시뮬레이션 | 1 |
| [Research](#cat-research) | 연구·학술 실험 저장소 *(현재 공개 저장소 준비 중)* | 0 |
| [Practice & Etc](#cat-practice-etc) | 기초 연습, 토이 테스트, Fork 아카이브 저장소 | 8 |

> **기준일 / Updated:** 2026-12-24 · 공개(`Public`) 저장소 기준 총 **56개** 분류 (`home`, 프로필 설정 저장소 제외)

---

<a id="cat-skill-mcp-agent"></a>

## Skill & MCP & Agent

Claude Code, Codex, Antigravity 등 AI 에이전트 환경에서 문서·슬라이드·모션그래픽 등을 제작하는 스킬 및 플러그인 패키지입니다.  
*Reusable AI agent skills, plugins, and automation toolkits for document authoring, presentations, and motion graphics.*

| 저장소 (Repository) | 주요 기술 (Stack) | 설명 (Description) |
|---|---|---|
| [humanizer](https://github.com/roughkyo/humanizer) | Python · Skill | 한국어 글에서 AI가 쓴 티를 지우는 다중 모드(일반/techdoc/공문) 윤문 AI 에이전트 스킬 패키지 (Claude Code·Codex·Antigravity 지원)<br><sub>*Multi-mode Korean AI text humanizer and proofreading skill package supporting Claude Code, Codex, and Antigravity.*</sub> |
| [math_exam_hwpx](https://github.com/roughkyo/math_exam_hwpx) | Python · HWPX | 수능형 수학 문항을 일반 텍스트와 한글 네이티브 수식 개체로 분리해 변환·교정·변형 출제하는 AI 에이전트 스킬 패키지<br><sub>*AI agent skill package for authoring and converting Korean math exam items into native HWPX equations.*</sub> |
| [pptx_Agent](https://github.com/roughkyo/pptx_Agent) | Python · Gemini | 원고(PDF/DOCX/MD/주제)를 기반으로 도형·텍스트 편집이 가능한 네이티브 PowerPoint(`.pptx`)를 제작하는 AI 에이전트 스킬 (`ppt-master` 학교 업무 커스터마이즈)<br><sub>*Agent skill for generating editable native PowerPoint decks from source documents.*</sub> |
| [text-motion](https://github.com/roughkyo/text-motion) | Python · FFmpeg | 원본 샘플 영상·문서 소스를 바탕으로 스토리보드와 배경 음악을 구성해 텍스트 모션그래픽 MP4를 제작하는 스킬<br><sub>*Skill for producing sample-based text motion-graphic MP4 videos with storyboards and music.*</sub> |
| [Motion_Agent_all](https://github.com/roughkyo/Motion_Agent_all) | HTML · Python · Playwright | 수업 자료(PDF/PPTX/DOCX)에서 핵심 문구를 추출해 음악 비트에 맞춘 30초 키네틱 타이포그래피 영상(MP4)을 생성하는 Claude Code 플러그인<br><sub>*Claude Code plugin turning lesson materials into 30s kinetic typography videos.*</sub> |
| [hwpx26up](https://github.com/roughkyo/hwpx26up) | Python · HWPX | 한글(`.hwpx`) 공문·보고서·계획서·학생 활동지를 원본 표·테두리 서식을 유지한 채 내용만 채워 생성하는 Claude 스킬<br><sub>*Claude skill that fills official HWPX document and worksheet templates while preserving formatting.*</sub> |
| [form_dashboardauto_skill](https://github.com/roughkyo/form_dashboardauto_skill) | HTML · Apps Script · Skill | 구글 설문지 생성부터 Google Sheets 학년/반 탭 분리 및 Apps Script 실시간 분석 대시보드 배포까지 원스톱으로 구축하는 전역 AI 에이전트 스킬 (Antigravity·Claude Code·Codex 지원)<br><sub>*Cross-agent global skill automating Google Forms creation, grade/class Sheet tab separation, and Apps Script live analytics dashboards.*</sub> |
| [subject_dashboardauto_skill](https://github.com/roughkyo/subject_dashboardauto_skill) | HTML · Apps Script · Skill | 교과서 PDF 선행 분석을 바탕으로 핵심 개념 문항·이해 수준별 분기형 꼬리물기 질문·토의 문제 구글 폼과 실시간 분석 대시보드를 자동 구축하는 전역 AI 에이전트 스킬<br><sub>*Cross-agent global skill that analyzes textbook PDFs to build branching follow-up Google Forms, discussion prompts, and live analytics dashboards.*</sub> |
| [html_ppt_skill](https://github.com/roughkyo/html_ppt_skill) | HTML · JS · Skill | 발표·수업 화면을 PPT 대신 카운트업·도표·선 그리기·시뮬레이터 연출이 담긴 오프라인 단일 HTML 파일로 제작하는 AI 에이전트 스킬 (`motion-html-pptx`, Claude Code·Codex·Antigravity 지원)<br><sub>*Cross-agent skill that builds offline single-file motion HTML presentations as a replacement for PPT slides.*</sub> |
| [kortigravity](https://github.com/roughkyo/kortigravity) | JavaScript · Batch | 백그라운드 상주 없이 원샷으로 실행되는 Google Antigravity 데스크톱 앱 동적 한글 패치(한영 병기·순수 한글·영문 3모드) 및 `yangphago` 테마 (MIT, 오픈소스 한글 패치 파생)<br><sub>*One-shot dynamic Korean localization patch and custom theme for the Google Antigravity desktop app, derived from open-source Korean patches.*</sub> |

---

<a id="cat-project"></a>

## Project

학교 행정·수업 지원, 업무 포털, AI 자동화 도구, 데스크톱/모바일 앱 등 실제 활용을 목표로 개발한 프로젝트 모음입니다.  
*Production-oriented applications, school workflow portals, desktop/mobile apps, and AI-powered utilities.*

| 저장소 (Repository) | 주요 기술 (Stack) | 설명 (Description) | 링크 (Links) |
|---|---|---|---|
| [koreacut](https://github.com/roughkyo/koreacut) | Electron · TypeScript · FFmpeg | Electron ASAR 정적 분석을 바탕으로 ReaCut을 한국어로 재구현한 Windows용 오프라인 멀티트랙 영상 편집기<br><sub>*Offline Korean video editor for Windows built with Electron and FFmpeg.*</sub> | — |
| [minwonshield_Android](https://github.com/roughkyo/minwonshield_Android) | Kotlin · Android · Apps Script | 통화 녹음을 Gemini로 전사·분석해 Google Sheets 상담 이력을 기록하고 Google 주소록과 연동하는 민원 상담 기록 자동화 프로젝트<br><sub>*Android & Apps Script pipeline analyzing call recordings with Gemini into Google Sheets.*</sub> | [시리즈1](https://yangphago.oopy.io/3e862b09-b72b-802b-8f94-c441d177a333) · [시리즈2](https://yangphago.oopy.io/3e962b09-b72b-8009-92e4-dcafe57c6d11) |
| [AutoCalender](https://github.com/roughkyo/AutoCalender) | TypeScript · React · Gemini | 학사력 PDF 파일에서 일정을 자동 추출하여 Google Calendar에 동기화하는 웹 서비스<br><sub>*Extracts academic calendar schedules from PDFs via Gemini AI and syncs to Google Calendar.*</sub> | — |
| [AI_Assessment_Assistant](https://github.com/roughkyo/AI_Assessment_Assistant) | TypeScript · React · SQLite | Gemini API 기반 AI 서술형 평가 보조 및 채점 도우미 웹앱 (v1.1)<br><sub>*Gemini-powered descriptive assessment and grading assistant web app.*</sub> | — |
| [aifeedback](https://github.com/roughkyo/aifeedback) | TypeScript · React · Gemini | 맞춤형 루브릭 생성과 다중 파일 일괄 채점·피드백을 지원하는 웹 애플리케이션 (AI-Feedbacker v2.0)<br><sub>*Bulk assignment evaluation and custom rubric feedback app using Gemini API.*</sub> | [Live Demo](https://aifeedback-eta.vercel.app) |
| [open_workcare](https://github.com/roughkyo/open_workcare) | TypeScript · Next.js 15 | 다른 학교에서도 Fork하여 Google Sheets DB와 연동해 쓸 수 있는 부서별 업무 링크 허브 오픈소스 CMS 템플릿<br><sub>*Open-source customizable school workflow link hub template backed by Google Sheets.*</sub> | — |
| [aitrack](https://github.com/roughkyo/aitrack) | JavaScript · React · Firebase | 2022 개정 교육과정 편제표와 Google Sheets 데이터를 연동해 학생 맞춤형 3개년 진로·이수 트랙을 추천하는 AI 로드맵 시스템<br><sub>*AI-powered personalized high-school course track recommender using Gemini and Firestore.*</sub> | — |
| [Winter_School26](https://github.com/roughkyo/Winter_School26) | TypeScript · Next.js 16 | 2026학년도 광양고 윈터스쿨 교과·비교과 프로그램 운영 및 신청 안내 웹 사이트<br><sub>*Information and guide portal for the 2026 Winter School program.*</sub> | [Live Demo](https://winter-school26.vercel.app) |
| [Disease-Dashboard](https://github.com/roughkyo/Disease-Dashboard) | HTML · Vanilla JS | 교내 감염병 발생 현황 입력, 법정 격리기간 자동 안내, 학급별 시각화 및 CSV 내보내기를 지원하는 단일 파일 웹 대시보드<br><sub>*Single-file school infectious disease tracking dashboard with quarantine guidance.*</sub> | — |
| [magicarrayseat](https://github.com/roughkyo/magicarrayseat) | PowerShell · Excel · HTML | 인터넷·구글 계정·설치 없이 엑셀(`학생명렬.xlsx`)과 실행 파일 더블클릭만으로 Windows에서 사용하는 오프라인 교실 자리 배치 프로그램 (ClassSeat 로컬판)<br><sub>*Offline Windows classroom seating app powered by local Excel spreadsheets and one-click batch launch without internet or login.*</sub> | — |
| [youtubedown](https://github.com/roughkyo/youtubedown) | Python · yt-dlp · FFmpeg | 수업 자료 준비를 위해 로컬 PC에서만 실행하는 교육용 유튜브 다운로더 웹앱 및 Windows EXE 패키지<br><sub>*Local-only educational YouTube downloader web app and Windows executable.*</sub> | [설치 안내](https://roughkyo.github.io/youtubedown/) |
| [snaptostory](https://github.com/roughkyo/snaptostory) | TypeScript · Next.js 16 | 10장의 사진 중 최고의 순간을 선별해 이야기를 생성하는 AI 기반 스토리 제작 서비스<br><sub>*AI storytelling service that curates highlights from 10 photos into a narrative.*</sub> | — |
| [kor_uni_ranking](https://github.com/roughkyo/kor_uni_ranking) | TypeScript · React · Python | 대학알리미·OpenAlex 데이터를 기반으로 국내 대학의 연구활동과 학생지원 여건을 공시연도별로 비교하는 웹사이트 (대학 공시 레이스)<br><sub>*Web service comparing Korean universities' research and student support metrics across disclosure years.*</sub> | [Live Demo](https://kor-uni-ranking.vercel.app) |
| [design_reference](https://github.com/roughkyo/design_reference) | HTML · CSS | 바이브코딩 및 UI 제작 시 참고할 디자인 레퍼런스 사이트 11곳을 한 화면에 정리한 벤토그리드 허브 페이지<br><sub>*Bento-grid web hub curating 11 design reference sites for UI and vibe coding.*</sub> | [Live Demo](https://designreference-git-main-yangphago.vercel.app) |
| [digital_drawing](https://github.com/roughkyo/digital_drawing) | Python · HTML · JS | 참고 이미지를 구조 텐서 방향으로 계획한 붓 터치만으로 캔버스에 단계별 재현하는 브라우저 드로잉 웹앱<br><sub>*Browser painting app recreating a portrait solely with staged, structure-aligned brush strokes.*</sub> | [Live Demo](https://digital-drawing.vercel.app) |
| [digital_drawing-neon-](https://github.com/roughkyo/digital_drawing-neon-) | Python · HTML · JS | 참고 이미지를 개별 붓 터치로 단계별 그려내는 브라우저 페인팅 웹앱 (네온 에디션)<br><sub>*Neon-styled browser painting app rendering a portrait through staged individual brush strokes.*</sub> | [Live Demo](https://digital-drawing-neon.vercel.app) |
| [Bidenvsblowing](https://github.com/roughkyo/Bidenvsblowing) | Jupyter Notebook · TensorFlow | CNN 음향 분류 모델을 활용해 음성 클립을 이진/다항 분류("바이든 vs 날리면")해 보는 딥러닝 실험 프로젝트<br><sub>*Audio classification CNN experiment project using TensorFlow in Google Colab.*</sub> | — |
| [health-auto](https://github.com/roughkyo/health-auto) | Python · Chromium | 학교 보건물품 구입 계획을 세우고 장바구니 금액을 대조해 품의 엑셀과 한글 기안문을 자동 생성하는 Windows 데스크톱 앱<br><sub>*Windows desktop app automating school health supply purchase planning, cart verification, and Excel/HWP procurement document generation.*</sub> | — |
| [AImeetingnote](https://github.com/roughkyo/AImeetingnote) | Kotlin · Python · Gemini | 갤럭시 음성 녹음 종료를 감지해 Gemini API로 한국어 전체 전사와 3종 회의록(상세/기본/약식)을 생성하고 Slack 채널에 자동 게시하는 안드로이드·백엔드 자동화 시스템<br><sub>*Android and FastAPI automation pipeline that detects completed Galaxy voice recordings, transcribes and summarizes them in three modes via Gemini API, and posts to Slack.*</sub> | — |
| [form_dashboardauto](https://github.com/roughkyo/form_dashboardauto) | HTML · Apps Script · Google Forms | 구글 설문지 생성, Google Sheets 학년/반별 시트 탭 자동 분리, 리퀴드 글래스 디자인의 Apps Script 실시간 설문 분석 대시보드 배포를 자동화하는 Zero-Server 템플릿<br><sub>*Zero-server automation template for Google Forms creation, grade/class Sheet tab separation, and Liquid Glass Apps Script analytics dashboards.*</sub> | — |
| [subject_dashboardauto](https://github.com/roughkyo/subject_dashboardauto) | HTML · Apps Script · Google Forms | 교과서 PDF·수업자료를 분석해 1차 핵심 개념 문항, 이해 수준별 분기형 꼬리물기 질문, 교과서 연계 토의 문제 구글 폼과 실시간 분석 대시보드를 자동 구축하는 교과 전용 시스템<br><sub>*Curriculum-focused automation system analyzing textbook PDFs to generate branching follow-up Google Forms, discussion items, and live dashboards.*</sub> | — |
| [OnlinescholDashboard-share](https://github.com/roughkyo/OnlinescholDashboard-share) | TypeScript · Vite · Supabase | 부서별 행사·장소 신청을 한 화면에 모으고 같은 장소·시간 중복을 자동으로 막아 주는 온라인 교무실 종합 대시보드 공개 공유 템플릿 (Vercel·Supabase 무료 운영)<br><sub>*Open shareable template of an online staff-room dashboard that collects department event and venue requests and prevents booking conflicts.*</sub> | — |
| [Teslarider-game](https://github.com/roughkyo/Teslarider-game) | Next.js · TypeScript · Three.js | 수업 발표 순서나 당첨 모둠을 정하는 카트라이더 감성의 1~32인용 3D 자동 레이스 추첨 웹앱 (8종 테마 맵·4모드 시점 전환·슬로모션 중계 지원)<br><sub>*3D kart racing lottery web app for 1-32 participants built with Next.js, TypeScript, and Three.js.*</sub> | [Live Demo](https://teslarider-game.vercel.app) |
| [auto-classseat-open](https://github.com/roughkyo/auto-classseat-open) | JavaScript · React · Apps Script | 로그인과 제작자 서버 없이 교사 본인의 구글 시트·Apps Script(API 토큰 인증)와 연동해 고정석·단짝·앙숙 규칙 기반 자리 배치를 수행하는 공개 웹 도구 (ClassSeat Manager v3.1)<br><sub>*Serverless open-source classroom seating web app synced directly with the teacher's own Google Sheets and token-protected Apps Script.*</sub> | — |

---

<a id="cat-education"></a>

## Education

수업 및 학생 자습에 활용하기 위해 만든 인터랙티브 AI 개념 학습 시뮬레이터, 웹 실습 Lab, 그리고 머신러닝 실습용 데이터셋 저장소입니다.  
*Interactive AI/ML learning labs, conceptual explainers for students, and datasets for classroom practice.*

| 저장소 (Repository) | 주요 기술 (Stack) | 설명 (Description) | 링크 (Links) |
|---|---|---|---|
| [AI_edu_dataset](https://github.com/roughkyo/AI_edu_dataset) | Python · Dataset | 한국교육학술정보원(KERIS 2021) AI 교육용 데이터셋 30종의 전수 검증 링크, 전처리 파이프라인, 예시 코드 및 탐색적 분석 자료집<br><sub>*Curated archive of 30 KERIS AI educational datasets with validated links, preprocessing pipelines, and exploratory analysis.*</sub> | — |
| [arduino_circuit_simul](https://github.com/roughkyo/arduino_circuit_simul) | HTML · Three.js · JS | 아두이노 우노 R4와 브레드보드 회로의 전류·전자 흐름 및 전압강하를 입체적으로 관찰하는 인터랙티브 3D 회로 시뮬레이션 웹앱<br><sub>*Interactive 3D circuit simulation web app illustrating current/electron flows and voltage drops on Arduino Uno R4.*</sub> | [Live Demo](https://arduinocircuitsimul.vercel.app) |
| [detectGPT](https://github.com/roughkyo/detectGPT) | HTML · Transformers.js | DetectGPT, Fast-DetectGPT, KatFishNet의 AI 생성 글 탐지 원리를 브라우저(Transformers.js)에서 직접 체험하고 실험하는 교육용 웹 Lab<br><sub>*Interactive educational web lab exploring AI-generated text detection algorithms (DetectGPT/Fast-DetectGPT) in the browser.*</sub> | [Live Demo](https://detectgpt.vercel.app) |
| [Ai_Auto_blur](https://github.com/roughkyo/Ai_Auto_blur) | JavaScript · YOLOv8n · BlazeFace | 사진 속 사람·얼굴 탐지와 신뢰도 임계값, NMS IoU, 블러·모자이크 파라미터를 직접 조절하며 원리를 배우는 웹 실습 Lab (퀴즈 포함)<br><sub>*Interactive web lab for learning object/face detection, confidence thresholds, NMS, and blurring.*</sub> | [Live Demo](https://ai-auto-blur.vercel.app) |
| [rnn--](https://github.com/roughkyo/rnn--) | HTML · CSS · JS | 순환 신경망(RNN)의 동작 구조를 브라우저에서 직관적으로 체험할 수 있는 교육용 웹 시뮬레이션<br><sub>*Interactive browser-based educational simulation explaining Recurrent Neural Networks.*</sub> | [Live Demo](https://roughkyo.github.io/rnn--/) |
| [attension_simul](https://github.com/roughkyo/attension_simul) | HTML · CSS · JS | 인코더·디코더부터 포지셔널 인코딩, 셀프/멀티헤드 어텐션까지 8단계로 쉽게 이해하도록 구현한 학생용 어텐션 메커니즘 설명 사이트<br><sub>*8-step interactive explainer helping students understand Transformer Attention mechanisms.*</sub> | [Live Demo](https://roughkyo.github.io/attension_simul/) |
| [backpropasimul](https://github.com/roughkyo/backpropasimul) | JavaScript · HTML · Supabase | 고등학교 인공지능·정보 수업용 순전파·역전파 실시간 시각화 및 12층 딥러닝 기울기 소실 비교 인터랙티브 웹 시뮬레이션<br><sub>*Interactive backpropagation and 12-layer gradient-vanishing web simulation for AI/CS classes.*</sub> | — |
| [crack](https://github.com/roughkyo/crack) | Dataset (`train`/`test`) | 이미지 분류 및 컴퓨터 비전 수업용 콘크리트 균열(`Positive`/`Negative`) 실습 데이터 저장소<br><sub>*Image classification practice dataset (`train`/`test`) for computer vision lessons.*</sub> | — |
| [penguins](https://github.com/roughkyo/penguins) | Dataset (`CSV`) | 데이터 분석·머신러닝 분류/회귀 수업 실습용 펭귄 데이터셋 (`penguins_size.csv`)<br><sub>*Palmer Penguins dataset CSV for data science and ML class exercises.*</sub> | — |
| [food_test](https://github.com/roughkyo/food_test) | Dataset (`CSV`) | 데이터 탐색 및 전처리 수업 실습용 음식 데이터셋 (`food.csv`)<br><sub>*Food dataset CSV used for introductory data analysis exercises.*</sub> | — |
| [aiLeader_lecture_sample](https://github.com/roughkyo/aiLeader_lecture_sample) | JavaScript · Workers AI | 2026 AI 선도교사 연수 4차시 샘플로, 원문 학습자료를 3단계(기초·보통·심화) 수준별·언어 지원 모드로 제공하고 집중 모드·형성평가·Cloudflare Workers AI(Gemma 4) 소크라테스식 힌트를 지원하는 웹앱<br><sub>*Session 4 training sample web app offering 3-level adaptive reading, language support, focus mode, formative quizzes, and Cloudflare Workers AI Socratic hints.*</sub> | — |
| [aiLeader_lecture_sample_supabase](https://github.com/roughkyo/aiLeader_lecture_sample_supabase) | JavaScript · Supabase · Gemini API | 2026 AI 선도교사 연수 5차시 샘플로, 수준별 학습자료 변환기에 학생 답안·질문 Supabase 저장과 교사용 반별 조회 기능을 더한 웹앱<br><sub>*Session 5 training sample extending the leveled reader app with Supabase storage for student answers/questions and a teacher review view.*</sub> | [Live Demo](https://aileader-lecture-sample-supabase.vercel.app) |
| [vibe27-agvs](https://github.com/roughkyo/vibe27-agvs) | HTML · CSS · JS | 2026 AI 선도교사 후속전문연수(4-6차시) 바이브코딩 실습용 프롬프트·배포 매뉴얼·빈칸 양식을 차시별로 정리한 정적 실습 안내 사이트<br><sub>*Static workshop guide site organizing vibe-coding prompts, deployment manuals, and interactive templates for teacher training sessions 4-6.*</sub> | — |

---

<a id="cat-simulation"></a>

## Simulation

사회·도시 현상 등을 에이전트 기반 모형(ABM) 및 수치 모델로 구현하는 시뮬레이션 저장소입니다.  
*Agent-based modeling (ABM) and computational simulation repositories.*

| 저장소 (Repository) | 주요 기술 (Stack) | 설명 (Description) |
|---|---|---|
| [citysimul](https://github.com/roughkyo/citysimul) | Python · Mesa 3.x · Matplotlib | Mesa 3.x와 Schelling 모델을 응용해 인프라 시간 지연 적응과 과밀 감쇄 효과를 반영한 지방소멸 인터랙티브 에이전트 기반 시뮬레이션<br><sub>*Interactive agent-based simulation of regional depopulation built with Mesa 3.x.*</sub> |

---

<a id="cat-research"></a>

## Research

연구 논문, 실험 코드, 정량 분석 아카이브를 위한 공간입니다.  
*Repositories for formal research, experiments, and reproducible scientific analyses.*

> **현재 공개(Public) 연구 저장소는 준비 중입니다.** *(Public research repositories coming soon.)*

---

<a id="cat-practice-etc"></a>

## Practice & Etc

기초 웹/프레임워크 학습 연습, 토이 테스트, 그리고 외부 저장소를 참고용으로 Fork한 아카이브입니다.  
*Learning exercises, prototypes, and forked reference repositories.*

| 저장소 (Repository) | 구분 / 기술 (Type / Stack) | 설명 (Description) |
|---|---|---|
| [arduino_circuit_sim](https://github.com/roughkyo/arduino_circuit_sim) | HTML · Three.js | 아두이노 우노 R4 및 LED 회로 3D 시뮬레이션 인터랙티브 웹 프로토타입 개발 저장소<br><sub>*Development repository and prototype for interactive 3D Arduino circuit simulation.*</sub> |
| [kordoccopy](https://github.com/roughkyo/kordoccopy) | `Fork` · TypeScript | HWP, HWPX, PDF, XLSX, DOCX 문서를 Markdown으로 파싱하는 CLI 및 MCP 서버 (`kordoc` Fork)<br><sub>*Forked CLI & MCP server for parsing Korean office documents into Markdown.*</sub> |
| [stopwar](https://github.com/roughkyo/stopwar) | `Fork` · HTML · Python | 우크라이나 전쟁 관련 뉴스 아카이빙 및 후원 안내 비영리 웹 서비스 저장소 (`Fork`)<br><sub>*Forked nonprofit web service archiving Ukraine war news and aid links.*</sub> |
| [GPTs_leaked](https://github.com/roughkyo/GPTs_leaked) | `Fork` · Markdown | 다양한 커스텀 GPTs의 시스템 프롬프트 사례를 모아둔 아카이브 (`Fork`)<br><sub>*Forked collection of custom GPTs system prompts.*</sub> |
| [Leaked-GPTs](https://github.com/roughkyo/Leaked-GPTs) | `Fork` · Markdown | 공개된 GPTs 프롬프트 목록 및 문서 모음 (`Fork`)<br><sub>*Forked list of public/leaked GPTs prompt examples.*</sub> |
| [TodoList](https://github.com/roughkyo/TodoList) | HTML · Tailwind · JS | 캘린더 뷰와 `localStorage`를 활용한 날짜별 할 일 관리 웹앱 연습<br><sub>*Practice responsive TodoList web app with calendar view and localStorage.*</sub> |
| [online_card](https://github.com/roughkyo/online_card) | PHP · Tailwind · Docker | 다크/라이트 모드와 프로필 모달을 지원하는 반응형 온라인 명함 웹사이트 연습<br><sub>*Responsive online profile card website built with PHP and Tailwind CSS.*</sub> |
| [endgame_test](https://github.com/roughkyo/endgame_test) | JavaScript · React · Apps Script | Google Sheets 문제 은행과 랭킹을 연동한 인터랙티브 마블 퀴즈 대결 게임 테스트<br><sub>*Interactive Marvel quiz battle game prototype backed by Google Sheets.*</sub> |

---

<p align="center">
  <sub>Maintained by <a href="https://github.com/roughkyo">@roughkyo</a> · Hub: <a href="https://github.com/roughkyo/home">roughkyo/home</a></sub>
</p>
