# RC69 — déplacement natif du 2e ouvrage

## Cause corrigée
La RC68 déclarait le marqueur `draggable`, puis désactivait immédiatement le moteur Leaflet avec `marker.dragging.disable()`. Un second moteur fondé sur `pointerdown/pointermove` devait prendre le relais. Dans Electron, le `divIcon` complexe et sa zone HTML pouvaient intercepter ou filtrer le démarrage du pointeur : aucun des deux moteurs ne déplaçait alors réellement l’ouvrage.

## Correction
- suppression complète du gestionnaire Pointer Events personnalisé ;
- réactivation explicite de `marker.dragging.enable()` ;
- utilisation exclusive de `dragstart`, `drag` et `dragend` Leaflet ;
- aucune mise à jour React pendant le déplacement ;
- enregistrement unique des coordonnées au relâchement ;
- désactivation du déplacement de la carte pendant le drag ;
- tous les enfants visuels du symbole ignorent les événements pour que le marqueur soit toujours la cible ;
- conservation des coordonnées GPS d’origine et mémorisation de la position manuelle à 8 décimales.
