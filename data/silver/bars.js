// Xcel Silver: Uneven Bars
//
// Rules and requirements are paraphrased from the USA Gymnastics Xcel Code of
// Points (Uneven Bars, revised Aug 2026): the bars rules chart, Chapter 1 special
// requirements, and the division notes on the mount and dismount element pages.
//
// Silver shares most skills with Gold, so the skill list is built from the Gold
// file: every Gold "A" skill that Silver may also do, plus the dismounts that are
// only valued at Bronze and Silver (or Silver only). Shared skills keep their Gold
// ids, so Have / Learning / Goal marks carry over between levels.
//
// Silver-specific fields:
//   castSR     a cast that can fill the cast special requirement (cast exceptions cannot)
import { BARS_GOLD } from '../gold/bars.js';

// Gold skills Silver cannot do: anything above "A", and salto dismounts.
const NOT_AT_SILVER = new Set(['fly-tuck', 'fly-layout', '8.010']);

// Gold descriptions that talk about Gold's own rules, reworded for Silver.
const SILVER_TEXT = {
  '2.001': {
    name: 'Cast',
    desc: 'From front support, push your hips away from the bar. Silver needs the cast to reach at least 45° below horizontal; within 10° short still gets credit with a 0.10 deduction.',
    tip: 'The usual way to check off the cast requirement.',
  },
  '1.003b': { desc: 'Pullover straight onto the high bar to start your routine. Valued at Silver and Gold only.' },
  '7.005': { desc: 'From a full swing on the high bar, pull over to front support. Counts as a circling skill at Silver and Gold.' },
  '6.104': { desc: 'From front support, cast to a straddle and circle backward with your legs outside your hands, finishing in support.' },
  '7.003': { desc: 'A basket swing with one leg hooked between your hands.' },
};

const fromGold = BARS_GOLD.elements
  .filter((e) => e.value === 'A' && !NOT_AT_SILVER.has(e.id))
  .map((e) => {
    const out = { ...e, ...(SILVER_TEXT[e.id] || {}) };
    delete out.clearSupport; // Silver has no clear support requirement
    if (e.id === '2.001') out.castSR = true;
    return out;
  });

// Dismounts valued only at Bronze/Silver or Silver (Group 8 division notes).
const SILVER_DISMOUNTS = [
  { id: '8.004', code: '8.004', name: 'Jump off forward to a stand', value: 'A', family: 'dismount', bar: 'low', dismount: true,
    desc: 'From a squat, straddle, or stoop on the low bar, jump forward with a stretched body and land on your feet. Valued at Bronze and Silver only.' },
  { id: '8.006', code: '8.006', name: 'Underswing or sole circle to a stand, low bar', value: 'A', family: 'dismount', bar: 'low', dismount: true,
    desc: 'From the low bar, underswing (toe-on or clear) to land on your feet, or from a squat, straddle, or stoop on, sole circle down to a stand. Valued at Bronze and Silver only.' },
  { id: '8.003', code: '8.003', name: '3/4 back seat circle dismount, low bar', value: 'A', family: 'dismount', bar: 'low', dismount: true,
    desc: 'A back seat circle (piked, straddled, or stretched) on the low bar that goes 3/4 of the way around, then releases to land on your feet. Silver only.' },
  { id: '8.008', code: '8.008', name: '3/4 sole circle dismount, low bar', value: 'A', family: 'dismount', bar: 'low', dismount: true,
    desc: 'A sole circle backward (tucked, piked, or straddled) on the low bar that goes 3/4 of the way around (270°), then releases to land on your feet. Silver only.' },
];

export const BARS_SILVER = {
  event: 'bars',
  level: 'silver',
  levelName: 'Silver',
  title: 'Bars',
  tagline: 'Five A skills and four special requirements: mount, cast, circling skill, and dismount.',

  scoring: {
    max: 10.0,
    vpNeeded: 5,          // "A" value parts
    vpEach: 0.10,
    srEach: 0.50,
    noDismount: 0.30,
    maxRepeats: 2,
  },

  rules: [
    { id: 'vp', text: 'You need at least 5 value parts, and only A skills count at Silver. Each missing one takes 0.10 off your start value.' },
    { id: 'sr', text: 'There are 4 special requirements worth 0.50 each (see the checklist). The cast and the circling skill cannot be part of the mount or dismount.' },
    { id: 'restricted', text: 'Not allowed at Silver (0.50 off each time): any B or harder skill, giants on either bar, and salto dismounts such as flyaways.' },
    { id: 'cast', text: 'Silver\'s cast needs to reach at least 45° below horizontal. A cast within 10° of that still counts, with 0.10 off.' },
    { id: 'cast-exceptions', text: 'Cast squat, stoop, or straddle on, and cast shoot-through, each earn one A but cannot fill the cast requirement.' },
    { id: 'dismount', text: 'Your dismount can be from either bar, as long as it is not a salto. Some low bar dismounts are only valued at Bronze and Silver.' },
    { id: 'repeat', text: 'Any skill can earn credit twice, as long as the second time comes before or after a different skill. A third time, or a repeat in the exact same connection, earns nothing (and cannot fill a requirement).' },
    { id: 'taps', text: 'Tap swings and underswing-counterswings count as the same skill, so the same two-time limit applies. No extra swing deduction at Silver.' },
    { id: 'falls', text: 'A fall is 0.50. You have 45 seconds from standing up to get back on the bar.' },
    { id: 'warmup', text: 'You get 45 seconds of warm-up on bars at a meet.' },
  ],

  families: {
    ...BARS_GOLD.families,
    mount: { label: 'Mounts', note: 'Any mount fills the mount requirement' },
    cast: { label: 'Casts', note: 'Push hips away from the bar; 45° below horizontal at Silver' },
    dismount: { label: 'Dismounts', note: 'From either bar, no saltos' },
  },

  elements: [...fromGold, ...SILVER_DISMOUNTS],
  renamed: BARS_GOLD.renamed,
};
