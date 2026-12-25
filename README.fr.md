Français | [English](README.md)

# Planificateur d'étude

Petite application web pour noter ses tâches d'étude avec une date limite. Les tâches sont gardées dans le navigateur : elles sont toujours là quand on rouvre la page. Écrite en HTML, CSS et JavaScript, sans bibliothèque ni serveur.

Site en ligne : https://zorojuro6.github.io/planificateur/

## Fonctionnalités

- Ajout d'une tâche avec un titre et une date limite
- Liste triée par date limite, de la plus proche à la plus lointaine
- Une case à cocher pour marquer une tâche comme terminée (texte barré)
- Les tâches non terminées dont la date est passée sont signalées par les mots « : en retard »
- Suppression d'une tâche
- Les tâches sont enregistrées dans le navigateur (`localStorage`) et rechargées à l'ouverture
- Les données enregistrées qui sont invalides sont ignorées, au lieu de bloquer la page
- Utilisable au clavier (`Tab`, `Entrée` et barre d'espace), avec un contour de focus visible
- Après une suppression, le focus revient dans le champ de saisie

## Utilisation

En ligne, il suffit d'ouvrir le lien du site.

En local, aucun serveur n'est nécessaire :

1. Cloner le dépôt :
   ```
   git clone https://github.com/Zorojuro6/planificateur.git
   cd planificateur
   ```
2. Ouvrir `index.html` dans un navigateur (double-clic).

## Comment ça marche

- Les tâches sont un tableau d'objets `{ titre, echeance, faite }`.
- La date limite est une chaîne au format `AAAA-MM-JJ`, ce qui permet de comparer et de trier les dates comme du texte.
- À chaque modification, le tableau est converti en JSON et écrit dans `localStorage` sous la clé `planificateur.taches`.
- Au chargement, le JSON est relu et chaque élément est vérifié avant d'être utilisé.

## Structure

```
planificateur/
├── index.html   # structure de la page et formulaire
├── style.css    # styles
└── script.js    # logique, sauvegarde et chargement
```

## Limites connues

- Les tâches sont gardées **dans ce navigateur, sur cet appareil** : elles ne sont pas partagées entre un téléphone et un ordinateur, et elles disparaissent si l'on vide les données du navigateur
- Pas de modification d'une tâche : il faut la supprimer et la recréer
- Pas d'heure, seulement une date
- Un titre composé uniquement d'espaces est accepté
- L'indication « en retard » est calculée à l'affichage : une page laissée ouverte pendant la nuit ne se met pas à jour toute seule
- Pas de tests automatiques : les vérifications ont été faites à la main
- Testé uniquement dans Chrome

## Améliorations possibles

- Modifier une tâche
- Filtrer les tâches (à faire, terminées, en retard)
- Exporter et importer les tâches en JSON
- Écrire des tests automatiques pour la validation des données
