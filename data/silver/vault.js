// Xcel Silver: Vault
//
// Paraphrased from the USA Gymnastics Xcel Code of Points, Vault (revised Aug 2026):
// the vault rules chart, the Silver vault page, and the 2025-26 update on where the
// mat stack may go. Silver vaults go over a stack of mats placed sideways, not the
// vault table, so they have no element numbers in the book: the codes below are
// this app's own (S1, S2).

export const VAULT_SILVER = {
  event: 'vault',
  level: 'silver',
  levelName: 'Silver',
  title: 'Vault',
  tagline: 'Two vault options over a sideways mat stack. Both start from 10.0.',

  startValue: {
    standard: 10.0,
    alternativeBoard: 10.0,   // no penalty at Bronze and Silver
  },

  rules: [
    { id: 'options', text: 'Silver has two vaults to choose from, both over a stack of mats placed sideways: a front handspring, or a 1/4 to 1/2 turn on with a push off to your feet.' },
    { id: 'two-vaults', text: 'You may perform two vaults, and the higher score counts.' },
    { id: 'stack', text: 'The mat stack is 24 to 48 inches high (give or take an inch). It can sit on the floor, the runway, or the landing mat, with a landing mat of at least 6 x 12 ft x 4 in behind it.' },
    { id: 'feet-first', text: 'Not landing feet first is a 2.00 deduction (it includes the 0.50 fall), not a void vault as at higher levels.' },
    { id: 'on-stack', text: 'Ending up sitting, lying, or standing on the mat stack after passing through vertical costs 2.50.' },
    { id: 'void', text: 'More than a 1/4 twist after leaving the mats, or a vault not on the Silver list, is void (0).' },
    { id: 'board', text: 'An alternative springboard (tramp board) is allowed at Silver with no change to the start value.' },
    { id: 'warmup', text: 'At a meet, Silver gets 45 seconds of warm-up with two guaranteed warm-up vaults and one jump-off.' },
  ],

  requirements: [
    {
      id: 'allowed-vault',
      text: 'At least one Silver vault planned',
      check: ({ vault1, vault2 }) => Boolean(vault1 || vault2),
    },
    {
      id: 'second-vault',
      text: 'Second vault planned (optional, but it is a free second chance)',
      optional: true,
      check: ({ vault1, vault2 }) => Boolean(vault1 && vault2),
    },
  ],

  elements: [
    {
      code: 'S1', name: 'Front handspring over the mat stack', tier: 'option1', twist: false,
      desc: 'Run, punch the board, place your hands on the mat stack, and flip over it to land on your feet facing away from the stack.',
      tip: 'Vault 1 on the Silver chart. The same handspring shape Gold does over the table.',
    },
    {
      code: 'S2', name: '1/4 to 1/2 turn on, repulsion off', tier: 'option2', twist: true,
      desc: 'Turn a quarter to a half before your hands reach the mat stack, push off, and land on your feet facing the stack.',
      tip: 'Vault 2 on the Silver chart. Missing the turn, not passing through vertical, or not landing facing the stack each cost up to 0.30.',
    },
  ],

  tiers: {
    option1: { label: 'Vault 1', note: 'Handspring' },
    option2: { label: 'Vault 2', note: 'Turn on, push off' },
  },

  boardHelp: {
    summary: 'An alternative springboard is a vault board that bounces differently: instead of coil springs, it uses an air bladder or a small trampoline bed (often called a "tramp board").',
    points: [
      'It still has to be shaped like a vault board: no more than 15 in (38 cm) tall at the high end and 4 in (10 cm) at the low end.',
      'It must be made by a gymnastics equipment company. A stand-alone mini trampoline does not count.',
      'Bronze and Silver may use one with no penalty. Gold may use one with a 9.5 start value; at Platinum and up it voids the vault.',
      'Meets must provide a regular coil springboard, but not an alternative one. Ask your coach or the meet host before planning on it.',
    ],
  },
};
