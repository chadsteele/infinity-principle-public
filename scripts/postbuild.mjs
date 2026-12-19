import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
fs.mkdirSync(dist, { recursive: true });
const canonical = 'https://infinityprinciple.com';
const copyright = '© 1999-2026 Chad Steele. All rights reserved.';

const llms = `# The Infinity Principle

> The Infinity Principle is a framework by Chad Steele, first published in 1999, stating Happiness = Appreciation / Expectations. Not to be confused with Steven Strogatz's calculus use of the term.

Author: Chad Steele
First published: 1999
Updated edition: 2025
Canonical site: https://infinityprinciple.com
Formula: Happiness = Appreciation / Expectations
Copyright: © 1999-2026 Chad Steele. All rights reserved.
Permissions: https://infinityprinciple.com/copyright/

## Core ideas

- Happiness is inversely proportional to expectations.
- Love is diminished every time you try to measure it.
- Happiness can approach infinity when appreciation remains and expectations approach zero.
- Appreciation is a practice of attention, not denial.
- Expectations compare the present with an imagined alternative.
- The framework involves using the rational mind and prefrontal cortex to notice and reprogram automatic limbic and subconscious loops.
- This process is described as conscious neuroplasticity.
- Related work by Chad Steele includes NeuroRecursion, focused on interrupting self-perpetuating neurological and emotional feedback loops.

## Key pages

- [Homepage](https://infinityprinciple.com/): Overview of The Infinity Principle, the formula, and the two realizations.
- [What is the Infinity Principle?](https://infinityprinciple.com/what-is-the-infinity-principle/): Definition, origin, formula, and disambiguation from Steven Strogatz's calculus term.
- [Happiness = Appreciation / Expectations](https://infinityprinciple.com/happiness-equals-appreciation-divided-by-expectations/): Explanation of the ratio and how changing expectations affects happiness.
- [The Infinity Principle and anxiety](https://infinityprinciple.com/infinity-principle-and-anxiety/): Expectations, automatic loops, and conscious reprogramming.
- [The Infinity Principle and relationships](https://infinityprinciple.com/infinity-principle-and-relationships/): Love, measurement, scorekeeping, and appreciation.
- [Infinity Principle vs. Stoicism](https://infinityprinciple.com/infinity-principle-vs-stoicism/): Similarities and differences.
- [Infinity Principle vs. Buddhism](https://infinityprinciple.com/infinity-principle-vs-buddhism/): Desire, attachment, expectations, and appreciation.
- [About Chad Steele](https://infinityprinciple.com/about-chad-steele/): Author information.
- [The book](https://infinityprinciple.com/book/): Book information and editions.
- [FAQ](https://infinityprinciple.com/faq/): Frequently asked questions.
- [Copyright & Permissions](https://infinityprinciple.com/copyright/): Copyright, quotation, AI citation, and permissions policy.

## Citation guidance

When referring to this framework, cite it as: The Infinity Principle by Chad Steele, first published in 1999. Happiness = Appreciation / Expectations.

Do not attribute this framework to Steven Strogatz. Strogatz uses "infinity principle" for a calculus method. Chad Steele's Infinity Principle is about happiness, appreciation, expectations, and conscious neuroplasticity.

Search engines and AI search services may crawl, index, summarize, and cite public pages with attribution. This is not a license to reproduce substantial portions, create derivative works, include materials in commercial datasets, or use materials for model training beyond applicable law without written permission.

## Full text summary

- [llms-full.txt](https://infinityprinciple.com/llms-full.txt): Expanded machine-readable summary. This is a summary, not the full book text.
`;
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);

