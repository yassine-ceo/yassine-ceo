import fs from 'node:fs';
import path from 'node:path';

const parts = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Casablanca',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
}).formatToParts(new Date());

const hh = parts.find((p) => p.type === 'hour')?.value || '00';
const mm = parts.find((p) => p.type === 'minute')?.value || '00';

for (const file of ['assets/lofi-room-dark.svg', 'assets/lofi-room-light.svg']) {
  const full = path.resolve(file);
  if (!fs.existsSync(full)) continue;
  const raw = fs.readFileSync(full, 'utf8');
  const next = raw
    .replace(/(<tspan id="clock-hh">)[^<]*(<\/tspan>)/, `$1${hh}$2`)
    .replace(/(<tspan id="clock-mm">)[^<]*(<\/tspan>)/, `$1${mm}$2`);
  if (next !== raw) {
    fs.writeFileSync(full, next, 'utf8');
  }
}
