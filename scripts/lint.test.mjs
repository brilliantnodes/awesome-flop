import assert from 'node:assert/strict';
import test from 'node:test';
import { lint } from './lint.mjs';
import { githubRepo, parseLinks } from './readme.mjs';

const problemsOf = (...lines) => lint(['## Tools', ...lines].join('\n')).problems;

test('accepts a valid sorted section', () => {
  assert.deepEqual(problemsOf('- [alpha](https://a.example) - First.', '- [Beta](https://b.example) - Second.'), []);
});

test('rejects wrong order', () => {
  assert.match(problemsOf('- [Beta](https://b.example) - B.', '- [alpha](https://a.example) - A.')[0], /should come before/);
});

test('rejects duplicates that differ only in www or trailing slash', () => {
  assert.match(problemsOf('- [A](https://a.example) - A.', '- [B](https://www.a.example/) - B.')[0], /duplicate/);
});

test('rejects malformed entries, plain http and referral links', () => {
  assert.match(problemsOf('- [A](https://a.example): text')[0], /must look like/);
  assert.match(problemsOf('- [A](http://a.example) - Text.')[0], /https/);
  assert.match(problemsOf('- [A](https://a.example/?ref=me) - Text.')[0], /referral/);
});

test('rejects descriptions without a capital letter or period', () => {
  assert.equal(problemsOf('- [A](https://a.example) - lower case').length, 2);
});

test('detects repository roots only', () => {
  assert.equal(githubRepo('https://github.com/flop-labs/network'), 'flop-labs/network');
  assert.equal(githubRepo('https://github.com/flop-labs/network/releases'), null);
});

test('finds inline links once', () => {
  assert.deepEqual(parseLinks('[a](https://a.example) [b](https://a.example)'), ['https://a.example']);
});
