![Logo officiel SETH-OS](https://img.recraft.ai/icyTC5RpShxOzlm12hCBGINRROQ43YWMTuZjtGN_A_Q/raw:1/plain/abs://prod/images/59a17676-b105-4450-9907-ce1d4438bc34)

# SETH-OS

**SETH-OS est un projet de distribution Linux initié en Côte d’Ivoire, avec l’ambition de proposer un système accessible, personnalisable et utile aux utilisateurs du monde entier.**

Le projet vise notamment les étudiants, les particuliers, les professionnels et les développeurs. Son développement s’appuie sur des composants Linux existants et maintenus : SETH-OS n’est pas présenté comme un noyau Linux écrit entièrement de zéro.

> **Transparence :** cette page distingue les objectifs du projet, les éléments décrits dans les dépôts et les fonctionnalités qui restent à valider. Une fonctionnalité prévue n’est pas automatiquement une fonctionnalité disponible.

## Identité du projet

- **Nom :** SETH-OS
- **Origine du projet :** Côte d’Ivoire
- **Initiateur :** Tanon Seth Daniel Ephraim
- **Type :** projet de distribution GNU/Linux personnalisée
- **Public visé :** utilisateurs débutants et expérimentés, étudiants, familles, professionnels et développeurs
- **Architecture initialement ciblée :** x86_64 / AMD64
- **Langue de travail prioritaire :** français
- **Ambition :** construire un système maintenable, évolutif et utilisable au-delà de la Côte d’Ivoire.

## Vision et objectifs

SETH-OS cherche à réunir une expérience de bureau claire, des logiciels utiles et une configuration adaptée à différents niveaux de matériel.

Les orientations documentées dans le projet principal comprennent :

- une édition **Lite** basée sur XFCE, destinée en priorité aux ordinateurs modestes ;
- une édition **Standard** basée sur KDE Plasma, envisagée pour les machines plus puissantes ;
- une expérience française au départ, avec une extension progressive des langues ;
- une sélection d’applications maintenues et une gestion logicielle basée sur les outils Linux existants ;
- des ressources documentaires utilisables hors ligne ;
- des outils de diagnostic et de partage sur réseau local ;
- un assistant **SETH AI** envisagé avec des options en ligne et locales, sous contrôle de l’utilisateur.

Ces points décrivent la direction du produit. Ils ne signifient pas que toutes ces fonctions sont déjà intégrées ou validées dans une version publique.

## État technique connu

Le travail est réparti dans plusieurs dépôts GitHub qui ne décrivent pas exactement la même base technique.

### 1. Dépôt principal — vision et plan du produit

Le dépôt [Seth-Os](https://github.com/danielservice225-dot/Seth-Os) documente une distribution personnalisée dont la base envisagée est une version Ubuntu LTS maintenue. Il contient notamment une évaluation de faisabilité et une feuille de route.

La feuille de route précise que le choix exact de la version de base doit être confirmé après vérification de la compatibilité des outils. Elle distingue les objectifs de développement des étapes réellement terminées.

### 2. Developer Edition — piste technique Debian

Le dépôt [SethOS-Developer-Edition](https://github.com/danielservice225-dot/SethOS-Developer-Edition) décrit une autre piste technique : **Debian 13 Trixie, AMD64**, avec Debian Live Build, un environnement XFCE personnalisé et le SethOS Workbench.

Son README décrit :
- une compilation de l’image ISO via GitHub Actions ou un script local ;
- des composants de démarrage BIOS et UEFI ;
- un environnement graphique XFCE ;
- l’intégration de l’installateur Debian ;
- la génération annoncée d’une image `SethOS-1.0-amd64.iso` et de son fichier SHA-256.

**Point important :** cette piste Debian est distincte de la base Ubuntu LTS envisagée dans le dépôt principal. La documentation de compilation ne suffit pas, à elle seule, à prouver que l’image fonctionne correctement sur tous les ordinateurs. Les tests de démarrage, d’installation, de réseau, de son, de graphismes et de compatibilité matérielle doivent être réalisés et consignés.

## Performances et compatibilité

La priorité est l’architecture 64 bits (AMD64). Les besoins réels dépendront de l’environnement de bureau, des applications et des services activés.

Le document de faisabilité du projet principal considère :
- **4 Go de RAM ou plus** comme cible pratique initiale, à confirmer par des essais ;
- **2 Go de RAM** comme objectif expérimental pour une édition légère, et non comme garantie de confort ;
- l’IA locale comme une fonction optionnelle dépendante du processeur, de la mémoire et du modèle utilisé.

Aucune compatibilité universelle avec tous les anciens PC ne doit être annoncée sans essais sur des machines physiques représentatives.

## Principes de développement

1. **Simplicité :** privilégier une interface compréhensible et cohérente.
2. **Légèreté :** limiter les services et applications inutiles dans l’édition Lite.
3. **Sécurité :** conserver les mécanismes de mises à jour et les composants maintenus en amont.
4. **Confidentialité :** l’utilisation d’un service d’IA distant doit être explicite ; les fichiers personnels ne doivent pas être envoyés sans action claire de l’utilisateur.
5. **Accessibilité :** donner la priorité au français et améliorer progressivement la prise en charge d’autres langues.
6. **Fiabilité :** tester les images dans des machines virtuelles puis sur du matériel réel.
7. **Honnêteté :** publier les limites connues et ne déclarer une fonction terminée qu’après validation.

## Feuille de route générale

- Stabiliser et documenter une base technique cohérente.
- Construire une première édition Lite amorçable et installable.
- Tester le démarrage, l’installation, les mises à jour et les périphériques.
- Mesurer les performances sur plusieurs profils matériels.
- Développer progressivement les outils propres à SETH-OS.
- Évaluer les fonctions d’IA en ligne et locale avec des contrôles de confidentialité.
- Préparer l’édition Standard après stabilisation de la base.
- Organiser une bêta publique et publier les sommes de contrôle, notes de version et problèmes connus.

## Dépôts officiels

- [SETH-OS — dépôt principal](https://github.com/danielservice225-dot/Seth-Os)
- [SETHOS Developer Edition](https://github.com/danielservice225-dot/SethOS-Developer-Edition)
- [SETH-OS Edition — dépôt de présentation](https://github.com/danielservice225-dot/Seth-Os-edition)

## Contribution

Les contributions peuvent porter sur la documentation, les tests, la compatibilité matérielle, les traductions, l’expérience de bureau et les outils du système. Toute contribution doit préciser ce qui a été réellement testé et sur quel environnement.

---

**SETH-OS — Un projet technologique initié en Côte d’Ivoire, pensé pour le monde.**
