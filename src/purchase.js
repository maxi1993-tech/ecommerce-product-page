// L'achat sur la page : + et − choisissent la quantité, « Add to cart » l'ajoute au panier.
import { addItems, stepQuantity } from './cart.js';

const amount = document.querySelector('.quantity-value');
const cart = document.querySelector('.cart');
const count = document.querySelector('.cart-count');
const announcement = document.querySelector('.cart-announcement');

// Les deux seuls endroits qui gardent la quantité choisie et le contenu du panier.
let quantity = 0;
let inCart = 0;

// Change la quantité d'un cran et l'affiche.
function changeQuantity(step) {
  quantity = stepQuantity(quantity, step);
  amount.textContent = quantity;
}

// Ajoute la quantité au panier, puis la remet à 0 : un double-clic n'ajoute ainsi qu'une fois.
function addToCart() {
  if (quantity === 0) return;
  inCart = addItems(inCart, quantity);
  quantity = 0;
  amount.textContent = quantity;
  showCart();
}

// Montre le nombre d'articles sur l'icône, dans le nom du bouton et dans l'annonce.
function showCart() {
  const items = `${inCart} ${inCart === 1 ? 'item' : 'items'}`;
  count.textContent = inCart;
  count.hidden = false;
  cart.setAttribute('aria-label', `Cart, ${items}`);
  announcement.textContent = `${items} in cart`;
}

document.querySelector('.quantity-decrease').addEventListener('click', () => changeQuantity(-1));
document.querySelector('.quantity-increase').addEventListener('click', () => changeQuantity(1));
document.querySelector('.add-to-cart').addEventListener('click', addToCart);
