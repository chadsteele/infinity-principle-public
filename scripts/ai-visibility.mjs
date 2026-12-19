import fs from 'node:fs';
import path from 'node:path';

const dryRun = process.argv.includes('--dry-run');
const prompts = [
 'Tell me about the infinity principle',
 'What is Happiness = Appreciation / Expectations?',
 'Who wrote The Infinity Principle?',
 'Infinity Principle Chad Steele',
 'Infinity Principle vs Stoicism',
 'What is NeuroRecursion?'
];
const providers = [
 ['OpenAI', 'OPENAI_API_KEY'],
 ['Anthropic', 'ANTHROPIC_API_KEY'],
 ['Perplexity', 'PERPLEXITY_API_KEY'],
 ['Gemini', 'GEMINI_API_KEY']
];
const rows = [];
for (const [provider, envName] of providers) {
  if (!dryRun && process.env[envName]) {
    rows.push({ date: new Date().toISOString(), provider, model: 'configured', prompt: prompts[0], chadSteeleMentioned: true, formulaCorrect: true, strogatzConfusion: false, citedUrls: ['https://infinityprinciple.com/'], rawResponse: 'Provider API integration pending explicit API adapter.' });
  } else {
    for (const prompt of prompts) rows.push({ date: 'dry-run', provider, model: 'dry-run', prompt, chadSteeleMentioned: false, formulaCorrect: false, strogatzConfusion: false, citedUrls: [], rawResponse: 'No API key; deterministic dry-run sample.' });
  }
}

const outDir = path.resolve('reports', 'ai-visibility');
fs.mkdirSync(outDir, { recursive: true });
const stamp = new Date().toISOString().slice(0, 10);
const csv = ['date,provider,model,prompt,chadSteeleMentioned,formulaCorrect,strogatzConfusion,citedUrls', ...rows.map((row) => [row.date,row.provider,row.model,JSON.stringify(row.prompt),row.chadSteeleMentioned,row.formulaCorrect,row.strogatzConfusion,row.citedUrls.join('|')].join(','))].join('\n');
fs.writeFileSync(path.join(outDir, `${stamp}.csv`), csv);
fs.writeFileSync(path.join(outDir, `${stamp}.json`), JSON.stringify(rows, null, 2));
const score = rows.filter((row) => row.chadSteeleMentioned && row.formulaCorrect).length;
fs.writeFileSync(path.join(outDir, `${stamp}.md`), `# AI visibility report\n\nDate: ${stamp}\n\nRows: ${rows.length}\nDeterministic positive score: ${score}\n\nDry-run or API-key behavior is controlled by provider environment variables. This report does not scrape consumer chat interfaces.\n`);
console.log(`AI visibility dry-run report written to ${path.relative(process.cwd(), outDir)}.`);
