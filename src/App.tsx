import * as React from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { BentoFeatures } from "@/components/ui/animated-bento-features";
import { RepositoryExplorer, CategoryMeta, RepoItem } from "@/components/RepositoryExplorer";
import repoData from "@/data/repos.json";

interface RepoDataset {
  updatedAt: string;
  totalCount: number;
  liveDemoCount: number;
  forkCount: number;
  categories: CategoryMeta[];
  repos: RepoItem[];
}

const data = repoData as RepoDataset;

const FLOW_CATEGORY_IDS = [
  "simulation",
  "project",
  "skill-mcp-agent",
  "education",
  "practice-etc",
];

export default function App() {
  const [dark, setDark] = React.useState(false);
  const [activeCategory, setActiveCategory] = React.useState("all");

  React.useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [dark]);

  const scrollToExplorer = () => {
    document.getElementById("explorer")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFlowSelect = (index: number) => {
    const catId = FLOW_CATEGORY_IDS[index];
    if (catId) {
      setActiveCategory(catId);
      scrollToExplorer();
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Minimal Header */}
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-4 sm:px-6">
          <a href="#top" className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                <g fill="currentColor">
                  <rect x="3.5" y="13" width="4.4" height="7.5" rx="2.2" />
                  <rect x="9.8" y="8.5" width="4.4" height="12" rx="2.2" />
                  <rect x="16.1" y="3.5" width="4.4" height="17" rx="2.2" />
                </g>
              </svg>
            </span>
            <span>roughkyo / home</span>
          </a>

          <nav className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={scrollToExplorer}
              className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Explorer
            </button>
            <a
              href="https://github.com/roughkyo/home"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="테마 전환"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </nav>
        </div>
      </header>

      <main id="top">
        <BentoFeatures
          heading={
            <>
              AI와 교육의 접점을 만들어가는
              <br />
              YangPhago의 깃 저장소
            </>
          }
          subheading="AI 에이전트 스킬, 학교·교사 지원 웹앱, 수업용 인터랙티브 실습 도구, 시뮬레이션까지 모든 공개 프로젝트를 분야별로 탐색할 수 있습니다."
          totalCount={data.totalCount}
          liveDemoCount={data.liveDemoCount}
          updatedAt={data.updatedAt}
          actionLabel="Explore repos"
          liveLabel="Auto synced"
          onActionClick={scrollToExplorer}
          onFlowSelect={handleFlowSelect}
        />

        <RepositoryExplorer
          categories={data.categories}
          repos={data.repos}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </main>

      <footer className="border-t border-border/60 py-8 text-center text-xs text-muted-foreground">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>
            Maintained by{" "}
            <a
              href="https://github.com/roughkyo"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground hover:underline"
            >
              @roughkyo (YangPhago)
            </a>
          </span>
          <span>
            Updated {data.updatedAt} · Weekend auto-sync enabled · No emojis
          </span>
        </div>
      </footer>
    </div>
  );
}
