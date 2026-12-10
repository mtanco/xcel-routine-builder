// Xcel Silver: Balance Beam
//
// Paraphrased from the USA Gymnastics Xcel Code of Points, Balance Beam (revised
// Aug 2026): the beam rules chart and Chapter 1 special requirements.
//
// The skill list is built from the Gold file. Silver may do any "A" skill and "B"
// dance skills (leaps, jumps, turns, waves), but no "B" acro. Shared skills keep
// their Gold ids, so Have / Learning / Goal marks carry over between levels.
// Skills marked `verify: true` are best guesses that still need checking in the book.
//
// Silver-specific fields:
//   halfTurn   a turn of at least 1/2 on one foot (Silver's turn requirement)
//   flight     an acro skill with flight (cannot fill Silver's non-flight acro requirement)
import { BEAM_GOLD } from '../gold/beam.js';

const DANCE_FAMILIES = new Set(['leap', 'turn', 'wave']);
const allowedAtSilver = (e) => e.value === 'A' || (e.value === 'B' && DANCE_FAMILIES.has(e.family));

const SILVER_TEXT = {
  '2.201': { desc: 'Split leap forward from one foot. 90° counts for the Silver split requirement; 135° or more makes it a B.' },
};

const fromGold = BEAM_GOLD.elements
  .filter(allowedAtSilver)
  .map((e) => {
    const out = { ...e, ...(SILVER_TEXT[e.id] || {}) };
    if (e.fullTurn) out.halfTurn = true;
    return out;
  });

const SILVER_EXTRAS = [
  { id: 'half-turn', name: '1/2 turn on one foot', value: 'A', family: 'turn', halfTurn: true, verify: true,
    desc: 'A half turn (180°) on the ball of one foot. The smallest turn that fills Silver\'s turn requirement.' },
  { id: 'jump-dis-straight', name: 'Straight jump dismount', value: 'A', family: 'dismount', dismount: true, verify: true,
    desc: 'Jump off the end of the beam with a stretched body and land on two feet. Simple jump dismounts are valued at Bronze and Silver only.' },
  { id: 'jump-dis-shape', name: 'Tuck, straddle, or pike jump dismount', value: 'A', family: 'dismount', dismount: true, verify: true,
    desc: 'Jump off the end of the beam in a tuck, straddle, or pike shape and land on two feet. Valued at Bronze and Silver only.' },
];

export const BEAM_SILVER = {
  event: 'beam',
  level: 'silver',
  levelName: 'Silver',
  title: 'Beam',
  tagline: 'Five A skills and four special requirements in a routine of up to 50 seconds.',

  scoring: {
    max: 10.0,
    vpNeeded: 5,
    vpEach: 0.10,
    srEach: 0.50,
    noDismount: 0.30,
    maxRepeats: 2,
  },

  // Silver needs a 90° split. Within 20° (70° or more) still counts, with a deduction.
  splitOptions: [
    { id: 'low', label: 'Under 70°', short: '<70°', value: 'A', splitOk: false,
      note: 'Too far from 90°: counts as an A, but not as the split leap or jump' },
    { id: 'mid', label: '70° to 89°', short: '70–89°', value: 'A', splitOk: true,
      note: 'Within 20° of 90°: counts for the split requirement as an A (up to 0.20 off for split)' },
    { id: 'full', label: '90° to 134°', short: '90–134°', value: 'A', splitOk: true,
      note: 'Meets the Silver split as an A' },
    { id: 'high', label: '135° or more', short: '135°+', value: 'B', splitOk: true,
      note: '135° or more earns the B value, which Silver may use for dance skills' },
  ],
  defaultSplit: 'full',

  rules: [
    { id: 'vp', text: 'You need at least 5 value parts. Any A skill counts, and so do B dance skills (leaps, jumps, turns). Each missing one takes 0.10 off your start value.' },
    { id: 'sr', text: 'There are 4 special requirements worth 0.50 each (see the checklist).' },
    { id: 'restricted', text: 'Not allowed at Silver (0.50 off each time, and no credit): B acro skills and any C or harder skill. A restricted dismount also costs 0.30 for no dismount.' },
    { id: 'split', text: 'Silver\'s leap or jump needs a 90° cross or side split. Within 20° (70° or more) still counts, with up to 0.20 off.' },
    { id: 'acro', text: 'The acro skill must have no flight, and must start and finish on the beam, so acro mounts and dismounts do not count toward it.' },
    { id: 'handstand', text: 'A handstand valued as an A needs no hold.' },
    { id: 'jump-dismount', text: 'Simple jump dismounts are valued at Bronze and Silver, so a jump off the end of the beam can be your dismount.' },
    { id: 'repeat', text: 'Any skill can earn credit twice, as long as the second time comes before or after a different skill. A third time, or a repeat in the exact same connection, earns nothing and cannot fill a requirement.' },
    { id: 'turns', text: 'Turns of different amounts (1/2, full, 1 1/2) count as different skills. A turn is finished when your heel drops.' },
    { id: 'timing', text: 'Routine time limit is 50 seconds (no minimum), with a warning at 40 seconds and 45 seconds of warm-up. After a fall you have 45 seconds from standing up to get back on.' },
  ],

  families: {
    ...BEAM_GOLD.families,
    mount: { label: 'Mounts', note: 'Value parts only' },
    leap: { label: 'Leaps, jumps, and hops', note: 'One needs a 90° split for the dance requirement' },
    turn: { label: 'Turns', note: 'Silver needs at least a 1/2 turn on one foot' },
    acro: { label: 'Acro', note: 'A skills only; one without flight fills the acro requirement' },
    dismount: { label: 'Dismounts', note: 'Required; simple jump dismounts count at Silver' },
  },

  // Grouped by family (the sort is stable): the half turn leads the turns, jump dismounts close the list.
  elements: [SILVER_EXTRAS[0], ...fromGold, SILVER_EXTRAS[1], SILVER_EXTRAS[2]]
    .sort((a, b) => Object.keys(BEAM_GOLD.families).indexOf(a.family) - Object.keys(BEAM_GOLD.families).indexOf(b.family)),
};
