import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const dataStr = fs.readFileSync(path.join(__dirname, 'data.json'), 'utf8');
const data = JSON.parse(dataStr);

// Embed Colven logo as base64 data URI if available
let out = html;
const logoPath = path.join(__dirname, '..', 'assets', 'colven-logo.png');
if (fs.existsSync(logoPath)) {
  const b64 = fs.readFileSync(logoPath).toString('base64');
  out = out.replace('src="../assets/colven-logo.png"', `src="data:image/png;base64,${b64}"`);
}

// Embed data.json directly inside <script id="embedded-kpi-data" type="application/json">
const embeddedTag = `  <script id="embedded-kpi-data" type="application/json">\n${dataStr.trim()}\n  </script>\n  <!-- Dashboard Logic`;
out = out.replace('  <!-- Dashboard Logic', embeddedTag);

const slug = (data.meta?.cierre_validado || 'Actual').replace(/\s+/g, '_').replace(/[^A-Za-z0-9_]/g, '');
const outName = `COLVEN_KPI_Dashboard_${slug}.html`;
const outPath = path.join(__dirname, outName);
fs.writeFileSync(outPath, out, 'utf8');
console.log(`Generated standalone dashboard: ${outPath}`);
