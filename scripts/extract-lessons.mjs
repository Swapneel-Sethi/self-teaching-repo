import { readFile } from 'node:fs/promises';

const [diffPath, memoryPath = 'MEMORY.md'] = process.argv.slice(2);
const diff = diffPath && diffPath !== '-' ? await readFile(diffPath, 'utf8') : await new Promise((resolve, reject) => {
  const chunks = [];
  process.stdin.on('data', chunk => chunks.push(chunk));
  process.stdin.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
  process.stdin.on('error', reject);
});
const memory = await readFile(memoryPath, 'utf8');
const additions = diff.split(/\r?\n/).filter(line => line.startsWith('+') && !line.startsWith('+++')).map(line => line.slice(1));
const candidates = [];
const seen = new Set();
for (let i = 0; i < additions.length; i++) {
  if (!/^Rule: .+/.test(additions[i])) continue;
  const entry = additions.slice(i, i + 3);
  if (/^Why: .+/.test(entry[1] || '') && /^Learned in: .+/.test(entry[2] || '') && !memory.includes(entry.join('\n')) && !seen.has(entry.join('\n'))) { candidates.push(entry); seen.add(entry.join('\n')); }
}
if (!candidates.length) process.exit(0);
const lastRule = Math.max(0, ...[...memory.matchAll(/^## Rule (\d+)$/gm)].map(match => Number(match[1])));
console.log('--- a/MEMORY.md');
console.log('+++ b/MEMORY.md');
const lineCount = memory.endsWith('\n') ? memory.split('\n').length - 1 : memory.split('\n').length;
console.log(`@@ -${lineCount},0 +${lineCount + 1},${candidates.length * 5} @@`);
for (const [index, entry] of candidates.entries()) {
  console.log(`+\n+## Rule ${lastRule + index + 1}`);
  for (const line of entry) console.log(`+${line}`);
}
