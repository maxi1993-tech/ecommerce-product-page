// Le menu du téléphone. Le dialog gère lui-même Échap, le fond inerte et le retour du focus.
const menu = document.querySelector('.menu');
const opener = document.querySelector('.menu-open');

// Ouvre le menu par-dessus la page et le signale sur le bouton.
function openMenu() {
  menu.showModal();
  opener.setAttribute('aria-expanded', 'true');
}

// Note que le menu est fermé, quelle que soit la façon dont il l'a été.
function markClosed() {
  opener.setAttribute('aria-expanded', 'false');
}

// Ferme le menu resté ouvert quand l'écran s'élargit et que les liens passent dans l'en-tête.
function closeWhenWide() {
  if (menu.open && !opener.checkVisibility()) menu.close();
}

opener.addEventListener('click', openMenu);
document.querySelector('.menu-close').addEventListener('click', () => menu.close());
menu.addEventListener('close', markClosed);
window.addEventListener('resize', closeWhenWide);