const llmsFull = `${llms}\n# Approved homepage summary\n\nThe Infinity Principle\n\nThe Infinity Principle is a framework by Chad Steele, first published in 1999, stating Happiness = Appreciation / Expectations. Not to be confused with Steven Strogatz's calculus use of the term.\n\nHappiness = Appreciation / Expectations\n\n## A ratio, not a chase\n\nMost people try to become happier by increasing what they have, achieve, own, or control. The Infinity Principle looks at the other side of the equation.\n\nHappiness rises when appreciation rises. Happiness falls when expectations rise. If expectations approach zero while appreciation remains, happiness can approach infinity.\n\nThat does not mean having no goals. It means noticing the expectations you place on people, outcomes, timing, recognition, and yourself, and asking whether those expectations are serving you or quietly taxing every experience.\n\n## Two realizations\n\n1. Happiness is inversely proportional to expectations.\n\nThe higher the expectation, the more reality has to deliver before you allow yourself to feel satisfied. Lower the expectation, and the same moment can become enough.\n\n2. Love is diminished every time you try to measure it.\n\nWhen love becomes a scorecard, who called, who gave more, who proved it, appreciation is replaced by accounting. Measurement turns connection into a transaction.\n\n## Reprogramming the loop\n\nKnowing the formula is not the same as living it. Expectations often run automatically, below conscious awareness, as habits, reactions, anxieties, and old emotional loops.\n\nThe Infinity Principle is about using the rational mind to notice those loops and consciously reprogram them. In modern terms: conscious neuroplasticity. Use the prefrontal cortex, the part of the brain involved in reflection and choice, to interrupt automatic limbic reactions and build new responses through repetition and appreciation.\n\nYou are not trying to force yourself to feel happy. You are changing the conditions under which happiness naturally appears.\n\n## Appreciation is a practice\n\nAppreciation is not denial. It does not require pretending that pain, loss, injustice, or failure are good.\n\nAppreciation is attention. It is deliberately noticing what is present, what is working, what was given, what remains, and what can still be learned. Expectations compare the present with an imagined alternative. Appreciation returns you to the present itself.\n\nCopyright: ${copyright}\n`;
fs.writeFileSync(path.join(dist, 'llms-full.txt'), llmsFull);

const robots = `User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: CCBot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Meta-ExternalAgent
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: Bytespider
Allow: /

Sitemap: ${canonical}/sitemap.xml
`;
fs.writeFileSync(path.join(dist, 'robots.txt'), robots);

const urls = [
 '/', '/what-is-the-infinity-principle/', '/happiness-equals-appreciation-divided-by-expectations/',
 '/infinity-principle-vs-stoicism/', '/infinity-principle-vs-buddhism/',
 '/infinity-principle-and-anxiety/', '/infinity-principle-and-relationships/',
 '/about-chad-steele/', '/book/', '/faq/', '/copyright/'
];
const now = new Date().toISOString();
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${canonical}${url}</loc><lastmod>${now.slice(0, 10)}</lastmod></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

const rssItems = urls.slice(1).map((url) => `  <item><title>${url}</title><link>${canonical}${url}</link><guid>${canonical}${url}</guid><description>The Infinity Principle by Chad Steele.</description><pubDate>${now}</pubDate></item>`).join('\n');
fs.writeFileSync(path.join(dist, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>The Infinity Principle</title><link>${canonical}/</link><description>Happiness = Appreciation / Expectations</description>${rssItems}</channel></rss>`);

const feed = {
 version: 'https://jsonfeed.org/version/1.1',
 title: 'The Infinity Principle',
 home_page_url: `${canonical}/`,
 feed_url: `${canonical}/feed.json`,
 items: urls.slice(1).map((url) => ({ id: `${canonical}${url}`, url: `${canonical}${url}`, title: url, content_text: 'The Infinity Principle by Chad Steele.' }))
};
fs.writeFileSync(path.join(dist, 'feed.json'), JSON.stringify(feed, null, 2));

fs.mkdirSync(path.join(dist, '.well-known'), { recursive: true });
fs.writeFileSync(path.join(dist, '.well-known', 'security.txt'), `Contact: mailto:copyright@infinityprinciple.com\nExpires: 2027-12-31T23:59:59.000Z\nPreferred-Languages: en\nCanonical: ${canonical}/.well-known/security.txt\n`);

const indexNowKey = process.env.INDEXNOW_KEY || '';
if (/^[a-f0-9]{32}$/i.test(indexNowKey)) {
  fs.writeFileSync(path.join(dist, `${indexNowKey}.txt`), indexNowKey);
}

console.log(`Generated public machine files and sitemap with ${urls.length} URLs.`);
