# Fête de la techno — générateur du site

Site multipage statique généré par `build.py` à partir de `data.py`.

| Pour modifier… | Fichier |
| --- | --- |
| un projet (besoin, étapes, vigilance, vidéo, lien MakeCode) | `data.py` → `PROJETS` |
| un module EDU:BIT ou un chapitre du livre | `data.py` → `MODULES`, `CHAPITRES` |
| un projet REKA:BIT, une activité Makey Makey, un défi, un objet technique | `data2.py` → `PROJETS_REKA`, `MAKEY`, `DEFIS`, `OBJETS` |
| la mise en page, le menu, les pages | `build.py` |
| l'apparence | `../assets/style.css` |
| notes, cases à cocher, filtres, vidéos, simulateur | `../assets/app.js` |

Régénérer : `cd fete-techno/_build && python3 build.py`

Notes, cases cochées et progression sont stockées dans le `localStorage` (clés `fetetechno:…`).
