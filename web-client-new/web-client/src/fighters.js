import rawFighters from './fighters.json';

const clean = (v) => (!v || v === '--' ? null : v);

// "26-1-0(1NC)" -> { wins, losses, draws, total }
const parseRecord = (record) => {
  const m = /^(\d+)-(\d+)-(\d+)/.exec(record || '');
  if (!m) return { wins: 0, losses: 0, draws: 0, total: 0 };
  const [wins, losses, draws] = m.slice(1).map(Number);
  return { wins, losses, draws, total: wins + losses + draws };
};

// Deduplicate by name and normalise the scraped values once at load time.
const byName = new Map();
rawFighters.forEach((f) => {
  if (!f.fighter || byName.has(f.fighter)) return;
  const record = clean(f.record);
  byName.set(f.fighter, {
    name: f.fighter,
    record,
    recordParts: parseRecord(record),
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

// label, key, unit, max (for bar scaling), group, whether a lower value is better
export const statRows = [
  { label: 'Strikes landed / min', key: 'slpm', unit: '', max: 10, group: 'striking' },
  { label: 'Striking accuracy', key: 'stracc', unit: '%', max: 100, group: 'striking' },
  { label: 'Strikes absorbed / min', key: 'sapm', unit: '', max: 10, group: 'striking', lowerIsBetter: true },
  { label: 'Striking defense', key: 'strdef', unit: '%', max: 100, group: 'striking' },
  { label: 'Takedowns / 15 min', key: 'tdavg', unit: '', max: 8, group: 'grappling' },
  { label: 'Takedown accuracy', key: 'tdacc', unit: '%', max: 100, group: 'grappling' },
  { label: 'Takedown defense', key: 'tddef', unit: '%', max: 100, group: 'grappling' },
  { label: 'Submissions / 15 min', key: 'subavg', unit: '', max: 4, group: 'grappling' },
];

export const statGroups = [
  { id: 'striking', label: 'Striking' },
  { id: 'grappling', label: 'Grappling' },
];

// Short, data-derived descriptors shown under a fighter's name. At most three.
export const fighterTags = (f) => {
  const tags = [];
  const r = f.recordParts;
  const s = f.stats;
  if (r.losses === 0 && r.wins >= 5) tags.push({ label: 'Undefeated', icon: 'shield', tone: 'gold' });
  if (r.total >= 30) tags.push({ label: 'Veteran', icon: 'medal' });
  if (s.slpm >= 4.5) tags.push({ label: 'Volume striker', icon: 'strike' });
  if (s.tdavg >= 2.5) tags.push({ label: 'Grappler', icon: 'grapple' });
  if (s.subavg >= 1) tags.push({ label: 'Sub threat', icon: 'sub' });
  if (s.slpm > 0 && s.strdef >= 60 && s.tddef >= 75) tags.push({ label: 'Iron defense', icon: 'defense' });
  return tags.slice(0, 3);
};

export const isUndefeated = (f) => f.recordParts.losses === 0 && f.recordParts.wins >= 5;

// Two fighters with real stats, in the same weight where possible.
export const randomMatchup = () => {
  const pool = fighters.filter((f) => f.weight && f.stats.slpm > 0 && f.recordParts.total >= 5);
  const a = pool[Math.floor(Math.random() * pool.length)];
  const sameWeight = pool.filter((f) => f.weight === a.weight && f.name !== a.name);
  const bPool = sameWeight.length ? sameWeight : pool.filter((f) => f.name !== a.name);
  const b = bPool[Math.floor(Math.random() * bPool.length)];
  return [a, b];
};

export const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
