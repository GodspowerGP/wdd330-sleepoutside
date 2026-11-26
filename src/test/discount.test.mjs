import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDiscount,
  formatCurrency,
  getCartSavingsTotal,
  getItemUnitSavings,
} from '../js/utils.mjs';

test('calculateDiscount computes correct dollar amount and percentage off for standard prices', () => {
  // Marmot Ajax: SRP 300, Price 199.99
  const ajaxDiscount = calculateDiscount(300, 199.99);
  assert.equal(ajaxDiscount.hasDiscount, true);
  assert.equal(ajaxDiscount.discountAmount, 100.01);
  assert.equal(ajaxDiscount.discountPercent, 33);

  // TNF Talus 4: SRP 299, Price 199.99
  const talusDiscount = calculateDiscount(299, 199.99);
  assert.equal(talusDiscount.hasDiscount, true);
  assert.equal(talusDiscount.discountAmount, 99.01);
  assert.equal(talusDiscount.discountPercent, 33);

  // Rimrock: SRP 89.99, Price 69.99
  const rimrockDiscount = calculateDiscount(89.99, 69.99);
  assert.equal(rimrockDiscount.hasDiscount, true);
  assert.equal(rimrockDiscount.discountAmount, 20.0);
  assert.equal(rimrockDiscount.discountPercent, 22);

  // Alpine Guide: SRP 489, Price 349.99
  const alpineDiscount = calculateDiscount(489, 349.99);
  assert.equal(alpineDiscount.hasDiscount, true);
  assert.equal(alpineDiscount.discountAmount, 139.01);
  assert.equal(alpineDiscount.discountPercent, 28);
});

test('calculateDiscount returns hasDiscount false and 0 amount when prices are equal or inverted', () => {
  const noDiscount = calculateDiscount(100, 100);
  assert.equal(noDiscount.hasDiscount, false);
  assert.equal(noDiscount.discountAmount, 0);
  assert.equal(noDiscount.discountPercent, 0);

  const inverted = calculateDiscount(50, 75);
  assert.equal(inverted.hasDiscount, false);
  assert.equal(inverted.discountAmount, 0);
  assert.equal(inverted.discountPercent, 0);
});

test('calculateDiscount handles strings, missing values, and null gracefully', () => {
  const fromStrings = calculateDiscount('200.00', '150.00');
  assert.equal(fromStrings.hasDiscount, true);
  assert.equal(fromStrings.discountAmount, 50.0);
  assert.equal(fromStrings.discountPercent, 25);

  const nullVal = calculateDiscount(null, undefined);
  assert.equal(nullVal.hasDiscount, false);
  assert.equal(nullVal.discountAmount, 0);
  assert.equal(nullVal.discountPercent, 0);
});

test('getItemUnitSavings calculates correct unit savings on product objects', () => {
  const itemWithSavings = {
    SuggestedRetailPrice: 300,
    FinalPrice: 199.99,
  };
  assert.equal(getItemUnitSavings(itemWithSavings), 100.01);

  const itemWithoutSavings = {
    SuggestedRetailPrice: 150,
    FinalPrice: 150,
  };
  assert.equal(getItemUnitSavings(itemWithoutSavings), 0);

  const missingSrp = {
    FinalPrice: 99.99,
  };
  assert.equal(getItemUnitSavings(missingSrp), 0);
});

test('getCartSavingsTotal aggregates savings across multiple items and quantities', () => {
  const cart = [
    {
      Id: '880RR',
      SuggestedRetailPrice: 300,
      FinalPrice: 199.99,
      quantity: 2, // 2 * 100.01 = 200.02
    },
    {
      Id: '344YJ',
      SuggestedRetailPrice: 89.99,
      FinalPrice: 69.99,
      quantity: 1, // 1 * 20.00 = 20.00
    },
    {
      Id: 'NO_DISCOUNT',
      SuggestedRetailPrice: 50,
      FinalPrice: 50,
      quantity: 3, // 0 savings
    },
  ];

  const totalSavings = getCartSavingsTotal(cart);
  assert.ok(Math.abs(totalSavings - 220.02) < 1e-4);
});

test('formatCurrency returns properly formatted USD strings', () => {
  assert.equal(formatCurrency(199.99), '$199.99');
  assert.equal(formatCurrency(0), '$0.00');
  assert.equal(formatCurrency('45.5'), '$45.50');
});
