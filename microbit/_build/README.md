# Micro:Lab — générateur du site

Le site `microbit/` est un site **multipage statique** : chaque page est un vrai fichier HTML.
Les pages sont produites par ce petit générateur Python à partir de fichiers de données.

## Modifier un contenu

| Pour modifier… | Fichier |
| --- | --- |
| un défi (mission, guide, solution MakeCode) | `data_defis.py` |
| une activité débranchée | `data_debranche.py` |
| un laboratoire, un projet, un parcours | `data_activites.py` |
| un lien ou une ressource | `sources.py` |
| une page (accueil, pensée informatique, programmes…) | `pages.py` |
| la mise en page, le menu, le pied de page | `build.py` |
| l'apparence | `../assets/style.css` |
| les notes, favoris, filtres, simulations | `../assets/app.js` |

Puis régénérer les pages (Python 3.12 ou plus récent) :

```
cd microbit/_build
python3 build.py
```

## Notes personnelles

Les notes, favoris, activités testées et préparations sont enregistrés dans le
`localStorage` du navigateur (clés `microlab:…`). Rien n'est envoyé à un serveur.
La page `carnet.html` permet de les exporter (JSON ou texte), de les importer et de les effacer.

## Solutions MakeCode

Chaque défi contient son programme en JavaScript MakeCode. Sur la page du défi, il est rendu
en blocs par le moteur officiel de MakeCode (iframe `makecode.microbit.org/--docs?render=1`).
Si le réseau bloque MakeCode, le code reste affiché et peut être collé dans MakeCode
(onglet JavaScript, puis retour à Blocs).
