// App state + persistence. Everything lives in this browser's localStorage.
// No accounts, no server: use Export / Import or a share link to move your plan around.

const KEY = 'xcel-routine-builder:v1';
const VERSION = 3;

/** Levels a plan can be for. The first one is the default for new and older saves. */
export const LEVEL_IDS = ['gold', 'silver'];
export const DEFAULT_LEVEL = 'gold';
export const normalizeLevel = (v) => (LEVEL_IDS.includes(v) ? v : DEFAULT_LEVEL);

export const SKILL_STATUSES = [
  { id: 'have', label: 'Have it', short: 'Have' },
  { id: 'learning', label: 'Learning', short: 'Learning' },
  { id: 'goal', label: 'Goal', short: 'Goal' },
  // Hidden from the default skill list and the "Add a skill" dropdowns.
  { id: 'uninterested', label: 'Uninterested', short: 'Uninterested' },
];

export const uid = () => Math.random().toString(36).slice(2, 9);

export function emptyEvents() {
  return {
    vault: { vault1: null, vault2: null, board: 'standard' },
    bars: { routine: [] },
    beam: { routine: [] },
    floor: { routine: [] },
  };
}

export function newPlan() {
  return { events: emptyEvents() };
}

export function newPlans() {
  return Object.fromEntries(LEVEL_IDS.map((l) => [l, newPlan()]));
}

export function defaultState() {
  return { version: VERSION, level: DEFAULT_LEVEL, plans: newPlans(), skills: {} };
}

/** Clean up one plan's events so older or hand-edited data still loads. */
function normalizePlan(p) {
  const events = { ...emptyEvents(), ...(p?.events || {}) };
  const { vault1, vault2, board } = { ...emptyEvents().vault, ...(events.vault || {}) };
  events.vault = { vault1, vault2, board };
  const routine = Array.isArray(events.bars?.routine) ? events.bars.routine : [];
  events.bars = {
    routine: routine
      .filter((e) => e && typeof e.id === 'string')
      .map((e) => ({ uid: e.uid || uid(), id: e.id, bar: e.bar === 'high' ? 'high' : 'low', connected: Boolean(e.connected) })),
  };
  const beam = Array.isArray(events.beam?.routine) ? events.beam.routine : [];
  events.beam = {
    routine: beam
      .filter((e) => e && typeof e.id === 'string')
      .map((e) => {
        const out = { uid: e.uid || uid(), id: e.id };
        if (['low', 'mid', 'high'].includes(e.split)) out.split = e.split;
        return out;
      }),
  };
  const floor = Array.isArray(events.floor?.routine) ? events.floor.routine : [];
  events.floor = {
    routine: floor
      .filter((e) => e && typeof e.id === 'string')
      .map((e) => {
        const out = { uid: e.uid || uid(), id: e.id, connected: Boolean(e.connected) };
        if (['low', 'mid', 'high'].includes(e.split)) out.split = e.split;
        return out;
      }),
  };
  return { events };
}

/**
 * Fill in anything missing. Each level keeps its own routines; skill statuses are shared.
 * Older saves had one Gold plan (`plan`), or a list of plans (keep the one that was open).
 */
export function normalize(raw) {
  if (!raw || typeof raw !== 'object') return defaultState();
  const plans = newPlans();
  if (raw.plans && typeof raw.plans === 'object' && !Array.isArray(raw.plans)) {
    LEVEL_IDS.forEach((l) => { if (raw.plans[l]) plans[l] = normalizePlan(raw.plans[l]); });
  } else {
    let source = raw.plan;
    if (!source && Array.isArray(raw.plans) && raw.plans.length) {
      source = raw.plans.find((p) => p && p.id === raw.activePlanId) || raw.plans[0];
    }
    if (source) plans.gold = normalizePlan(source);
  }
  return { version: VERSION, level: normalizeLevel(raw.level), plans, skills: { ...(raw.skills || {}) } };
}

export function load() {
  try {
    const txt = localStorage.getItem(KEY);
    return normalize(txt ? JSON.parse(txt) : null);
  } catch {
    return defaultState();
  }
}

export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function activePlan(state) {
  return state.plans[state.level];
}

export function skillKey(event, code) {
  return `${event}:${code}`;
}

// ---- Share links: one plan, encoded into the URL hash ----

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(s) {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function encodePlan(plan, level = DEFAULT_LEVEL) {
  return toBase64Url(JSON.stringify({ level, events: plan.events }));
}

/** Returns { level, plan } or null. Links made before levels existed are Gold. */
export function decodePlan(s) {
  try {
    const p = JSON.parse(fromBase64Url(s));
    if (!p || typeof p !== 'object' || !p.events) return null;
    return { level: normalizeLevel(p.level), plan: normalizePlan(p) };
  } catch {
    return null;
  }
}
