import rawFighters from './fighters.json';

const clean = (v) => (!v || v === '--' ? null : v);

// Deduplicate by name and normalise the scraped values once at load time.
const byName = new Map();
rawFighters.forEach((f) => {
  if (!f.fighter || byName.has(f.fighter)) return;
  byName.set(f.fighter, {
    name: f.fighter,
    record: clean(f.record),
    height: clean(f.height),
    weight: clean(f.weight) ? f.weight.replace('lbs.', ' lbs') : null,
    reach: clean(f.reach),
    stance: clean(f.stance) === 'OpenStance' ? 'Open Stance' : clean(f.stance),
    stats: {
      slpm: parseFloat(f.slpm) || 0,
      stracc: parseFloat(f.stracc) || 0,
      sapm: parseFloat(f.sapm) || 0,
      strdef: parseFloat(f.strdef) || 0,
      tdavg: parseFloat(f.tdavg) || 0,
      tdacc: parseFloat(f.tdacc) || 0,
      tddef: parseFloat(f.tddef) || 0,
      subavg: parseFloat(f.subavg) || 0,
    },
  });
});

export const fighters = Array.from(byName.values()).sort((a, b) => a.name.localeCompare(b.name));

// label, key, unit, max (for bar scaling), whether a lower value is better
export const statRows = [
  { label: 'Strikes landed / min', key: 'slpm', unit: '', max: 10 },
  { label: 'Striking accuracy', key: 'stracc', unit: '%', max: 100 },
  { label: 'Strikes absorbed / min', key: 'sapm', unit: '', max: 10, lowerIsBetter: true },
  { label: 'Striking defense', key: 'strdef', unit: '%', max: 100 },
  { label: 'Takedowns / 15 min', key: 'tdavg', unit: '', max: 8 },
  { label: 'Takedown accuracy', key: 'tdacc', unit: '%', max: 100 },
  { label: 'Takedown defense', key: 'tddef', unit: '%', max: 100 },
  { label: 'Submissions / 15 min', key: 'subavg', unit: '', max: 4 },
];

export const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
