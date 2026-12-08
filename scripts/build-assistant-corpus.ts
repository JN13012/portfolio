// Writes server/assistant/corpus.json from src/content. Usage: npm run assistant:corpus (after any content change).
import { writeFileSync } from 'node:fs'
import { buildCorpus } from './assistantCorpus'

const corpus = buildCorpus()
writeFileSync(new URL('../server/assistant/corpus.json', import.meta.url), JSON.stringify(corpus, null, 1) + '\n')
console.log(`server/assistant/corpus.json written: ${corpus.length} passages, ${corpus.reduce((n, p) => n + p.text.length, 0)} characters`)
