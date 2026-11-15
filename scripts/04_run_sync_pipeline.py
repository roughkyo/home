import subprocess
import sys
from pathlib import Path

def run_step(script_name: str):
    print(f"\n========================================================")
    print(f"▶ 실행 중: {script_name}")
    print(f"========================================================")
    script_path = Path("scripts") / script_name
    if not script_path.exists():
        print(f"오류: {script_path} 파일이 존재하지 않습니다.", file=sys.stderr)
        sys.exit(1)

    result = subprocess.run([sys.executable, str(script_path)], text=True)
    if result.returncode != 0:
        print(f"오류: {script_name} 실행 실패 (종료 코드 {result.returncode})", file=sys.stderr)
        sys.exit(result.returncode)

def main():
    print("GitHub Home 저장소 정기 동기화 파이프라인을 시작합니다.")
    run_step("01_fetch_github_metadata.py")
    run_step("02_analyze_repo_diff.py")
    run_step("03_update_readme.py")
    print("\n[04_run_sync_pipeline] 모든 동기화 파이프라인 단계가 성공적으로 완료되었습니다.")

if __name__ == "__main__":
    main()
