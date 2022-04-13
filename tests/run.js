import { buildIdea } from '../src/generator.js';

const idea = buildIdea();
const required = ['title', 'focus', 'hook', 'tone', 'theme', 'prompt', 'vibe', 'arc'];
const missing = required.filter((key) => !idea[key]);

if (missing.length) {
  console.error('Idea is missing fields:', missing.join(', '));
  process.exit(1);
}

console.log('Idea structure is complete.');
