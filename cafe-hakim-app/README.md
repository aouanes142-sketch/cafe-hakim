# Cafe Hakim

Application simple de vente pour une entreprise de torrefaction de cafe.

## Utilisation

Depuis le dossier principal du Git, lance :

```bash
npm run dev
```

Puis ouvre `http://localhost:5173`.

Tu peux aussi ouvrir `index.html` directement dans un navigateur.

L'application permet de :

- vendre des produits en dinar algerien `DZD` ;
- afficher une petite photo pour chaque produit ;
- mettre en avant les produits vedette ;
- vendre des packs commerciaux avec remise automatique ;
- changer la langue entre francais et arabe ;
- entrer le nom et le telephone du client ;
- ajouter une remise et des frais de livraison ;
- enregistrer les ventes main a main dans un cahier type Excel ;
- noter chaque ligne avec quantite, prix unitaire et total ;
- calculer automatiquement le total de la journee et le benefice estime ;
- suivre le ticket moyen, le meilleur produit vendu et les alertes de stock ;
- imprimer le dernier recu de vente ;
- exporter le registre en fichier CSV compatible avec Excel francophone, avec colonnes separees automatiquement.

## Modules importants

- `Vitrine` : produits vedette pour mieux presenter les cafes a vendre.
- `Packs` : offres pretes a vendre pour augmenter le panier moyen.
- `Nouvelle vente` : caisse principale avec client, quantite, remise et livraison.
- `Inventaire` : vue rapide du stock disponible.
- `Pilotage` : resume de la journee pour aider a gerer l'activite.
- `Cahier` : registre des ventes main a main, ligne par ligne.

## Modifier les produits

Les produits sont dans `app.js`, dans la liste `products`.

Tu peux changer :

- `nameFr` et `nameAr` ;
- le format ;
- le prix de vente `price` ;
- le cout estime `cost` ;
- le stock.
- l'image `image`.
