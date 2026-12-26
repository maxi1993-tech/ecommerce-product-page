// La galerie de la fiche, sur la page et en grand : miniatures et flèches choisissent l'image.
const lightbox = document.querySelector('.lightbox');
const enlarge = document.querySelector('.enlarge');

// Les deux endroits qui montrent l'image : la page, puis la galerie en grand.
const views = [document.querySelector('.gallery'), lightbox].map((root) => ({
  image: root.querySelector('.large-image'),
  status: root.querySelector('[role="status"]'),
  thumbnails: [...root.querySelectorAll('.thumbnails button')],
}));
const { image: large, thumbnails } = views[0];

// La première grande image a son propre texte ; les autres prennent celui de leur miniature.
const pictures = thumbnails.map((thumbnail, index) => {
  const image = thumbnail.querySelector('img');
  return {
    src: image.getAttribute('src').replace('-thumbnail', ''),
    alt: index === 0 ? large.alt : image.alt,
  };
});

// Le seul endroit qui garde l'image affichée.
let shown = 0;

// Affiche l'image demandée, en tournant en boucle, marque sa miniature et l'annonce.
function showPicture(index) {
  shown = (index + pictures.length) % pictures.length;
  for (const view of views) {
    view.image.src = pictures[shown].src;
    view.image.alt = pictures[shown].alt;
    view.thumbnails.forEach((thumbnail) => thumbnail.removeAttribute('aria-current'));
    view.thumbnails[shown].setAttribute('aria-current', 'true');
    view.status.textContent = `Image ${shown + 1} of ${pictures.length}`;
  }
}

// Vrai quand un clic vient d'ouvrir la galerie, ou de la fermer dans le vide.
let toggled = false;

// Après une telle ouverture ou fermeture, arrête la suite du même double-clic où qu'elle tombe,
// lien compris. Un nouveau clic (`detail` à 1, ou 0 au clavier) remet tout à zéro.
function ignoreRestOfDoubleClick(event) {
  if (event.detail <= 1) {
    toggled = false;
  } else if (toggled) {
    event.preventDefault();
    event.stopPropagation();
  }
}

// Ouvre la galerie et le retient.
function openGallery() {
  lightbox.showModal();
  toggled = true;
}

// Ferme la galerie sur un clic dans le vide. Le fond sombre et les espaces transparents
// appartiennent au dialog lui-même ; un clic sur l'image ou un bouton vise un de ses éléments.
function closeOnEmptyClick(event) {
  if (event.target !== lightbox) return;
  lightbox.close();
  toggled = true;
}

// Ferme la galerie restée ouverte quand l'écran rétrécit et que son bouton disparaît.
function closeWhenNarrow() {
  if (lightbox.open && !enlarge.checkVisibility()) lightbox.close();
}

for (const view of views) {
  view.thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => showPicture(index));
  });
}
for (const arrow of document.querySelectorAll('.arrow-previous')) {
  arrow.addEventListener('click', () => showPicture(shown - 1));
}
for (const arrow of document.querySelectorAll('.arrow-next')) {
  arrow.addEventListener('click', () => showPicture(shown + 1));
}
// En capture sur tout le document : passe avant le bouton, la miniature ou le lien visé.
document.addEventListener('click', ignoreRestOfDoubleClick, true);
enlarge.addEventListener('click', openGallery);
lightbox.addEventListener('click', closeOnEmptyClick);
document.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
window.addEventListener('resize', closeWhenNarrow);
