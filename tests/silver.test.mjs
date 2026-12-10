import { test } from 'node:test';
import assert from 'node:assert/strict';

import { VAULT_SILVER as V } from '../data/silver/vault.js';
import { BARS_SILVER as UB } from '../data/silver/bars.js';
import { BEAM_SILVER as BB } from '../data/silver/beam.js';
import { FLOOR_SILVER as FX } from '../data/silver/floor.js';
import { BARS_GOLD } from '../data/gold/bars.js';
import { LEVELS, findLevel } from '../data/levels.js';
import * as vault from '../js/logic/vault.js';
import * as bars from '../js/logic/bars.js';
import * as beam from '../js/logic/beam.js';
import * as floor from '../js/logic/floor.js';

let n = 0;
const e = (id, extra = {}) => ({ uid: `u${n += 1}`, id, ...extra });
const met = (reqs) => Object.fromEntries(reqs.map((r) => [r.id, r.met]));

test('levels: Silver and Gold registered, Silver first, unknown falls back to Gold', () => {
  assert.deepEqual(LEVELS.map((l) => l.id), ['silver', 'gold']);
  assert.equal(findLevel('diamond').id, 'gold');
  LEVELS.forEach((l) => ['vault', 'bars', 'beam', 'floor'].forEach((ev) => {
    assert.equal(l.data[ev].level, l.id, `${l.id} ${ev}`);
    assert.equal(l.data[ev].levelName, l.name);
  }));
});

test('silver data: unique ids, families exist, no Gold-only wording, no restricted values', () => {
  for (const D of [UB, BB, FX]) {
    const ids = D.elements.map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length, `${D.event} ids unique`);
    D.elements.forEach((x) => {
      assert.ok(D.families[x.family], `${D.event} ${x.id} family`);
      assert.ok(!/Gold(?! only)/.test(`${x.desc} ${x.tip || ''}`.replace(/Silver and Gold|Silver\/Gold|Gold may use/g, '')), `${D.event} ${x.id} mentions Gold: ${x.desc}`);
      assert.ok(['A', 'B'].includes(x.value));
    });
    D.rules.forEach((r) => assert.ok(!/at Gold/.test(r.text), `${D.event} rule ${r.id}`));
  }
  assert.ok(UB.elements.every((x) => x.value === 'A'), 'bars: A only');
  assert.ok(!UB.elements.some((x) => /flyaway|salto/i.test(x.name)), 'bars: no salto dismounts');
  assert.ok(BB.elements.every((x) => x.value === 'A' || !x.acro), 'beam: no B acro');
  assert.ok(FX.elements.every((x) => x.value === 'A' || ['dance', 'turn'].includes(x.family)), 'floor: no B acro');
});

test('silver skills keep Gold ids so statuses carry over', () => {
  const gold = new Set(BARS_GOLD.elements.map((x) => x.id));
  assert.ok(gold.has('7.101') && UB.elements.some((x) => x.id === '7.101'));
  assert.equal(UB.elements.find((x) => x.id === '2.001').name, 'Cast');
});

test('silver vault: two options, alternative board costs nothing', () => {
  assert.deepEqual(V.elements.map((x) => x.code), ['S1', 'S2']);
  assert.equal(vault.startValue(V, 'alternative'), 10);
  assert.equal(vault.meetsRequired(V, { vault1: 'S1', vault2: null, board: 'alternative' }), true);
  assert.equal(vault.meetsRequired(V, { vault1: null, vault2: null }), false);
});

test('silver bars: mount, cast, circle, low bar dismount reaches 10.0 with 5 A', () => {
  const r = [e('1.003a', { bar: 'low' }), e('2.001', { bar: 'low' }), e('7.101', { bar: 'low' }), e('2.001', { bar: 'low' }), e('8.008', { bar: 'low' })];
  assert.deepEqual(met(bars.checkRequirements(UB, r)), { mount: true, cast: true, 'circle-1': true, dismount: true });
  assert.equal(bars.startValue(UB, r).value, 10);
});

test('silver bars: cast exceptions do not fill the cast requirement; missing pieces cost the right amount', () => {
  const r = [e('1.002', { bar: 'low' }), e('2.102', { bar: 'low' }), e('7.101', { bar: 'low' })];
  const sv = bars.startValue(UB, r);
  assert.equal(met(sv.reqs).cast, false);
  // 3 VP (2 missing = 0.20), cast + dismount missing (1.00), no dismount (0.30)
  assert.equal(sv.value, 8.5);
});

test('silver beam: 1/2 turn, 90° split jump, cartwheel, jump dismount reaches 10.0', () => {
  const r = [e('m-other'), e('half-turn'), e('2.201j'), e('7.103'), e('jump-dis-straight')];
  assert.deepEqual(met(beam.checkRequirements(BB, r)), { turn: true, dance: true, acro: true, dismount: true });
  assert.equal(beam.startValue(BB, r).value, 10);
});

test('silver beam: split under 70° does not fill the dance requirement; 135° is a B', () => {
  assert.equal(met(beam.checkRequirements(BB, [e('2.201', { split: 'low' })])).dance, false);
  assert.equal(met(beam.checkRequirements(BB, [e('2.201', { split: 'mid' })])).dance, true);
  assert.equal(beam.entryValue(BB, e('2.201', { split: 'high' })), 'B');
  assert.equal(beam.entryValue(BB, e('2.201')), 'A');
});

test('silver floor: round-off back handspring, round-off alone, dance passage, full turn reaches 10.0', () => {
  const r = [
    e('5.105'), e('5.106', { connected: true }),
    e('1.101l'), e('1.115', { connected: true }),
    e('2.101'),
    e('5.105'),
  ];
  assert.deepEqual(met(floor.checkRequirements(FX, r)), { pass1: true, pass2: true, dance: true, turn: true });
  assert.equal(floor.startValue(FX, r).value, 10);
});

test('silver floor: round-off rebound backward roll counts as a connected pass; a dive roll alone is not flight', () => {
  assert.equal(met(floor.checkRequirements(FX, [e('5.105'), e('4.102', { connected: true })])).pass1, true);
  assert.equal(met(floor.checkRequirements(FX, [e('4.101'), e('4.102', { connected: true })])).pass1, false);
  // Two connected non-flight acro can be the second pass.
  const two = [e('5.105'), e('5.106', { connected: true }), e('4.101'), e('5.104', { connected: true })];
  assert.equal(met(floor.checkRequirements(FX, two)).pass2, true);
});

test('silver floor: only one salto or aerial earns credit', () => {
  const vp = floor.valueParts(FX, [e('8.101t'), e('6.101')]);
  assert.deepEqual(vp.entries.map((x) => x.earns), [true, false]);
});

test('gold is unchanged: no salto limit, Gold requirement ids', () => {
  assert.deepEqual(bars.checkRequirements(BARS_GOLD, []).map((r) => r.id), ['clear-support', 'circle-1', 'circle-2', 'dismount']);
});
