import test from 'node:test';
import assert from 'node:assert/strict';
import { holdings, contribution, hhi, simulate, total, weight } from './analytics.js';

test('portfolio weights total 100%', () => {
  assert.ok(Math.abs(holdings.reduce((sum, item) => sum + weight(item, holdings), 0) - 1) < 1e-10);
});
test('contribution uses position weight times return', () => {
  assert.equal(Number(contribution(holdings[0], holdings).toFixed(2)), -1.33);
});
test('simulation preserves total portfolio value', () => {
  assert.equal(Math.round(total(simulate(holdings, 'NVDA', 10))), Math.round(total(holdings)));
});
test('concentration is bounded', () => {
  assert.ok(hhi(holdings) > 0 && hhi(holdings) < 1);
});
