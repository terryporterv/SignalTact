import { randomChoice } from './utils.js';

export const promptBank = [
  {
    scenario: 'Late-night studio jam',
    vibe: 'keep it warm and hushed to match the hours'
  },
  {
    scenario: 'Weekend hack cafe',
    vibe: 'coffee steam and earbuds give it a cozy, pragmatic feel'
  },
  {
    scenario: 'Commuter myth busting',
    vibe: 'use transit signals to tell a humble bot story'
  },
  {
    scenario: 'Forest field notes',
    vibe: 'let tactile moss and incidental signals guide the log'
  }
];

export function selectPrompt() {
  return randomChoice(promptBank);
}
