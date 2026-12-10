// Registry of Xcel levels. Each level supplies one data file per event.
// A level only shows in the header dropdown once all four of its events exist.
import { VAULT_GOLD } from './gold/vault.js';
import { BARS_GOLD } from './gold/bars.js';
import { BEAM_GOLD } from './gold/beam.js';
import { FLOOR_GOLD } from './gold/floor.js';
import { VAULT_SILVER } from './silver/vault.js';
import { BARS_SILVER } from './silver/bars.js';
import { BEAM_SILVER } from './silver/beam.js';
import { FLOOR_SILVER } from './silver/floor.js';

// Listed in the dropdown in this order (lowest level first).
export const LEVELS = [
  { id: 'silver', name: 'Silver', data: { vault: VAULT_SILVER, bars: BARS_SILVER, beam: BEAM_SILVER, floor: FLOOR_SILVER } },
  { id: 'gold', name: 'Gold', data: { vault: VAULT_GOLD, bars: BARS_GOLD, beam: BEAM_GOLD, floor: FLOOR_GOLD } },
];

export const findLevel = (id) => LEVELS.find((l) => l.id === id) || LEVELS.find((l) => l.id === 'gold');
