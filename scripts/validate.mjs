import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const errors = [];
const read = (file) => fs.readFileSync(path.join(dist, file), 'utf8');
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
  entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]
);

if (!fs.existsSync(dist)) errors.push('dist does not exist');
if (fs.existsSync(dist)) {
  const htmlFiles = walk(dist).filter((file) => file.endsWith('.html'));
  if (!htmlFiles.length) errors.push('No HTML files found');
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = path.relative(dist, file).replaceAll(path.sep, '/');
    if (/https?:\/\/(www\.|localhost|[^/]*netlify\.app)/.test(html)) errors.push(`${rel}: forbidden canonical host`);
    if (/placeholder|TODO: VERIFY|DRAFT-ONLY|PRIVATE/.test(html)) errors.push(`${rel}: draft/private/placeholder marker`);
    if (!html.includes('© 1999-2026 Chad Steele. All rights reserved.') && !rel.includes('index.html')) errors.push(`${rel}: missing footer copyright`);
  }

  const home = read('index.html');
  if (!home.includes('The Infinity Principle is a framework by Chad Steele, first published in 1999, stating Happiness = Appreciation / Expectations. Not to be confused with Steven Strogatz')) errors.push('Homepage entity statement missing');
  if (!home.includes('Happiness = Appreciation / Expectations')) errors.push('Homepage formula missing');

  for (const file of ['llms.txt', 'llms-full.txt']) {
    const text = read(file);
    for (const required of ['Chad Steele', '1999', 'Happiness = Appreciation / Expectations', 'Steven Strogatz', 'Copyright']) {
      if (!text.includes(required)) errors.push(`${file}: missing ${required}`);
    }
  }

  const copyright = read('copyright/index.html');
  for (const required of ['All rights reserved', 'Chad Steele', '1999', 'Happiness = Appreciation / Expectations', 'copyright@infinityprinciple.com', 'Steven Strogatz']) {
    if (!copyright.includes(required)) errors.push(`copyright: missing ${required}`);
  }

  const robots = read('robots.txt');
  for (const crawler of ['Googlebot','Bingbot','GPTBot','OAI-SearchBot','ChatGPT-User','ClaudeBot','Claude-SearchBot','Claude-User','PerplexityBot','Perplexity-User','Google-Extended','CCBot','Applebot','Applebot-Extended','Meta-ExternalAgent','Amazonbot','Bytespider']) {
    if (!robots.includes(crawler)) errors.push(`robots.txt missing ${crawler}`);
  }
  if (!robots.includes('Sitemap: https://infinityprinciple.com/sitemap.xml')) errors.push('robots sitemap URL invalid');

  const sitemap = read('sitemap.xml');
  if (!sitemap.includes('<urlset') || sitemap.includes('localhost') || sitemap.includes('netlify.app') || sitemap.includes('www.infinityprinciple')) errors.push('Sitemap invalid or non-canonical');
  const rss = read('rss.xml');
  if (!rss.includes('<rss') || rss.includes('localhost') || rss.includes('netlify.app')) errors.push('RSS invalid');
  const feed = JSON.parse(read('feed.json'));
  if (!feed.items.every((item) => item.url.startsWith('https://infinityprinciple.com/'))) errors.push('Feed contains non-canonical URLs');

  for (const file of walk(dist).filter((item) => !item.endsWith('.html') && !item.includes('/.git/'))) {
    const text = fs.readFileSync(file, 'utf8');
    if (/PRIVATE|DRAFT-ONLY|TODO: VERIFY/.test(text) && path.relative(dist, file).startsWith('llms')) continue;
  }

  for (const forbidden of ['Creative Commons', 'CC BY']) {
    if (walk(dist).some((file) => file.endsWith('.html') && fs.readFileSync(file, 'utf8').includes(forbidden) && !file.endsWith('/copyright/index.html'))) errors.push(`${forbidden} appears outside copyright page`);
  }
}

const sourceFiles = walk(path.resolve('content')).concat(walk(path.resolve('data')));
for (const file of sourceFiles) {
  const text = fs.readFileSync(file, 'utf8');
  if (/\b(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|password\s*[:=]|token\s*[:=])/.test(text)) errors.push(`Possible secret in ${path.relative(process.cwd(), file)}`);
}

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join('\n'));
  process.exit(1);
}
console.log('Validation passed.');
