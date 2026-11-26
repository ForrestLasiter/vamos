'use strict';
// WCAG contrast check for the theme colors in src/styles.css. Text needs 4.5:1, UI borders 3:1.
const L = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.substr(i, 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const T = 4.5, U = 3;
const mix = (hex, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.substr(i, 2), 16) * k).toString(16).padStart(2, '0')).join('');
const checks = [
  ['text on panel', '#f1f5f9', '#131b2e', T], ['text on panel3', '#f1f5f9', '#22304f', T], ['muted on panel', '#b6c2d4', '#131b2e', T],
  ['muted on panel2', '#b6c2d4', '#1b2640', T], ['muted on panel3', '#b6c2d4', '#22304f', T], ['muted on bg', '#b6c2d4', '#0b1120', T],
  ['accent text on panel', '#fbbf24', '#131b2e', T], ['accent text on panel2', '#fbbf24', '#1b2640', T],
  ['ink on primary (light end)', '#1c1917', '#fcd34d', T], ['ink on primary (dark end)', '#1c1917', '#f59e0b', T],
  ['good title on good-bg', '#4ade80', '#10301c', T], ['text on good-bg', '#f1f5f9', '#10301c', T],
  ['bad title on bad-bg', '#fca5a5', '#3a1618', T], ['text on bad-bg', '#f1f5f9', '#3a1618', T],
  ['text on selected option', '#f1f5f9', '#1d3557', T], ['focus ring on bg', '#93c5fd', '#0b1120', U], ['focus ring on panel', '#93c5fd', '#131b2e', U],
  ['control border vs panel', '#64748b', '#131b2e', U], ['control border vs bg', '#64748b', '#0b1120', U],
  ['done node ink on unit color (darkest: #818cf8)', '#0b1120', '#818cf8', T], ['done node ink on #fb7185', '#0b1120', '#fb7185', T],
  ['empty star on panel2', '#7a879e', '#1b2640', U], ['empty star on panel', '#7a879e', '#131b2e', U],
  ...['#fbbf24', '#fb7185', '#34d399', '#38bdf8', '#a78bfa', '#fb923c', '#f472b6', '#2dd4bf', '#818cf8', '#a3e635', '#c084fc']
    .map((c) => [`unit color ${c} as text on panel`, c, '#131b2e', T]),
  // Light theme
  ['L text on panel', '#1f1a14', '#ffffff', T], ['L text on bg', '#1f1a14', '#f6f0e4', T], ['L muted on panel', '#574f43', '#ffffff', T],
  ['L muted on panel2', '#574f43', '#fbf7f0', T], ['L muted on panel3', '#574f43', '#f1e9da', T], ['L muted on bg', '#574f43', '#f6f0e4', T],
  ['L accent text on panel', '#924a06', '#ffffff', T], ['L accent text on panel2', '#924a06', '#fbf7f0', T], ['L accent text on panel3', '#924a06', '#f1e9da', T],
  ['L good on good-bg', '#166534', '#dcfce7', T], ['L text on good-bg', '#1f1a14', '#dcfce7', T], ['L bad on bad-bg', '#b91c1c', '#fee2e2', T],
  ['L text on selected', '#1f1a14', '#dbeafe', T], ['L focus on panel', '#1d4ed8', '#ffffff', U], ['L focus on bg', '#1d4ed8', '#f6f0e4', U],
  ['L control border vs panel', '#7d766a', '#ffffff', U], ['L control border vs panel2', '#7d766a', '#fbf7f0', U], ['L control border vs bg', '#7d766a', '#f6f0e4', U],
  ['L star on panel2', '#c26206', '#fbf7f0', U], ['L empty star on panel2', '#8c8478', '#fbf7f0', U], ['L good chip on panel', '#166534', '#ffffff', T],
  ...['#fbbf24', '#fb7185', '#34d399', '#38bdf8', '#a78bfa', '#fb923c', '#f472b6', '#2dd4bf', '#818cf8', '#a3e635', '#c084fc']
    .map((c) => [`L unit color ${c} darkened 48% as text on panel`, mix(c, 0.48), '#ffffff', T]),
];
let bad = 0;
for (const [name, fg, bg, need] of checks) {
  const r = ratio(fg, bg); const ok = r >= need;
  if (!ok) bad++;
  console.log(`${ok ? '  ok' : '  ✗ '} ${r.toFixed(2).padStart(5)}  ${name}${need ? '' : ' (decorative)'}`);
}
if (bad) { console.log(`${bad} failing`); process.exit(1); } else console.log('contrast OK');
