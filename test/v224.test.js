'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('../src/core/matcher');

test('v2.24 折扣：100% off 不再被截成 00% OFF', () => {
  assert.strictEqual(M.extractDiscount('Get 100% off your first month'), '100% OFF');
  assert.strictEqual(M.extractDiscount('100% off for students'), '100% OFF');
  assert.strictEqual(M.extractDiscount('Limited: -100% today'), '100% OFF');
});

test('v2.24 折扣：普通幅度与小数/中文折数保持不变', () => {
  assert.strictEqual(M.extractDiscount('50% off first year'), '50% OFF');
  assert.strictEqual(M.extractDiscount('Extra 15% off'), '15% OFF');
  assert.strictEqual(M.extractDiscount('20 % off'), '20% OFF');
  assert.strictEqual(M.extractDiscount('7.5折'), '7.5折');
  assert.strictEqual(M.extractDiscount('no discount here'), '');
});
