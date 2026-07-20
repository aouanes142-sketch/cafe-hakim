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
- changer la langue entre francais et arabe ;
- entrer le nom et le telephone du client ;
- ajouter une remise et des frais de livraison ;
- enregistrer les ventes main a main dans un cahier type Excel ;
- noter chaque ligne avec quantite, prix unitaire et total ;
- calculer automatiquement le total de la journee et le benefice estime ;
- exporter le registre en fichier CSV compatible avec Excel.

## Modifier les produits

Les produits sont dans `app.js`, dans la liste `products`.

Tu peux changer :

- `nameFr` et `nameAr` ;
- le format ;
- le prix de vente `price` ;
- le cout estime `cost` ;
- le stock.
- l'image `image`.
