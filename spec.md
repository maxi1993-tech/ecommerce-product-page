# Périmètre — ecommerce-product-page

Validé par Max le 19 décembre 2026, après relecture du périmètre par un autre modèle.

## Sources

| Source | Fait foi pour |
|---|---|
| Brief du défi (README Frontend Mentor, 6 récits utilisateur) | Ce que le visiteur peut faire |
| `src/index.html` de départ | Les textes exacts |
| `docs/style-guide.md` | Couleurs, police Kumbh Sans 400 et 700, 16 px, largeurs 375 et 1440 px |
| `design/*.jpg` | La disposition ; toute mesure lue sur une image est estimée |

Les consignes pour assistants IA fournies avec le défi ne sont pas reprises : ce projet suit ses propres [consignes](AGENTS.md). Le fichier Figma n'est pas utilisé.

## Résultat

Une page produit unique, fidèle aux maquettes à 375 et 1440 px et utilisable de 320 px aux grands écrans, où le visiteur change d'image, ouvre la galerie en grand, choisit une quantité, l'ajoute au panier, voit le panier et le vide.

**Hors périmètre** : vraie commande et paiement ; pages Collections, Men, Women, About et Contact (liens `#` signalés fictifs) ; compte utilisateur (l'avatar est une image) ; panier conservé après rechargement (aucun stockage) ; plusieurs produits ; traduction (contenu anglais, `lang="en"`) ; impression ; thème sombre ; référencement ; mentions légales (démonstration sans éditeur ni vente).

## Cartes

| Carte | Résultat | Dépend de |
|---|---|---|
| C-001 | Voir la fiche produit sur téléphone et ordinateur : en-tête, contenu, prix, image et miniatures, menu mobile, survols de l'en-tête, police et couleurs | — |
| C-002 | Changer l'image : miniatures sur ordinateur, flèches sur téléphone, miniature active marquée | C-001 |
| C-003 | Voir les images en grand (lightbox) : ouverture par la grande image, flèches et miniatures, fermeture par la croix et Échap | C-002 |
| C-004 | Choisir une quantité et l'ajouter : +/−, ajout, pastille sur l'icône panier | C-001 |
| C-005 | Voir et vider le panier : volet, ligne et total, suppression, panier vide | C-004 |

Exigences du brief : mise en page → C-001 ; survols → chaque carte pour ses éléments ; miniatures → C-002 ; lightbox → C-003 ; ajout → C-004 ; voir et retirer → C-005. La liste détaillée de chaque carte est dans `tests/C-xxx.md`.

## Textes sans source HTML

- Lus sur les maquettes : « Cart », « Checkout », « Your cart is empty. », ligne « $125.00 x 3 $375.00 ».
- Proposés (noms accessibles) : « Open menu », « Close menu », « Cart », « Previous image », « Next image », « Close », « Delete item », « Decrease quantity », « Increase quantity », alternatives des images.
- Titre de page proposé : « Fall Limited Edition Sneakers | Sneaker Company ».
- Incohérence de maquette : `mobile-design-basket-empty.jpg` montre « 3 » dans le sélecteur avec un panier vide.

## À trancher au moment de la carte

- C-003 : lightbox aussi sur téléphone ? Recommandation : non, les flèches suffisent ; exclusion à noter.
- C-004 : deux ajouts successifs (3 puis 2) font-ils 5 ou 2 ? Recommandation : 5.
- C-004 : avec 0, « Add to cart » ne change rien, et la quantité revient à 0 après un ajout ? Recommandation : oui.
- C-005 : Checkout affiche « Démo : aucun paiement » ? Recommandation : oui.
- Licence du code du dépôt public.

## Angles morts

| Thème | Place |
|---|---|
| Licences | Police OFL ; images, icônes, logo et avatar de Frontend Mentor pour ce défi, crédités dans le README |
| Données, cookies, mesure d'audience | Aucun ; aucun stockage local |
| Contenu fictif | Liens `#`, Checkout et produit signalés dans le pied de page et le README |
| Accessibilité | Focus visible et ordre Tab dès C-001 ; axe à chaque carte ; texte à 200 % et lecteur d'écran en démo ; animations réduites si animation ; cibles tactiles inspectées |
| Favicon | Fourni, utilisé dès C-001 |
| Sans JavaScript | Le contenu de C-001 reste lisible |
| Performance | Dimensions des images déclarées ; images déjà optimisées ; aucune police distante |
| Livraison | GitHub Pages par `ci.yml` à chaque fusion sur main |
| Retour arrière | Revert de la PR fusionnée, republication automatique (README) |
| Sécurité | Aucun secret ; actions GitHub épinglées par commit ; dépôt public |
| Impression, thème sombre, référencement, mentions légales | Hors périmètre : démonstration sans public réel |
