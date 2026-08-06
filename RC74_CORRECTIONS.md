# RC74 — séparation stricte poste / prise de terre

Correction unique : dans l’onglet **Carte & Implantation**, le repère du poste de transformation utilise désormais exclusivement les coordonnées de géolocalisation de l’ouvrage (`gpsLat` / `gpsLng`, ou celles du 2e ouvrage selon le cas). Le déplacement du schéma de la prise de terre continue d’utiliser exclusivement `implantation.centerLat` / `implantation.centerLng`.

Aucune autre fonctionnalité, règle métier, présentation, synchronisation ou génération de rapport n’a été modifiée.
