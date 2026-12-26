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

// Ouvre la galerie, sauf au second clic d'un double-clic, qui rouvrirait celle que le premier
// vient de fermer. Au clavier, `detail` vaut 0.
function openOnSingleClick(event) {
  if (event.detail <= 1) lightbox.showModal();
}

// Ferme la galerie sur un clic dans le vide. Le fond sombre et les espaces transparents
// appartiennent au dialog lui-même ; un clic sur l'image ou un bouton vise un de ses éléments.
// Le second clic d'un double-clic ne ferme pas la galerie que le premier vient d'ouvrir.
function closeOnEmptyClick(event) {
  if (event.target === lightbox && event.detail <= 1) lightbox.close();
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
enlarge.addEventListener('click', openOnSingleClick);
lightbox.addEventListener('click', closeOnEmptyClick);
document.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
window.addEventListener('resize', closeWhenNarrow);
