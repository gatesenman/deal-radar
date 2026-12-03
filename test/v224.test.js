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

test('v2.24 售价：金额后的逗号/句号不再被吞进价格', () => {
  assert.strictEqual(M.extractPrice('Now $15, billed monthly'), '$15');
  assert.strictEqual(M.extractPrice('Only £5, cancel anytime'), '£5');
  assert.strictEqual(M.extractPrice('Pro is $1,299.50 per year'), '$1,299.50');
  assert.strictEqual(M.extractPrice('$1,299, then $1,499'), '$1,299');
});

test('v2.24 售价：「Was $30, now $15」取现价，不取划线原价', () => {
  assert.strictEqual(M.extractPrice('Was $30, now $15'), '$15');
  assert.strictEqual(M.extractPrice('Originally $99. Today only $49'), '$49');
  assert.strictEqual(M.extractPrice('原价 $30，现价 $15'), '$15');
  assert.strictEqual(M.extractPrice('Now $15 (was $30)'), '$15');
});

test('v2.24 售价：没有原价语境时仍取第一个售价，其它既有规则不变', () => {
  assert.strictEqual(M.extractPrice('Get Cursor Pro for $20/month'), '$20');
  assert.strictEqual(M.extractPrice('Save $50 on Pro, now $120'), '$120');
  assert.strictEqual(M.extractPrice('1.299,00 € statt 1.499,00 €'), '1.299,00€');
  assert.strictEqual(M.extractPrice('12.5 元'), '12.5元');
  assert.strictEqual(M.extractPrice('no price'), '');
});
