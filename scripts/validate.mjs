// Checks every agent file: both languages, stable id, demo name, same tools, listed in the README.
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'yaml';

const errors = [];
const agents = new Map();
const readme = readFileSync('README.md', 'utf8');
for (const file of readdirSync('agents')) {
  const [, lang, slug] = file.match(/^(de|en)-([a-z0-9-]+)\.md$/) ?? [];
  const [, head, body] = readFileSync(`agents/${file}`, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  if (!slug || !head) { errors.push(`${file}: expected <de|en>-<slug>.md with frontmatter`); continue; }
  const a = parse(head);
  if (a.id !== `agent_${lang}_${slug.replaceAll('-', '_')}`) errors.push(`${file}: id does not match the file name`);
  if (!a.name?.startsWith(lang === 'de' ? 'Muster: ' : 'Sample: ')) errors.push(`${file}: name must start with "Muster: " or "Sample: "`);
  for (const key of ['description', 'provider', 'model']) if (!a[key]) errors.push(`${file}: ${key} is missing`);
  if (a.avatar || a.support_contact) errors.push(`${file}: avatar and support_contact are not allowed`);
  if (/@(?!example\.)[\w-]+\.\w/.test(head + body)) errors.push(`${file}: contains an email address`);
  if (!body.trim()) errors.push(`${file}: instructions are missing`);
  if (!readme.includes(`(agents/${file})`)) errors.push(`${file}: not listed in README.md`);
  agents.set(`${lang}-${slug}`, JSON.stringify([a.provider, a.model, a.tools, a.mcpServerNames, a.skills_enabled]));
}
for (const [key, settings] of agents) {
  const other = agents.get(key.replace(/^../, key.startsWith('de') ? 'en' : 'de'));
  if (other !== settings) errors.push(`${key}: other language is missing or has different settings`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`${agents.size} agents OK`);
