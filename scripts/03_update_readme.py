import json
import shutil
from datetime import datetime
from pathlib import Path

def main():
    today_dash = datetime.now().strftime("%Y-%m-%d")
    today_str = datetime.now().strftime("%Y%m%d")

    diff_path = Path("secondary_data") / f"repo_diff_{today_str}.json"
    if not diff_path.exists():
        diff_files = sorted(Path("secondary_data").glob("repo_diff_*.json"))
        if not diff_files:
            raise FileNotFoundError("secondary_data에 diff 결과가 없습니다.")
        diff_path = diff_files[-1]

    with open(diff_path, "r", encoding="utf-8") as f:
        diff_data = json.load(f)

    readme_path = Path("README.md")
    if not readme_path.exists():
        raise FileNotFoundError("README.md 파일이 존재하지 않습니다.")

    # Create safety backup in intermediate_results
    backup_dir = Path("intermediate_results")
    backup_dir.mkdir(parents=True, exist_ok=True)
    backup_path = backup_dir / f"README_{today_str}.bak.md"
    shutil.copy2(readme_path, backup_path)
    print(f"[03_update_readme] 안전 백업 생성 완료 -> {backup_path}")

    with open(readme_path, "r", encoding="utf-8") as f:
        lines = f.readlines()

    new_total_count = diff_data["total_readme_count_after"]
    new_repos = diff_data.get("new_repos", [])
    has_humanizer = any(r["name"] == "humanizer" for r in new_repos)

    updated_lines = []
    updated_date = False
    updated_cat = False
    inserted_humanizer = False

    humanizer_row = (
        "| [humanizer](https://github.com/roughkyo/humanizer) | Python · Skill | "
        "한국어 글에서 AI가 쓴 티를 지우는 다중 모드(일반/techdoc/공문) 윤문 AI 에이전트 스킬 패키지 (Claude Code·Codex·Antigravity 지원)"
        "<br><sub>*Multi-mode Korean AI text humanizer and proofreading skill package supporting Claude Code, Codex, and Antigravity.*</sub> |\n"
    )

    for i, line in enumerate(lines):
        # 1. Update 기준일 line
        if line.startswith("> **기준일 / Updated:**"):
            updated_line = f"> **기준일 / Updated:** {today_dash} · 공개(`Public`) 저장소 기준 총 **{new_total_count}개** 분류 (`home`, 프로필 설정 저장소 제외)\n"
            updated_lines.append(updated_line)
            updated_date = True
            print(f"[03_update_readme] 기준일 및 총 저장소 수 갱신: {today_dash}, {new_total_count}개")
            continue

        # 2. Update Skill & MCP & Agent row in Category table
        if "[Skill & MCP & Agent](#cat-skill-mcp-agent)" in line and has_humanizer and not updated_cat:
            parts = line.split("|")
            if len(parts) >= 4:
                parts[3] = " 6 "
                line = "|".join(parts)
                updated_cat = True
                print("[03_update_readme] Skill & MCP & Agent 카테고리 수 5 -> 6 갱신")

        # 3. Insert humanizer row below header in Skill & MCP & Agent section
        updated_lines.append(line)
        if (
            has_humanizer
            and not inserted_humanizer
            and line.strip() == "|---|---|---|"
            and i > 0
            and "주요 기술 (Stack)" in lines[i - 1]
            and any("cat-skill-mcp-agent" in l for l in lines[max(0, i - 10):i])
        ):
            # Check if humanizer already exists in subsequent lines
            has_already = any("[humanizer]" in l for l in lines)
            if not has_already:
                updated_lines.append(humanizer_row)
                inserted_humanizer = True
                print("[03_update_readme] Skill & MCP & Agent 테이블에 humanizer 행 삽입 완료")

    with open(readme_path, "w", encoding="utf-8") as f:
        f.writelines(updated_lines)

    print("[03_update_readme] README.md 최종 업데이트 완료.")

if __name__ == "__main__":
    main()
