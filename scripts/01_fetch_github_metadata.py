import json
import subprocess
import sys
from datetime import datetime
from pathlib import Path

def main():
    today_str = datetime.now().strftime("%Y%m%d")
    output_dir = Path("primary_data")
    output_dir.mkdir(parents=True, exist_ok=True)
    output_file = output_dir / f"github_repos_raw_{today_str}.json"

    print("[01_fetch_github_metadata] GitHub API via gh CLI 호출 시작...")
    fields = "name,description,url,isPrivate,isFork,pushedAt,updatedAt,primaryLanguage,homepageUrl,repositoryTopics,stargazerCount,forkCount,isArchived"
    cmd = [
        "gh", "repo", "list", "roughkyo",
        "--limit", "150",
        "--json", fields
    ]

    try:
        res = subprocess.run(cmd, capture_output=True, text=True, check=True, encoding="utf-8")
        repos = json.loads(res.stdout)
    except Exception as e:
        print(f"오류 발생: {e}", file=sys.stderr)
        if hasattr(e, 'stderr') and e.stderr:
            print(f"gh stderr: {e.stderr}", file=sys.stderr)
        sys.exit(1)

    for repo in repos:
        if repo.get("isPrivate") or repo.get("name") == "school_workcare":
            repo["homepageUrl"] = ""

    print(f"[01_fetch_github_metadata] 총 {len(repos)}개 저장소 메타데이터 수집 완료.")

    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(repos, f, ensure_ascii=False, indent=2)

    print(f"[01_fetch_github_metadata] 원본 불변 데이터 저장 완료 -> {output_file}")

if __name__ == "__main__":
    main()
