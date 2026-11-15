import json
import re
import shutil
from datetime import datetime
from pathlib import Path

CATEGORY_SECTIONS = {
    "Skill & MCP & Agent": {
        "anchor": "cat-skill-mcp-agent",
        "has_link_col": False,
        "table_header": "| 저장소 (Repository) | 주요 기술 (Stack) | 설명 (Description) |"
    },
    "Project": {
        "anchor": "cat-project",
        "has_link_col": True,
        "table_header": "| 저장소 (Repository) | 주요 기술 (Stack) | 설명 (Description) | 링크 (Links) |"
    },
    "Education": {
        "anchor": "cat-education",
        "has_link_col": True,
        "table_header": "| 저장소 (Repository) | 주요 기술 (Stack) | 설명 (Description) | 링크 (Links) |"
    },
    "Simulation": {
        "anchor": "cat-simulation",
        "has_link_col": False,
        "table_header": "| 저장소 (Repository) | 주요 기술 (Stack) | 설명 (Description) |"
    },
    "Research": {
        "anchor": "cat-research",
        "has_link_col": False,
        "table_header": None
    },
    "Practice & Etc": {
        "anchor": "cat-practice-etc",
        "has_link_col": False,
        "table_header": "| 저장소 (Repository) | 구분 / 기술 (Type / Stack) | 설명 (Description) |"
    }
}

def format_row(repo: dict, has_link_col: bool) -> str:
    name = repo["name"]
    url = f"https://github.com/roughkyo/{name}"
    stack = repo.get("stack", "")
    desc = repo.get("desc", "")
    link = repo.get("link", "—")
    if has_link_col:
        return f"| [{name}]({url}) | {stack} | {desc} | {link} |\n"
    else:
        return f"| [{name}]({url}) | {stack} | {desc} |\n"

def count_repos_in_section(section_lines: list) -> int:
    pattern = r"\|\s*\[([^\]]+)\]\(https://github\.com/roughkyo/[^\)]+\)\s*\|"
    count = 0
    for line in section_lines:
        if re.search(pattern, line):
            count += 1
    return count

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
        content = f.read()

    new_repos = diff_data.get("new_repos", [])
    missing_repos = set(diff_data.get("missing_repos", []))

    # 1. Remove missing repos rows
    lines = content.splitlines(keepends=True)
    filtered_lines = []
    for line in lines:
        matched_missing = False
        for missing_name in missing_repos:
            pattern = rf"\|\s*\[{re.escape(missing_name)}\]\(https://github\.com/roughkyo/{re.escape(missing_name)}\)\s*\|"
            if re.search(pattern, line):
                matched_missing = True
                print(f"[03_update_readme] 제외/삭제된 저장소 행 제거: {missing_name}")
                break
        if not matched_missing:
            filtered_lines.append(line)

    content = "".join(filtered_lines)

    # 2. Group new repos by category
    new_by_cat = {}
    for r in new_repos:
        cat = r.get("category", "Practice & Etc")
        new_by_cat.setdefault(cat, []).append(r)

    # 3. Insert new repos into appropriate tables
    for cat, repos in new_by_cat.items():
        if cat not in CATEGORY_SECTIONS:
            continue
        cfg = CATEGORY_SECTIONS[cat]
        anchor = cfg["anchor"]
        has_link = cfg["has_link_col"]

        anchor_tag = f'<a id="{anchor}"></a>'
        if anchor_tag not in content:
            continue

        parts = content.split(anchor_tag, 1)
        before_sec = parts[0] + anchor_tag
        sec_and_after = parts[1]

        # Find separator line "|---|---|...|"
        sep_pattern = re.compile(r"(\|(?:\s*---+\s*\|)+)")
        sep_match = sep_pattern.search(sec_and_after)
        if not sep_match:
            continue

        insert_idx = sep_match.end()
        if sec_and_after[insert_idx:insert_idx+1] == "\n":
            insert_idx += 1

        new_rows_str = ""
        for repo in repos:
            if f"[{repo['name']}](https://github.com/roughkyo/{repo['name']})" in sec_and_after:
                continue
            new_rows_str += format_row(repo, has_link)
            print(f"[03_update_readme] 신규 저장소 행 추가 ({cat}): {repo['name']}")

        content = before_sec + sec_and_after[:insert_idx] + new_rows_str + sec_and_after[insert_idx:]

    # 4. Count repositories per section and recalculate summary
    counts = {}
    for cat, cfg in CATEGORY_SECTIONS.items():
        anchor = cfg["anchor"]
        anchor_tag = f'<a id="{anchor}"></a>'
        if anchor_tag in content:
            sec_part = content.split(anchor_tag)[1]
            sec_body = sec_part.split("\n---")[0]
            counts[cat] = count_repos_in_section(sec_body.splitlines())
        else:
            counts[cat] = 0

    total_valid_repos = sum(counts.values())
    print(f"[03_update_readme] 카테고리별 저장소 수 집계: {counts}, 총 {total_valid_repos}개")

    # 5. Update summary table lines
    lines = content.splitlines(keepends=True)
    updated_lines = []
    for line in lines:
        updated_line = line
        for cat, cfg in CATEGORY_SECTIONS.items():
            link_ref = f"(#{cfg['anchor']})"
            if link_ref in line and f"[{cat}]" in line:
                parts = line.split("|")
                if len(parts) >= 4:
                    parts[3] = f" {counts[cat]} "
                    updated_line = "|".join(parts)
                    print(f"[03_update_readme] 요약 테이블 {cat} 갱신 -> {counts[cat]}")
                    break
        # Update 기준일 line
        if updated_line.startswith("> **기준일 / Updated:**"):
            updated_line = f"> **기준일 / Updated:** {today_dash} · 공개(`Public`) 저장소 기준 총 **{total_valid_repos}개** 분류 (`home`, 프로필 설정 저장소 제외)\n"
            print(f"[03_update_readme] 기준일 갱신: {today_dash}, {total_valid_repos}개")

        updated_lines.append(updated_line)

    final_content = "".join(updated_lines)

    with open(readme_path, "w", encoding="utf-8") as f:
        f.write(final_content)

    print("[03_update_readme] README.md 최종 업데이트 및 무결성 반영 완료.")

if __name__ == "__main__":
    main()
