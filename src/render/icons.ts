import type { EquipmentIconId } from "../../sites/schema.ts";

export function renderEquipmentIllustration(icon: EquipmentIconId): string {
	switch (icon) {
		case "fencing":
			return `<svg viewBox="0 0 360 160" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Galvanized temporary chain-link fence panel diagram" class="equip-svg">
  <rect width="360" height="160" rx="8" fill="#0F172A"/>
  <path d="M0 132H360" stroke="#334155" stroke-width="2"/>
  <!-- Panel frame -->
  <rect x="44" y="26" width="272" height="96" rx="3" stroke="#E2E8F0" stroke-width="4"/>
  <line x1="180" y1="26" x2="180" y2="122" stroke="#94A3B8" stroke-width="3"/>
  <!-- Chain-link diamond mesh -->
  <g stroke="#475569" stroke-width="1.25">
    <path d="M56 26L104 122M80 26L128 122M104 26L152 122M128 26L176 122M152 26L200 122M176 26L224 122M200 26L248 122M224 26L272 122M248 26L296 122M272 26L316 114"/>
    <path d="M104 26L56 122M128 26L80 122M152 26L104 122M176 26L128 122M200 26L152 122M224 26L176 122M248 26L200 122M272 26L224 122M296 26L248 122M316 34L272 122"/>
  </g>
  <!-- Weighted stands & sandbags -->
  <rect x="28" y="122" width="34" height="10" rx="2" fill="#F59E0B"/>
  <rect x="163" y="122" width="34" height="10" rx="2" fill="#F59E0B"/>
  <rect x="298" y="122" width="34" height="10" rx="2" fill="#F59E0B"/>
  <!-- Dimension callout -->
  <text x="52" y="18" fill="#F59E0B" font-family="ui-monospace, monospace" font-size="11" font-weight="700">6'×12' / 8'×10' GALVANIZED PANEL</text>
</svg>`;
		case "mats":
			return `<svg viewBox="0 0 360 160" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interlocking HDPE ground protection mats diagram" class="equip-svg">
  <rect width="360" height="160" rx="8" fill="#0F172A"/>
  <!-- Isometric interlocking mat slabs -->
  <polygon points="48,96 168,46 244,74 124,124" fill="#1E293B" stroke="#E2E8F0" stroke-width="2.5"/>
  <polygon points="128,126 248,76 320,104 200,152" fill="#1E293B" stroke="#F59E0B" stroke-width="2.5"/>
  <!-- Traction cleats -->
  <g stroke="#64748B" stroke-width="2" stroke-linecap="round">
    <path d="M90 90L110 82M116 79L136 71M142 68L162 60M116 102L136 94M142 91L162 83M168 80L188 72"/>
    <path d="M168 122L188 114M194 111L214 103M220 100L240 92M194 134L214 126M220 123L240 115M246 112L266 104"/>
  </g>
  <!-- Connector bolts -->
  <circle cx="152" cy="112" r="4" fill="#F59E0B"/>
  <circle cx="216" cy="86" r="4" fill="#F59E0B"/>
  <text x="24" y="24" fill="#F59E0B" font-family="ui-monospace, monospace" font-size="11" font-weight="700">4'×8'×0.5" HDPE TRACTION ROADWAY</text>
</svg>`;
		case "light-tower":
			return `<svg viewBox="0 0 360 160" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Towable 30ft LED light tower diagram" class="equip-svg">
  <rect width="360" height="160" rx="8" fill="#0F172A"/>
  <!-- Light cones -->
  <polygon points="154,32 42,136 140,136" fill="url(#beamLeft)" opacity="0.35"/>
  <polygon points="206,32 220,136 318,136" fill="url(#beamRight)" opacity="0.35"/>
  <defs>
    <linearGradient id="beamLeft" x1="154" y1="32" x2="90" y2="136" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F59E0B"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="beamRight" x1="206" y1="32" x2="270" y2="136" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F59E0B"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <path d="M0 138H360" stroke="#334155" stroke-width="2"/>
  <!-- Vertical mast -->
  <rect x="176" y="28" width="8" height="72" fill="#CBD5E1"/>
  <!-- 4x LED fixture crossbar -->
  <rect x="148" y="22" width="64" height="10" rx="2" fill="#F59E0B"/>
  <rect x="152" y="24" width="12" height="6" rx="1" fill="#FEF3C7"/>
  <rect x="167" y="24" width="11" height="6" rx="1" fill="#FEF3C7"/>
  <rect x="182" y="24" width="11" height="6" rx="1" fill="#FEF3C7"/>
  <rect x="196" y="24" width="12" height="6" rx="1" fill="#FEF3C7"/>
  <!-- Trailer enclosure & wheels -->
  <rect x="146" y="98" width="68" height="26" rx="3" fill="#1E293B" stroke="#E2E8F0" stroke-width="2.5"/>
  <line x1="214" y1="120" x2="246" y2="120" stroke="#94A3B8" stroke-width="3"/>
  <circle cx="164" cy="128" r="10" fill="#0F172A" stroke="#F59E0B" stroke-width="3"/>
  <circle cx="196" cy="128" r="10" fill="#0F172A" stroke="#F59E0B" stroke-width="3"/>
  <!-- Stabilizer jacks -->
  <line x1="138" y1="118" x2="138" y2="138" stroke="#94A3B8" stroke-width="2.5"/>
  <line x1="222" y1="118" x2="222" y2="138" stroke="#94A3B8" stroke-width="2.5"/>
  <text x="20" y="22" fill="#F59E0B" font-family="ui-monospace, monospace" font-size="11" font-weight="700">30' VERTICAL MAST · 4× LED</text>
</svg>`;
	}
}
