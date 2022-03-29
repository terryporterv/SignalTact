import { themeSets } from '../data/themes.js';
import { projectArcs } from '../data/arcs.js';
import { randomChoice } from './utils.js';
import { selectPrompt } from './promptBank.js';

const projectTypes = [
  'tooling sketch',
  'bot pilot',
  'trading draft',
  'ai companion',
  'learning aid',
  'sensor script'
];

const mediums = ['web', 'mobile', 'desktop', 'console', 'embedded', 'wearable'];
const focuses = ['tactile audio', 'gesture tuning', 'signal chains', 'ambient sensing', 'kinesthetic feedback'];
const tones = ['warm', 'curious', 'pragmatic', 'playful', 'experimental'];

export function buildIdea() {
  const medium = randomChoice(mediums);
  const focus = randomChoice(focuses);
  const tone = randomChoice(tones);
  const projectType = randomChoice(projectTypes);
  const theme = randomChoice(themeSets);
  const prompt = selectPrompt();
  const arc = randomChoice(projectArcs);
  return {
    title: `SignalTact ${projectType} for ${medium}`,
    focus: `Blend ${focus} into a ${medium} surface with tactile notes and quiet sensors`,
    hook: `${tone.charAt(0).toUpperCase() + tone.slice(1)} signal motifs keep the story believable. ${theme.note}`,
    tone,
    theme: theme.name,
    prompt: prompt.scenario,
    vibe: prompt.vibe,
    arc: arc.stage,
    arcNote: arc.pulse
  };
}

export function formatIdea(idea) {
  const titleUnderline = '-'.repeat(idea.title.length);
  return `\n${idea.title}\n${titleUnderline}\nTheme: ${idea.theme}\nArc: ${idea.arc}\nArc notes: ${idea.arcNote}\nPrompt: ${idea.prompt}\nVibe: ${idea.vibe}\nFocus: ${idea.focus}\nHook: ${idea.hook}\nMood: ${idea.tone}\n`;
}
