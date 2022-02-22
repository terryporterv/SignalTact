#!/usr/bin/env node

const projectTypes = ['tooling sketch', 'bot pilot', 'trading sketch', 'ai draft', 'science diary', 'script lab'];
const media = ['web', 'mobile', 'console', 'desktop', 'embedded'];
const hobbies = ['tactile audio', 'signal chains', 'ambient sensors', 'kinesthetic feedback', 'gesture scripts'];

function randomEntry(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function buildIdea() {
  const projectType = randomEntry(projectTypes);
  const medium = randomEntry(media);
  const hobby = randomEntry(hobbies);
  return {
    title: `SignalTact ${projectType} for ${medium}`,
    focus: `Bring ${hobby} into a ${medium} surface`,
    hook: `Lean on unexpected signal quirks and tactile notes to keep it human.`
  };
}

function printIdea(idea) {
  console.log(`
${idea.title}
${'-'.repeat(idea.title.length)}
Focus: ${idea.focus}
Hook: ${idea.hook}
`);
}

printIdea(buildIdea());
