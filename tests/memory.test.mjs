import { readFile } from 'node:fs/promises';
import test from 'node:test';
import assert from 'node:assert/strict';

const memory = await readFile(new URL('../MEMORY.md', import.meta.url), 'utf8');
const rules = [...memory.matchAll(/^## Rule \d+\s*\r?\nRule: (.+)\r?\nWhy: (.+)\r?\nLearned in: (.+)\r?$/gm)];

test('MEMORY.md contains rules with Why and Learned in', () => {
  assert.ok(rules.length > 0, 'expected at least one rule');
  assert.equal((memory.match(/^## Rule \d+$/gm) || []).length, rules.length, 'every rule must use the complete format');
  for (const [, rule, why, learnedIn] of rules) {
    assert.ok(rule.trim(), 'Rule must not be empty');
    assert.ok(why.trim(), 'Why must not be empty');
    assert.ok(learnedIn.trim(), 'Learned in must not be empty');
  }
});
