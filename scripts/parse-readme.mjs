import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const readmePath = path.join(rootDir, "README.md");
const outPath = path.join(rootDir, "src", "data", "repos.json");

const CATEGORIES = [
  {
    id: "skill-mcp-agent",
    anchor: "cat-skill-mcp-agent",
    name: "Skill & MCP & Agent",
    labelKo: "에이전트 스킬 · MCP",
    summaryKo: "AI 코딩 에이전트 환경에서 문서·슬라이드·영상을 제작하는 스킬과 플러그인",
    summaryEn: "AI agent skills, plugins, and automation toolkits",
    accent: "#22c55e",
  },
  {
    id: "project",
    anchor: "cat-project",
    name: "Project",
    labelKo: "실사용 프로젝트",
    summaryKo: "학교 행정·수업 지원, AI 채점, 데스크톱/모바일 앱 등 실용 서비스",
    summaryEn: "Production apps, school portals, and AI utilities",
    accent: "#38bdf8",
  },
  {
    id: "education",
    anchor: "cat-education",
    name: "Education",
    labelKo: "수업 · 교육 실습",
    summaryKo: "수업용 인터랙티브 AI 개념 시뮬레이터, 웹 실습 Lab 및 데이터셋",
    summaryEn: "Interactive AI learning labs, explainers, and datasets",
    accent: "#a78bfa",
  },
  {
    id: "simulation",
    anchor: "cat-simulation",
    name: "Simulation",
    labelKo: "시뮬레이션",
    summaryKo: "에이전트 기반 모형(ABM) 및 사회·도시 현상 수치 시뮬레이션",
    summaryEn: "Agent-based modeling and computational simulations",
    accent: "#f59e0b",
  },
  {
    id: "research",
    anchor: "cat-research",
    name: "Research",
    labelKo: "연구 아카이브",
    summaryKo: "연구 논문, 정량 분석 및 실험 코드 아카이브 (준비 중)",
    summaryEn: "Formal research and scientific analysis repositories",
    accent: "#ec4899",
  },
  {
    id: "practice-etc",
    anchor: "cat-practice-etc",
    name: "Practice & Etc",
    labelKo: "연습 · Fork",
    summaryKo: "기초 학습 연습, 프로토타입, 외부 참고용 Fork 저장소",
    summaryEn: "Learning exercises, prototypes, and forked references",
    accent: "#94a3b8",
  },
];

const FORBIDDEN_URL_SUBSTRINGS = ["[REDACTED]"];

function parseMarkdownLinks(cell) {
  if (!cell || cell.trim() === "—" || cell.trim() === "-") return [];
  const links = [];
  const regex = /\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g;
  let match;
  while ((match = regex.exec(cell)) !== null) {
    const url = match[2].trim();
    if (FORBIDDEN_URL_SUBSTRINGS.some((sub) => url.toLowerCase().includes(sub))) {
      continue;
    }
    links.push({ label: match[1].trim(), url });
  }
  return links;
}

function parseDescription(cell) {
  const cleaned = cell.trim();
  const subMatch = cleaned.match(/<br\s*\/?>\s*<sub>\s*\*?([\s\S]*?)\*?\s*<\/sub>/i);
  if (subMatch) {
    const ko = cleaned.slice(0, subMatch.index).trim();
    const en = subMatch[1].replace(/^\*+|\*+$/g, "").trim();
    return { descriptionKo: ko, descriptionEn: en };
  }
  return { descriptionKo: cleaned, descriptionEn: "" };
}

function main() {
  const text = fs.readFileSync(readmePath, "utf-8");

  const updatedMatch = text.match(/기준일\s*\/\s*Updated:\*\*\s*(\d{4}-\d{2}-\d{2})/);
  const updatedAt = updatedMatch ? updatedMatch[1] : new Date().toISOString().slice(0, 10);

  const repos = [];
  const categoryStats = [];

  for (const cat of CATEGORIES) {
    const anchorTag = `<a id="${cat.anchor}"></a>`;
    const startIdx = text.indexOf(anchorTag);
    let count = 0;

    if (startIdx !== -1) {
      const afterAnchor = text.slice(startIdx + anchorTag.length);
      const nextRuleIdx = afterAnchor.indexOf("\n---");
      const sectionBody = nextRuleIdx !== -1 ? afterAnchor.slice(0, nextRuleIdx) : afterAnchor;
      const lines = sectionBody.split(/\r?\n/);

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("|")) continue;
        const repoMatch = trimmed.match(/^\|\s*\[([^\]]+)\]\((https:\/\/github\.com\/roughkyo\/[^\)]+)\)\s*\|/);
        if (!repoMatch) continue;

        const name = repoMatch[1].trim();
        const url = repoMatch[2].trim();
        const cells = trimmed
          .slice(1, -1)
          .split("|")
          .map((c) => c.trim());

        const stackRaw = cells[1] || "";
        const stacks = stackRaw
          .split("·")
          .map((s) => s.replace(/`/g, "").trim())
          .filter(Boolean);
        const isFork = stacks.some((s) => s.toLowerCase() === "fork");
        const cleanStacks = stacks.filter((s) => s.toLowerCase() !== "fork");

        const { descriptionKo, descriptionEn } = parseDescription(cells[2] || "");
        const links = cells.length >= 4 ? parseMarkdownLinks(cells[3]) : [];

        repos.push({
          name,
          url,
          categoryId: cat.id,
          categoryName: cat.name,
          stacks: cleanStacks,
          isFork,
          descriptionKo,
          descriptionEn,
          links,
        });
        count += 1;
      }
    }

    categoryStats.push({
      ...cat,
      count,
    });
  }

  const output = {
    updatedAt,
    totalCount: repos.length,
    liveDemoCount: repos.filter((r) => r.links.length > 0).length,
    forkCount: repos.filter((r) => r.isFork).length,
    categories: categoryStats,
    repos,
  };

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(output, null, 2) + "\n", "utf-8");
  console.log(`[parse-readme] Synced ${repos.length} repositories (${output.liveDemoCount} with live links) -> src/data/repos.json`);
}

main();
