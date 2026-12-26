// Le calcul du panier, sans toucher à la page.

// Refuse tout ce qui n'est pas un nombre d'articles : sinon le total serait faux sans le dire.
function assertCount(value) {
  if (!Number.isInteger(value) || value < 0) {
    throw new RangeError(`Nombre d'articles impossible : ${value}`);
  }
}

// Rend la quantité après un clic sur + (1) ou − (−1), jamais sous 0.
export function stepQuantity(quantity, step) {
  assertCount(quantity);
  if (step !== 1 && step !== -1) throw new RangeError(`Pas impossible : ${step}`);
  return Math.max(0, quantity + step);
}

// Rend le nombre d'articles du panier après un ajout.
export function addItems(inCart, quantity) {
  assertCount(inCart);
  assertCount(quantity);
  return inCart + quantity;
}
