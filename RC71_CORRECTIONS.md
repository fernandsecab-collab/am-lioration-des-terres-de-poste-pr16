# RC71 — Synchronisation Pro autonome

## Ajouts
- Passerelle bidirectionnelle locale intégrée au logiciel bureau.
- Détection automatique du dossier Google Drive sur Windows.
- Création automatique des dossiers `A_importer`, `Traites`, `Vers_terrain`, `Vers_terrain_traite`, `Pieces_jointes` et `Conflits`.
- Packages versionnés `SECAB_SYNC_V2` avec UUID, version, empreinte SHA-256, origine et type d’opération.
- Envoi automatique des changements bureau vers le terrain toutes les 15 secondes.
- Réception automatique des changements terrain vers le bureau.
- Reprise automatique au retour d’Internet.
- Écriture atomique pour éviter les fichiers partiels.
- Conservation des mécanismes RC70 et des imports de secours.

## Limite imposée par Android
Android exige une autorisation système au premier accès à un dossier partagé. Cette confirmation de sécurité ne peut pas être supprimée par le logiciel. Une fois accordée, elle reste mémorisée.
