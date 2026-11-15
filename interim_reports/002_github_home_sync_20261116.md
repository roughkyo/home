# 중간 보고서: GitHub Home 저장소 정기 동기화 및 인덱스 갱신 (2026-11-16)

## 1. 개요 및 배경
- **목적**: `roughkyo (YangPhago)` 계정의 GitHub 공개 저장소 상태를 전수 조사하고, 인덱스 허브 저장소(`roughkyo/home`)의 `README.md`를 최신화하여 방문자 및 협업자에게 정확한 프로젝트 현황을 제공함.
- **수행 일시**: 2026-11-16 02:50 (Asia/Seoul, 정기 동기화 점검 및 스케줄 등록)
- **작업자**: Lead Scientist & Technical Owner Agent (Antigravity)

---

## 2. 데이터 수집 및 방법론 (Methodology)

### 2.1 수집 절차
- GitHub CLI(`gh repo list roughkyo`)를 통해 소유한 모든 저장소(총 43개)의 원본 메타데이터(이름, 설명, 공개 여부, 언어, 푸시 일시 등)를 JSON 형태로 획득.
- **불변 원본 데이터 저장**: [github_repos_raw_20261116.json](file:///C:/Users/ysj/Desktop/upload_all/home_repo/primary_data/github_repos_raw_20261116.json)

### 2.2 필터링 및 분석 기준
- **비공개 저장소 제외**: `isPrivate == true` 인 저장소(`phagoskills_hub`)는 공개 인덱스에서 자동 제외.
- **특수 목적 저장소 제외**: GitHub 프로필 설정용 저장소(`roughkyo`) 및 본 인덱스 허브 저장소(`home`)는 집계 대상에서 제외 (`README.md` 원칙 준수).
- **공개 대상 저장소 총계**: **40개** (기존 37개에서 신규 4개 추가, 미존재 1개 제외).

---

## 3. 분석 결과 (Diff Analysis)

### 3.1 신규 추가 저장소 (4개)
1. **`detectGPT`** ([GitHub](https://github.com/roughkyo/detectGPT) · [Live Demo](https://detectgpt.vercel.app))
   - **분류 카테고리**: **Education**
   - **주요 기술**: `HTML · Transformers.js`
   - **설명**: DetectGPT, Fast-DetectGPT, KatFishNet의 AI 생성 글 탐지 원리를 브라우저(Transformers.js)에서 직접 체험하고 실험하는 교육용 웹 Lab
2. **`arduino_circuit_simul`** ([GitHub](https://github.com/roughkyo/arduino_circuit_simul) · [Live Demo](https://arduinocircuitsimul.vercel.app))
   - **분류 카테고리**: **Education**
   - **주요 기술**: `HTML · Three.js · JS`
   - **설명**: 아두이노 우노 R4와 브레드보드 회로의 전류·전자 흐름 및 전압강하를 입체적으로 관찰하는 인터랙티브 3D 회로 시뮬레이션 웹앱 (Vercel 배포)
3. **`AI_edu_dataset`** ([GitHub](https://github.com/roughkyo/AI_edu_dataset))
   - **분류 카테고리**: **Education**
   - **주요 기술**: `Python · Dataset`
   - **설명**: 한국교육학술정보원(KERIS 2021) AI 교육용 데이터셋 30종의 전수 검증 링크, 전처리 파이프라인, 예시 코드 및 탐색적 분석 자료집
4. **`arduino_circuit_sim`** ([GitHub](https://github.com/roughkyo/arduino_circuit_sim))
   - **분류 카테고리**: **Practice & Etc**
   - **주요 기술**: `HTML · Three.js`
   - **설명**: 아두이노 우노 R4 및 LED 회로 3D 시뮬레이션 인터랙티브 웹 프로토타입 개발 저장소

### 3.2 제외/미존재 저장소 (1개)
- **`PPT_auto_geminiAPI`**: GitHub에서 삭제 또는 이름 변경되어 `Project` 섹션 테이블에서 안전하게 제거됨.

### 3.3 산출물 저장
- 전처리 및 Diff 데이터: [repo_diff_20261116.json](file:///C:/Users/ysj/Desktop/upload_all/home_repo/secondary_data/repo_diff_20261116.json)
- 분석 요약 상태: [repo_sync_summary_20261116.json](file:///C:/Users/ysj/Desktop/upload_all/home_repo/intermediate_results/repo_sync_summary_20261116.json)

---

## 4. 인덱스(README.md) 반영 결과

| 분야 (Category) | 기존 저장소 수 | 갱신 후 저장소 수 | 변동 내용 |
|---|---:|---:|---|
| **Skill & MCP & Agent** | 6 | 6 | 변동 없음 |
| **Project** | 15 | 14 | `PPT_auto_geminiAPI` 제거 (-1) |
| **Education** | 6 | 9 | `detectGPT`, `arduino_circuit_simul`, `AI_edu_dataset` 추가 (+3) |
| **Simulation** | 1 | 1 | 변동 없음 |
| **Research** | 0 | 0 | 준비 중 |
| **Practice & Etc** | 9 | 10 | `arduino_circuit_sim` 추가 (+1) |
| **합계** | **37** | **40** | **순증 +3 (실제 공개 저장소 40개와 100% 일치)** |

- **기준일 라인**: `2026-11-16 · 공개(Public) 저장소 기준 총 40개 분류` 로 최신화 완료.

---

## 5. 파이프라인 아키텍처 및 재현성 (Reproducibility)

모든 동기화 작업은 멱등성(Idempotency)을 만족하도록 스크립트화되어 있으며 자동 검증되었습니다:
- [01_fetch_github_metadata.py](file:///C:/Users/ysj/Desktop/upload_all/home_repo/scripts/01_fetch_github_metadata.py): 원본 메타데이터 수집
- [02_analyze_repo_diff.py](file:///C:/Users/ysj/Desktop/upload_all/home_repo/scripts/02_analyze_repo_diff.py): Diff 감지 및 메타데이터 자동 추출
- [03_update_readme.py](file:///C:/Users/ysj/Desktop/upload_all/home_repo/scripts/03_update_readme.py): 안전 백업 생성, 제외 저장소 행 삭제, 신규 저장소 행 삽입, 요약 테이블 및 기준일 자동 동기화
- [04_run_sync_pipeline.py](file:///C:/Users/ysj/Desktop/upload_all/home_repo/scripts/04_run_sync_pipeline.py): 파이프라인 일괄 실행

---

## 6. 정기 스케줄 등록
- **주기**: 매주 토요일 및 일요일 오후 10시 (Asia/Seoul)
- **Cron 표현식**: `0 22 * * 0,6` (상시 백그라운드 데몬 등록 완료)
