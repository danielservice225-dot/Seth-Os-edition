# SETH-OS — site de présentation

Ce dépôt contient le site de présentation du projet SETH-OS. Le site n'est pas une preuve de fonctionnement du système : les informations techniques doivent être confirmées dans les dépôts sources et par des tests.

## État technique affiché

La base de référence actuellement documentée dans [le dépôt sethOS](https://github.com/danielservice225-dot/sethOS) vise Ubuntu 24.04 LTS (Noble), AMD64, avec une image live de démonstration et XFCE. La configuration de construction désactive l'installateur disque. La construction ISO n'est pas encore validée et aucune image publique vérifiée n'est disponible.

Le dépôt [SethOS-Developer-Edition](https://github.com/danielservice225-dot/SethOS-Developer-Edition) contient des travaux expérimentaux distincts : prototype de bureau Rust et workspace de crates. Les résultats CI de ces branches ne doivent pas être présentés comme la validation d'une ISO Ubuntu, d'une installation complète ou d'un système utilisable sur matériel réel.

## Registre de preuve

La documentation technique et la matrice de statut sont maintenues dans [docs/FEATURE-STATUS.md du dépôt principal](https://github.com/danielservice225-dot/sethOS/blob/main/docs/FEATURE-STATUS.md).

## Règles éditoriales

- Ne jamais publier de taille ISO, checksum, version de noyau ou mesure de performance sans fichier ou mesure vérifiable.
- Ne pas annoncer une fonction parce qu'elle est seulement planifiée ou représentée dans une maquette.
- Distinguer les fonctions configurées, compilées, testées en VM et validées sur matériel.
- Toute modification du système doit être accompagnée d'une mise à jour de sa documentation.
