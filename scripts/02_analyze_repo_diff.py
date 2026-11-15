import json
import re
import subprocess
from datetime import datetime
from pathlib import Path

CATEGORY_MAPPING_RULES = {
    "humanizer": {
        "category": "Skill & MCP & Agent",
        "stack": "Python · Skill",
        "desc": "한국어 글에서 AI가 쓴 티를 지우는 다중 모드(일반/techdoc/공문) 윤문 AI 에이전트 스킬 패키지 (Claude Code·Codex·Antigravity 지원)<br><sub>*Multi-mode Korean AI text humanizer and proofreading skill package supporting Claude Code, Codex, and Antigravity.*</sub>",
        "has_link": False
    }
}

EXCLUDED_REPOS = {"home", "roughkyo"}

def extract_repos_from_readme(readme_path: Path):
    if not readme_path.exists():
        return set()
    text = readme_path.read_text(encoding="utf-8")
    # Table pattern: | [repo_name](https://github.com/roughkyo/repo_name) | ...
    pattern = r"\|\s*\[([^\]]+)\]\(https://github\.com/roughkyo/[^\)]+\)\s*\|"
    matches = re.findall(pattern, text)
    return set(matches)

def main():
    today_str = datetime.now().strftime("%Y%m%d")
    raw_path = Path("primary_data") / f"github_repos_raw_{today_str}.json"
    if not raw_path.exists():
        # Fallback to latest available
        raw_files = sorted(Path("primary_data").glob("github_repos_raw_*.json"))
        if not raw_files:
            raise FileNotFoundError("primary_data에 원본 데이터가 없습니다.")
        raw_path = raw_files[-1]

    with open(raw_path, "r", encoding="utf-8") as f:
        all_repos = json.load(f)

    # 1. Filter target public repos
    public_repos = [r for r in all_repos if not r.get("isPrivate", False)]
    target_repos = [r for r in public_repos if r["name"] not in EXCLUDED_REPOS]
    target_names = {r["name"]: r for r in target_repos}

    # 2. Extract repos currently in README.md
    readme_path = Path("README.md")
    readme_repo_names = extract_repos_from_readme(readme_path)

    print(f"[02_analyze_repo_diff] GitHub 공개 대상 저장소: {len(target_repos)}개")
    print(f"[02_analyze_repo_diff] README.md 등재 저장소: {len(readme_repo_names)}개")

    # 3. Calculate Diff
    new_repo_names = set(target_names.keys()) - readme_repo_names
    missing_repo_names = readme_repo_names - set(target_names.keys())
    existing_repo_names = readme_repo_names & set(target_names.keys())

    print(f"[02_analyze_repo_diff] 신규 감지된 저장소 ({len(new_repo_names)}개): {sorted(list(new_repo_names))}")
    print(f"[02_analyze_repo_diff] 제외/비공개 전환 저장소 ({len(missing_repo_names)}개): {sorted(list(missing_repo_names))}")

    # Build detailed diff info
    new_repos_detail = []
    for name in sorted(list(new_repo_names)):
        repo_info = target_names[name]
        rule = CATEGORY_MAPPING_RULES.get(name, {})
        new_repos_detail.append({
            "name": name,
            "url": repo_info.get("url"),
            "pushedAt": repo_info.get("pushedAt"),
            "primaryLanguage": (repo_info.get("primaryLanguage") or {}).get("name"),
            "category": rule.get("category", "Project"),
            "stack": rule.get("stack", (repo_info.get("primaryLanguage") or {}).get("name") or "Etc"),
            "desc": rule.get("desc", repo_info.get("description", "")),
            "has_link": rule.get("has_link", False)
        })

    diff_result = {
        "analysis_date": datetime.now().isoformat(),
        "total_github_target_count": len(target_repos),
        "total_readme_count_before": len(readme_repo_names),
        "total_readme_count_after": len(target_repos),
        "new_repos": new_repos_detail,
        "missing_repos": list(missing_repo_names),
        "existing_repo_count": len(existing_repo_names)
    }

    # Save to secondary_data
    sec_dir = Path("secondary_data")
    sec_dir.mkdir(parents=True, exist_ok=True)
    diff_file = sec_dir / f"repo_diff_{today_str}.json"
    with open(diff_file, "w", encoding="utf-8") as f:
        json.dump(diff_result, f, ensure_ascii=False, indent=2)

    # Save to intermediate_results
    inter_dir = Path("intermediate_results")
    inter_dir.mkdir(parents=True, exist_ok=True)
    summary_file = inter_dir / f"repo_sync_summary_{today_str}.json"
    with open(summary_file, "w", encoding="utf-8") as f:
        json.dump({
            "status": "CHANGES_DETECTED" if new_repo_names or missing_repo_names else "IN_SYNC",
            "new_count": len(new_repo_names),
            "missing_count": len(missing_repo_names),
            "new_repos": [r["name"] for r in new_repos_detail]
        }, f, ensure_ascii=False, indent=2)

    print(f"[02_analyze_repo_diff] Diff 분석 완료 -> {diff_file}, {summary_file}")

if __name__ == "__main__":
    main()
