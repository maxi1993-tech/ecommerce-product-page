// Calcul du panier : la quantité choisie et le nombre d'articles, sans la page.
const { test } = require('node:test');
const assert = require('node:assert/strict');

// Charge le module. Son absence compte comme une vérification ratée.
async function loadCart() {
  await assert.doesNotReject(import('../src/cart.js'));
  return import('../src/cart.js');
}

test('13 - la quantité et le panier se calculent', async () => {
  const { stepQuantity, addItems } = await loadCart();
  assert.equal(stepQuantity(0, -1), 0);
  assert.equal(stepQuantity(3, -1), 2);
  assert.equal(stepQuantity(3, 1), 4);
  assert.equal(addItems(3, 2), 5);
  assert.equal(addItems(3, 0), 3);
  assert.equal(addItems(0, 0), 0);
});

test('14 - une entrée impossible lève RangeError', async () => {
  const { stepQuantity, addItems } = await loadCart();
  for (const value of [-1, 1.5, '2', NaN]) {
    assert.throws(() => stepQuantity(value, 1), RangeError, `stepQuantity(${value}, 1)`);
    assert.throws(() => addItems(value, 1), RangeError, `addItems(${value}, 1)`);
    assert.throws(() => addItems(1, value), RangeError, `addItems(1, ${value})`);
  }
  assert.throws(() => stepQuantity(3, 2), RangeError);
  assert.throws(() => stepQuantity(3, 0), RangeError);
});
