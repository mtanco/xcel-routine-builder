// Xcel Silver: Floor Exercise
//
// Paraphrased from the USA Gymnastics Xcel Code of Points, Floor Exercise (revised
// Aug 2026): the floor rules chart, Chapter 1 special requirements, and the
// Bronze/Silver connection note. The 45-second time limit is from the 2025-26
// update, which set it for the 2026-27 season.
//
// The skill list is built from the Gold file. Silver may do any "A" skill and "B"
// dance skills (leaps, jumps, hops, turns), but no "B" acro, and only one salto or
// aerial per routine. Shared skills keep their Gold ids, so Have / Learning / Goal
// marks carry over between levels.
import { FLOOR_GOLD } from '../gold/floor.js';

const DANCE_FAMILIES = new Set(['dance', 'turn']);
const allowedAtSilver = (e) => e.value === 'A' || (e.value === 'B' && DANCE_FAMILIES.has(e.family));

const SILVER_TEXT = {
  '6.101': { desc: 'Salto forward tucked. Silver may do one salto or aerial per routine.' },
};

export const FLOOR_SILVER = {
  event: 'floor',
  level: 'silver',
  levelName: 'Silver',
  title: 'Floor',
  tagline: 'Two acro passes, a dance passage, and a full turn, in a routine of up to 45 seconds.',

  scoring: {
    max: 10.0,
    vpNeeded: 5,
    vpEach: 0.10,
    srEach: 0.50,
    maxRepeats: 2,
    maxSaltos: 1,         // only one salto or aerial per routine earns credit
  },

  splitOptions: [
    { id: 'low', label: 'Under 70°', short: '<70°', splitOk: false, high: false,
      note: 'Too far from 90°: counts as an A, but not as your split leap' },
    { id: 'mid', label: '70° to 89°', short: '70–89°', splitOk: true, high: false,
      note: 'Within 20° of 90°: counts for the split requirement as an A (up to 0.20 off for split)' },
    { id: 'full', label: '90° to 134°', short: '90–134°', splitOk: true, high: false,
      note: 'Meets the Silver split as an A' },
    { id: 'high', label: '135° or more', short: '135°+', splitOk: true, high: true,
      note: '135° or more earns the skill\'s full value (B dance skills are allowed at Silver)' },
  ],
  defaultSplit: 'full',

  rules: [
    { id: 'vp', text: 'You need at least 5 value parts. Any A skill counts, and so do B dance skills (leaps, jumps, hops, turns). Each missing one takes 0.10 off your start value.' },
    { id: 'sr', text: 'There are 4 special requirements worth 0.50 each (see the checklist). Your first and second acro passes have to be different passes.' },
    { id: 'restricted', text: 'Not allowed at Silver (0.50 off each time, and no credit): B acro skills, any C or harder skill, and more than one salto or aerial in a routine.' },
    { id: 'pass1', text: 'The first acro pass needs at least two acro skills connected directly, and one of them has to have flight (round-off, back handspring, front handspring, aerial, or salto).' },
    { id: 'pass2', text: 'The second acro pass can be two more directly connected acro skills (flight not needed), or a single flight skill by itself.' },
    { id: 'rebound', text: 'At Bronze and Silver, a round-off, rebound, backward roll counts as a connected acro pass.' },
    { id: 'hand-flight', text: 'Flight skills with hands on the floor (round-off, back handspring, front handspring) earn credit every time.' },
    { id: 'flight', text: 'A dive roll does not count as flight.' },
    { id: 'dance', text: 'The dance passage needs two different leaps, jumps, or hops, connected directly or with steps, runs, or chassés in between. An acro skill in the middle breaks it. One of the two has to be a leap (one-foot take-off) with a 90° split.' },
    { id: 'split', text: 'Within 20° of 90° (70° or more) still counts, with up to 0.20 off.' },
    { id: 'turns', text: 'If a full turn is short by 90° or more, it only gets credit for the turn actually done. A turn is finished when your heel drops.' },
    { id: 'timing', text: 'Routine time limit is 45 seconds with no minimum. Going over is 0.10.' },
  ],

  families: {
    ...FLOOR_GOLD.families,
    turn: { label: 'Turns', note: 'Silver needs at least a full turn on one foot' },
    flight: { label: 'Flight with hands', note: 'Earn credit every time; one by itself can be your second pass' },
    salto: { label: 'Aerials and saltos', note: 'Only one per routine at Silver' },
  },

  elements: FLOOR_GOLD.elements
    .filter(allowedAtSilver)
    .map((e) => ({ ...e, ...(SILVER_TEXT[e.id] || {}) })),
};
