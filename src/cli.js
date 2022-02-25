#!/usr/bin/env node
import { buildIdea, formatIdea } from './generator.js';

async function main() {
  const idea = buildIdea();
  console.log(formatIdea(idea));
}

main().catch((error) => {
  console.error('SignalTact failed to sketch an idea:', error);
  process.exit(1);
});
