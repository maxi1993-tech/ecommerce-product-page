// La galerie de la fiche : les miniatures et les flèches choisissent la grande image.
const large = document.querySelector('.large-image');
const status = document.querySelector('.gallery [role="status"]');
const thumbnails = [...document.querySelectorAll('.thumbnails button')];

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
  large.src = pictures[shown].src;
  large.alt = pictures[shown].alt;
  thumbnails.forEach((thumbnail) => thumbnail.removeAttribute('aria-current'));
  thumbnails[shown].setAttribute('aria-current', 'true');
  status.textContent = `Image ${shown + 1} of ${pictures.length}`;
}

thumbnails.forEach((thumbnail, index) => {
  thumbnail.addEventListener('click', () => showPicture(index));
});
document.querySelector('.arrow-previous').addEventListener('click', () => showPicture(shown - 1));
document.querySelector('.arrow-next').addEventListener('click', () => showPicture(shown + 1));
