'use strict';
const test = require('node:test');
const assert = require('node:assert');
const v27 = require('../src/core/v27');

test('v2.23 价格页：带国家前缀的美元符号不再被误认成 USD / AUD', () => {
  const br = v27.extractPrices(['Pro', 'R$ 29,90 / month']);
  assert.deepStrictEqual(br, [{ plan: 'Pro', amount: 29.9, currency: 'BRL', period: 'month' }]);
  const ca = v27.extractPrices(['Pro', 'CA$ 15 / month']);
  assert.strictEqual(ca[0].currency, 'CAD');
  assert.strictEqual(ca[0].amount, 15);
  assert.strictEqual(v27.extractPrices(['Pro', 'AU$20 / month'])[0].currency, 'AUD');
  assert.strictEqual(v27.extractPrices(['Pro', 'NZ$18 / month'])[0].currency, 'NZD');
  assert.strictEqual(v27.extractPrices(['Pro', 'MX$199 / month'])[0].currency, 'MXN');
});

test('v2.23 价格页：原有符号与币种代码行为不变', () => {
  assert.strictEqual(v27.extractPrices(['Pro', '$20 / month'])[0].currency, 'USD');
  assert.strictEqual(v27.extractPrices(['Pro', 'US$1,299.00 / year'])[0].amount, 1299);
  assert.strictEqual(v27.extractPrices(['Pro', 'S$12 / month'])[0].currency, 'SGD');
  assert.strictEqual(v27.extractPrices(['Pro', 'HK$78 / month'])[0].currency, 'HKD');
  assert.strictEqual(v27.extractPrices(['专业版', '¥99/月'])[0].currency, 'CNY');
});

test('v2.23 新币种能换算成人民币，未知币种仍返回 null', () => {
  assert.strictEqual(v27.toCNY(10, 'BRL'), 13);
  assert.strictEqual(v27.toCNY(10, 'NZD'), 42);
  assert.strictEqual(v27.toCNY(10, 'XXX'), null);
});

test('v2.23 价格页：「$1.2k / year」按千计，不记成 1.2', () => {
  assert.strictEqual(v27.extractPrices(['Enterprise', '$1.2k / year'])[0].amount, 1200);
  assert.strictEqual(v27.extractPrices(['Enterprise', '$5K / month'])[0].amount, 5000);
  assert.strictEqual(v27.extractPrices(['Enterprise', '€2k per year'])[0].amount, 2000);
});

test('v2.23 价格页：k 只在紧跟金额时生效，其它词不受影响', () => {
  assert.strictEqual(v27.extractPrices(['Pro', '$20 / month'])[0].amount, 20);
  assert.strictEqual(v27.extractPrices(['Pro', '$20 / month kickstarter'])[0].amount, 20);
  assert.strictEqual(v27.extractPrices(['Pro', '$20 kit / month'])[0].amount, 20);
});

const v29 = require('../src/core/v29');
test('v2.23 价格页指纹：$10 与 $10.00、$1,299 与 $1299 视为同一价格，不触发假变价', () => {
  const j = (a, b) => v29.judgeChange(a, b, { sub: 'pricing' });
  assert.strictEqual(j(['Pro', '$10 / month'], ['Pro', '$10.00 / month']).alert, false);
  assert.strictEqual(j(['Team', '$1,299 / year'], ['Team', '$1299 / year']).alert, false);
  assert.strictEqual(j(['Plus', '€9,90 / month'], ['Plus', '€9.90 / month']).alert, false);
});

test('v2.23 价格页指纹：真实变价仍然报警，并带上规范后的金额', () => {
  const r = v29.judgeChange(['Pro', '$10.00 / month'], ['Pro', '$12 / month'], { sub: 'pricing' });
  assert.strictEqual(r.alert, true);
  assert.strictEqual(r.reason, 'price');
  assert.deepStrictEqual(r.priceDiff.added, ['$12']);
  assert.deepStrictEqual(r.priceDiff.removed, ['$10']);
});
