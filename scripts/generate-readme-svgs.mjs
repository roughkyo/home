import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const dataPath = path.join(rootDir, "src", "data", "repos.json");
const assetsDir = path.join(rootDir, "assets");

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildHeroBanner(data) {
  const { totalCount, liveDemoCount, updatedAt } = data;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 300" width="1120" height="300" role="img" aria-label="roughkyo GitHub Home Bento Banner">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0b0b0f"/>
      <stop offset="100%" stop-color="#13131a"/>
    </linearGradient>
    <radialGradient id="emeraldGlow" cx="82%" cy="46%" r="48%">
      <stop offset="0%" stop-color="#22c55e" stop-opacity="0.24"/>
      <stop offset="60%" stop-color="#22c55e" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#22c55e" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tileGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#86efac"/>
      <stop offset="55%" stop-color="#22c55e"/>
      <stop offset="100%" stop-color="#15803d"/>
    </linearGradient>
    <linearGradient id="rimGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.14"/>
      <stop offset="40%" stop-color="#ffffff" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- Outer Bento Container -->
  <rect x="4" y="4" width="1112" height="292" rx="34" fill="url(#bgGrad)" stroke="#27272a" stroke-width="1.5"/>
  <rect x="4" y="4" width="1112" height="292" rx="34" fill="url(#emeraldGlow)"/>
  <rect x="5" y="5" width="1110" height="290" rx="33" fill="none" stroke="url(#rimGrad)" stroke-width="1"/>

  <!-- Top Pill Badge -->
  <rect x="52" y="42" width="276" height="30" rx="15" fill="#18181f" stroke="#27272a" stroke-width="1"/>
  <circle cx="70" cy="57" r="4.5" fill="#22c55e"/>
  <text x="84" y="61" fill="#d4d4d8" font-family="Pretendard, 'Malgun Gothic', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="12.5" font-weight="600">roughkyo / YangPhago · Hub Index</text>

  <!-- Headline -->
  <text x="52" y="122" fill="#fafafa" font-family="Pretendard, 'Malgun Gothic', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="38" font-weight="700" letter-spacing="-0.8">교육과 AI 자동화를 잇는</text>
  <text x="52" y="168" fill="#fafafa" font-family="Pretendard, 'Malgun Gothic', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="38" font-weight="700" letter-spacing="-0.8">roughkyo GitHub Home</text>
  <text x="52" y="204" fill="#a1a1aa" font-family="Pretendard, 'Malgun Gothic', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="15.5" font-weight="400">Agent Skills · Practical Web/App Projects · Interactive Education Labs · ABM Simulation</text>

  <!-- Stat Chips -->
  <g transform="translate(52, 228)">
    <rect x="0" y="0" width="164" height="34" rx="17" fill="#18181f" stroke="#27272a"/>
    <circle cx="18" cy="17" r="4" fill="#22c55e"/>
    <text x="31" y="21.5" fill="#f4f4f5" font-family="Pretendard, 'Malgun Gothic', sans-serif" font-size="13" font-weight="600">${totalCount} Public Repos</text>

    <rect x="176" y="0" width="154" height="34" rx="17" fill="#18181f" stroke="#27272a"/>
    <circle cx="194" cy="17" r="4" fill="#38bdf8"/>
    <text x="207" y="21.5" fill="#f4f4f5" font-family="Pretendard, 'Malgun Gothic', sans-serif" font-size="13" font-weight="600">${liveDemoCount} Live Demos</text>

    <rect x="342" y="0" width="186" height="34" rx="17" fill="#18181f" stroke="#27272a"/>
    <circle cx="360" cy="17" r="4" fill="#a78bfa"/>
    <text x="373" y="21.5" fill="#d4d4d8" font-family="Pretendard, 'Malgun Gothic', sans-serif" font-size="12.5" font-weight="500">Synced ${escapeXml(updatedAt)}</text>
  </g>

  <!-- Right Bento Flow Illustration -->
  <g transform="translate(690, 26)">
    <rect x="0" y="0" width="380" height="248" rx="26" fill="#121218" stroke="#27272a" stroke-width="1.2"/>
    <rect x="1" y="1" width="378" height="246" rx="25" fill="none" stroke="url(#rimGrad)" stroke-width="1"/>

    <!-- Connecting Paths -->
    <path d="M98 58 H128 Q140 58 140 70 V92 Q140 104 152 104 H164" fill="none" stroke="#3f3f46" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M98 124 H164" fill="none" stroke="#3f3f46" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M98 190 H128 Q140 190 140 178 V156 Q140 144 152 144 H164" fill="none" stroke="#3f3f46" stroke-width="1.6" stroke-linecap="round"/>

    <path d="M294 58 H266 Q254 58 254 70 V92 Q254 104 242 104 H228" fill="none" stroke="#3f3f46" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M294 124 H228" fill="none" stroke="#3f3f46" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M294 190 H266 Q254 190 254 178 V156 Q254 144 242 144 H228" fill="none" stroke="#3f3f46" stroke-width="1.6" stroke-linecap="round"/>

    <!-- Animated Accent Signals -->
    <path d="M98 58 H128 Q140 58 140 70 V92 Q140 104 152 104 H164" fill="none" stroke="#22c55e" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="14 120">
      <animate attributeName="stroke-dashoffset" from="134" to="0" dur="2.6s" repeatCount="indefinite"/>
    </path>
    <path d="M294 124 H228" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="14 120">
      <animate attributeName="stroke-dashoffset" from="134" to="0" dur="2.2s" repeatCount="indefinite"/>
    </path>
    <path d="M98 190 H128 Q140 190 140 178 V156 Q140 144 152 144 H164" fill="none" stroke="#a78bfa" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="14 120">
      <animate attributeName="stroke-dashoffset" from="134" to="0" dur="2.9s" repeatCount="indefinite"/>
    </path>

    <!-- Left 3 Chips -->
    <g>
      <rect x="20" y="44" width="78" height="28" rx="14" fill="#18181f" stroke="#22c55e" stroke-opacity="0.45"/>
      <text x="59" y="62" text-anchor="middle" fill="#86efac" font-family="Pretendard, sans-serif" font-size="11.5" font-weight="600">Skill</text>

      <rect x="20" y="110" width="78" height="28" rx="14" fill="#18181f" stroke="#38bdf8" stroke-opacity="0.45"/>
      <text x="59" y="128" text-anchor="middle" fill="#7dd3fc" font-family="Pretendard, sans-serif" font-size="11.5" font-weight="600">Project</text>

      <rect x="20" y="176" width="78" height="28" rx="14" fill="#18181f" stroke="#a78bfa" stroke-opacity="0.45"/>
      <text x="59" y="194" text-anchor="middle" fill="#c4b5fd" font-family="Pretendard, sans-serif" font-size="11.5" font-weight="600">Education</text>
    </g>

    <!-- Right 3 Chips -->
    <g>
      <rect x="294" y="44" width="70" height="28" rx="14" fill="#18181f" stroke="#f59e0b" stroke-opacity="0.45"/>
      <text x="329" y="62" text-anchor="middle" fill="#fcd34d" font-family="Pretendard, sans-serif" font-size="11.5" font-weight="600">Simul</text>

      <rect x="294" y="110" width="70" height="28" rx="14" fill="#18181f" stroke="#ec4899" stroke-opacity="0.45"/>
      <text x="329" y="128" text-anchor="middle" fill="#f9a8d4" font-family="Pretendard, sans-serif" font-size="11.5" font-weight="600">Research</text>

      <rect x="294" y="176" width="70" height="28" rx="14" fill="#18181f" stroke="#94a3b8" stroke-opacity="0.45"/>
      <text x="329" y="194" text-anchor="middle" fill="#cbd5e1" font-family="Pretendard, sans-serif" font-size="11.5" font-weight="600">Practice</text>
    </g>

    <!-- Center Halo + Accent Tile -->
    <rect x="152" y="80" width="88" height="88" rx="26" fill="#22c55e" fill-opacity="0.14"/>
    <rect x="164" y="92" width="64" height="64" rx="18" fill="url(#tileGrad)" stroke="#ffffff" stroke-opacity="0.35"/>
    <g fill="#052e16" transform="translate(180, 108)">
      <rect x="4" y="17" width="6" height="11" rx="3"/>
      <rect x="13" y="11" width="6" height="17" rx="3"/>
      <rect x="22" y="4" width="6" height="24" rx="3"/>
    </g>
  </g>
</svg>
`;
}

function buildCategoryOverview(data) {
  const { categories, totalCount } = data;
  const maxCount = Math.max(1, ...categories.map((c) => c.count));

  const cards = categories
    .map((cat, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = 28 + col * 358;
      const y = 66 + row * 94;
      const barMaxW = 286;
      const barW = cat.count > 0 ? Math.max(12, Math.round((cat.count / maxCount) * barMaxW)) : 0;
      const pct = totalCount > 0 ? Math.round((cat.count / totalCount) * 100) : 0;

      return `
  <g transform="translate(${x}, ${y})">
    <rect x="0" y="0" width="342" height="80" rx="20" fill="#14141a" stroke="#27272a" stroke-width="1"/>
    <circle cx="22" cy="24" r="5" fill="${cat.accent}"/>
    <text x="35" y="28.5" fill="#fafafa" font-family="Pretendard, 'Malgun Gothic', sans-serif" font-size="14" font-weight="600">${escapeXml(cat.name)}</text>
    <text x="322" y="29" text-anchor="end" fill="#e4e4e7" font-family="Pretendard, sans-serif" font-size="15" font-weight="700">${cat.count}</text>
    <text x="22" y="47" fill="#a1a1aa" font-family="Pretendard, 'Malgun Gothic', sans-serif" font-size="11.5">${escapeXml(cat.labelKo)} · ${pct}%</text>
    <rect x="22" y="57" width="${barMaxW}" height="7" rx="3.5" fill="#27272a"/>
    ${barW > 0 ? `<rect x="22" y="57" width="${barW}" height="7" rx="3.5" fill="${cat.accent}"/>` : ""}
  </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 272" width="1120" height="272" role="img" aria-label="Repository Distribution Overview">
  <rect x="4" y="4" width="1112" height="264" rx="30" fill="#0d0d12" stroke="#27272a" stroke-width="1.5"/>
  <text x="32" y="40" fill="#fafafa" font-family="Pretendard, 'Malgun Gothic', sans-serif" font-size="16.5" font-weight="700">분야별 저장소 분포 (Category Distribution)</text>
  <text x="1088" y="40" text-anchor="end" fill="#71717a" font-family="Pretendard, sans-serif" font-size="12.5" font-weight="500">Total ${totalCount} Public Repositories</text>
  ${cards}
</svg>
`;
}

function main() {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
  fs.mkdirSync(assetsDir, { recursive: true });
  fs.writeFileSync(path.join(assetsDir, "hero-banner.svg"), buildHeroBanner(data), "utf-8");
  fs.writeFileSync(path.join(assetsDir, "category-overview.svg"), buildCategoryOverview(data), "utf-8");
  console.log("[generate-readme-svgs] Generated assets/hero-banner.svg and assets/category-overview.svg");
}

main();
