import * as React from "react";
import { ArrowUpRight, ExternalLink, FolderGit2, GitFork, Globe, Search, X } from "lucide-react";

export interface RepoLink {
  label: string;
  url: string;
}

export interface RepoItem {
  name: string;
  url: string;
  categoryId: string;
  categoryName: string;
  stacks: string[];
  isFork: boolean;
  descriptionKo: string;
  descriptionEn: string;
  links: RepoLink[];
}

export interface CategoryMeta {
  id: string;
  anchor: string;
  name: string;
  labelKo: string;
  summaryKo: string;
  summaryEn: string;
  accent: string;
  count: number;
}

interface RepositoryExplorerProps {
  categories: CategoryMeta[];
  repos: RepoItem[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export function RepositoryExplorer({
  categories,
  repos,
  activeCategory,
  onCategoryChange,
}: RepositoryExplorerProps) {
  const [query, setQuery] = React.useState("");
  const [onlyLive, setOnlyLive] = React.useState(false);
  const [hideForks, setHideForks] = React.useState(false);

  const categoryMap = React.useMemo(() => {
    const map = new Map<string, CategoryMeta>();
    for (const c of categories) map.set(c.id, c);
    return map;
  }, [categories]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return repos.filter((repo) => {
      if (activeCategory !== "all" && repo.categoryId !== activeCategory) return false;
      if (onlyLive && repo.links.length === 0) return false;
      if (hideForks && repo.isFork) return false;
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        repo.descriptionKo.toLowerCase().includes(q) ||
        repo.descriptionEn.toLowerCase().includes(q) ||
        repo.stacks.some((s) => s.toLowerCase().includes(q)) ||
        repo.categoryName.toLowerCase().includes(q)
      );
    });
  }, [repos, activeCategory, onlyLive, hideForks, query]);

  const activeMeta = activeCategory === "all" ? null : categoryMap.get(activeCategory);

  return (
    <section id="explorer" className="w-full px-4 pb-16 pt-2 sm:px-6">
      <div className="mx-auto max-w-[1120px] rounded-[2.25rem] border border-border/70 bg-muted/50 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,.05)] sm:p-9">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Repository Explorer
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
              분야별 저장소 탐색
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {activeMeta
                ? `${activeMeta.summaryKo} (${activeMeta.summaryEn})`
                : "전체 공개 저장소를 분야별 탭과 키워드로 빠르게 필터링해 보세요."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="저장소, 기술 스택, 설명 검색..."
                className="h-9 w-full rounded-full border border-border bg-card pl-9 pr-8 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="검색어 지우기"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlyLive((v) => !v)}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors ${
                onlyLive
                  ? "border-accent/60 bg-accent/15 text-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              Live Demo만
            </button>

            <button
              type="button"
              onClick={() => setHideForks((v) => !v)}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors ${
                hideForks
                  ? "border-accent/60 bg-accent/15 text-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <GitFork className="h-3.5 w-3.5" />
              Fork 제외
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCategoryChange("all")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
              activeCategory === "all"
                ? "border-accent bg-accent text-accent-foreground shadow-sm"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            <span>전체 (All)</span>
            <span className="rounded-full bg-black/15 px-1.5 py-0.5 text-[11px] tabular-nums">
              {repos.length}
            </span>
          </button>

          {categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? "border-foreground/25 bg-card text-foreground shadow-sm ring-1 ring-accent/50"
                    : "border-border bg-card/60 text-muted-foreground hover:bg-card hover:text-foreground"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: cat.accent }}
                />
                <span>{cat.name}</span>
                <span className="rounded-full bg-muted px-1.5 py-0.5 text-[11px] tabular-nums text-muted-foreground">
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        {filtered.length === 0 ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-border bg-card/60 px-6 py-14 text-center">
            <FolderGit2 className="h-9 w-9 text-muted-foreground/70" />
            <h3 className="mt-3 text-base font-semibold">
              {activeCategory === "research" && !query && !onlyLive
                ? "현재 공개(Public) 연구 저장소는 준비 중입니다."
                : "조건에 일치하는 저장소가 없습니다."}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {activeCategory === "research" && !query && !onlyLive
                ? "Public research repositories coming soon."
                : "검색어나 필터 조건을 초기화하고 다시 확인해 보세요."}
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((repo) => {
              const meta = categoryMap.get(repo.categoryId);
              return (
                <article
                  key={repo.name}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-border bg-card p-5 text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,.04),0_10px_24px_-16px_rgba(0,0,0,.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_1px_2px_rgba(0,0,0,.05),0_20px_38px_-18px_rgba(0,0,0,.28)]"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.04]"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,.04), transparent 36%)",
                    }}
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: meta?.accent || "#22c55e" }}
                        />
                        {repo.categoryName}
                      </span>

                      {repo.isFork && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                          <GitFork className="h-2.5 w-2.5" />
                          Fork
                        </span>
                      )}
                    </div>

                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1 text-[17px] font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent"
                    >
                      <span className="break-all">{repo.name}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </a>

                    <p className="mt-2 text-pretty text-[13.5px] leading-relaxed text-foreground/90">
                      {repo.descriptionKo}
                    </p>
                    {repo.descriptionEn && (
                      <p className="mt-1.5 text-pretty text-xs leading-relaxed text-muted-foreground">
                        {repo.descriptionEn}
                      </p>
                    )}
                  </div>

                  <div className="relative mt-4 flex flex-col gap-3 pt-3 border-t border-border/60">
                    {repo.stacks.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {repo.stacks.map((stack) => (
                          <span
                            key={stack}
                            className="rounded-md border border-border/80 bg-muted/70 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                          >
                            {stack}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      {repo.links.map((lk) => (
                        <a
                          key={lk.url}
                          href={lk.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-3 py-1 text-xs font-medium text-accent transition-colors hover:bg-accent/25"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>{lk.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
