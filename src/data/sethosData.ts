export type EditionId = 'standard' | 'lite';

export type ModalType =
  | null
  | 'download'
  | 'docs'
  | 'community'
  | 'contribute'
  | 'organizations'
  | 'release-notes'
  | 'security'
  | 'legal';

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  detail: string;
  imageUrl: string;
  alt: string;
  spanClass: string;
}

export interface EditionInfo {
  id: EditionId;
  tabLabel: string;
  shortName: string;
  description: string;
  isoSize: string;
  ramIdle: string;
  bootTime: string;
  kernel: string;
  memoryLine: string;
  bootLine: string;
  statusLine: string;
  checksumX64: string;
  checksumArm64: string;
  fileX64: string;
  fileArm64: string;
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCV1vUzIh0mUp93m4fV0SgIvO-PXgGWUydQxpJr3b8IYcw_8kV2jS3dqYIAAvga8AkQa7pw_zwBSF6LtY3E8stlNhxMp4Rz7IqvDh6ryaF44qCESX2zH7dO_TIvibNrDw0YX7YQg4EVHiAPZj58gNd5lDHb0i9GiNiHk7fi43A5UBAgeZ_DCTVFnZQdaKiPHer2QT5DsbZaeF9P285NQTee541-C_XlpQuNzuwyaNACZa1Ly8uRbbENKsb6Zg';

export const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Fonctionnalités', href: '#fonctionnalites' },
  { label: 'Aperçu', href: '#apercu' },
  { label: 'Prérequis', href: '#prerequis' },
  { label: 'Documentation', href: '#ecosysteme' },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'desktop',
    title: 'Bureau épuré',
    description: 'Un espace de travail sans distraction avec dock flottant adaptatif.',
    detail:
      'Compositeur Wayland natif, gestion fine des écrans HiDPI et dock intelligent qui se masque automatiquement lorsque vos applications occupent tout l’espace.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC-lT4qWNls59w3dUOAj1VvbpHWBsZDbDboDPSQPTTpiA22jlcQ2io2m8WmLN8TcETJzrUj63KxLctLjTSI5CALVEORYcoPNZqxuqqoFI3Ht0BnFBAUlr-uVCAajC8GI2rCpPVM6NpXLnyNEv9QvW5NfbOjlAxl99Vymcsq1afR0E6Svhvuy0eTmNWOhaRvhtkrfeZfjXSecvahxvi16eDlu3OWXNU35XzcRPiSuB4zp3Q0OngM9Der',
    alt: 'Aperçu du bureau épuré de SethOS',
    spanClass: 'lg:col-span-2',
  },
  {
    id: 'multitasking',
    title: 'Multitâche & Fenêtres',
    description: 'Pavage intelligent et bureaux virtuels à latence nulle.',
    detail:
      'Basculez entre fenêtres flottantes et agencements en grille au clavier. Jusqu’à 9 bureaux virtuels indépendants avec transition accélérée GPU.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDdGpSRMXiX9R0Xj3S2w92uEXd7F6DIrM9A_rOV4UShTtk1Un0F00ApN1ZVy2DjgJMVVNN0dYcriyhinzTbYTKkZrFj8YkGWCbwWc3EVEVhxsQ70oUEyxSHPXgEPKwULNWFjy4OiC2YhqPJMPAyH4uS_np2FIUa_pb384vOcoWUfk-o8WhN7O6TJaHwMypW67JACwOBuVWZb4hPFOIGtKmAgIg4I8Bjw_lO2T7qDOooJcwGujaZVNBlKl5EYZY',
    alt: 'Aperçu du multitâche et de la gestion des fenêtres sur SethOS',
    spanClass: 'lg:col-span-2',
  },
  {
    id: 'app-menu',
    title: 'Menu d’applications',
    description: 'Lanceur universel indexé en temps réel au clavier.',
    detail:
      'Recherchez vos logiciels, documents locaux, actions système et calculs rapides depuis un raccourci unique (Super + Espace).',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB8v4TdTfPWAq9rHnTvzPMdVvHZ5VTGfpL_abIs19_30ItnGqoh-v38TZLSkX-4xshYCIOQTpHGDJtnJbIXlYJcNtdBEeO5FkVTgMRHPL2szzm29Rte-VJBM4GgbpH9gw04QsF9ZaI64WYWK57Aevo1l_Eq_mdgxGzPQU55_RAhFftZ9QpCYRYwbrdVFRHDdHV8TGCrldSkGVcMxBu03uVYlUlHHAlRKU7lg8jyjq_HL643Bw8RuYEvarI',
    alt: 'Aperçu du menu d’applications SethOS',
    spanClass: 'lg:col-span-2',
  },
  {
    id: 'terminal',
    title: 'Terminal SethOS',
    description: 'Accélération matérielle GPU, onglets natifs et profils Zsh préconfigurés.',
    detail:
      'Rendu typographique ultra-fluide à 120 Hz via Vulkan, séparation horizontale/verticale des panneaux et intégration directe avec les conteneurs OCI.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrByczqh8TGh2ucu5hLER0IatRaZdvmBsld0rTDNBQ_H8qrMHeg6lvCfodh60QbxOYMi3q5Q-YoznS5-6TmFbpaGZwWCntU4bg0BSG2ZBr1wSdxMTs8AXV88fjho73nLdrwnJeevTrt186BK28PMyLICkufbr9SRFxC8j057_8HAUoGtz0YiKGdI7pqw8Gyc-JvMWMhPdcpp49r8zgQFyzO7z7d9GgD8NbEUyH-TmWY3dzBj7hQvX1yGdAw',
    alt: 'Aperçu du Terminal natif SethOS',
    spanClass: 'lg:col-span-3',
  },
  {
    id: 'control-center',
    title: 'Centre de contrôle',
    description: 'Réseau, audio spatial et profils d’alimentation accessibles en un geste.',
    detail:
      'Ajustez le Wi-Fi 6E, le Bluetooth multipoint, la sortie audio PipeWire, la luminosité et les modes Éco / Équilibré / Performance sans ouvrir les paramètres complets.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBHRuSN0FyCeT7fprPOB5dgXMBALCQCFqW8KYoaUNtv7HleJjmMp4k8KTzWatpbRROzlq5edoZcV3xh8FTEqY7uT4msDI9FQwOPTiPlQTZksqBt1ZtLv8b4MNpmVQXBfhbUzSY4_xtJ_YvJYhHYawnpFOq77TgJqmJtPW0N_QCoF5zj4s8dwlZIwF0K7YP8qQI26F2CBCw3G8TFzi_VbIW_wEa7UOF7uB8u4s7_8Y2PQwlQdO4rtS76jc4G6jMszqM',
    alt: 'Aperçu du Centre de contrôle SethOS',
    spanClass: 'lg:col-span-3',
  },
];

export const EDITIONS: Record<EditionId, EditionInfo> = {
  standard: {
    id: 'standard',
    tabLabel: 'Édition Standard • ISO 64-bit',
    shortName: 'Édition Standard',
    description:
      'Édition Standard complète avec suite bureautique, pilotes GPU et assistant local (2,4 Go ISO 64-bit).',
    isoSize: '2,4 Go',
    ramIdle: '380 Mo',
    bootTime: '3,4 s',
    kernel: 'kernel: 6.12-sethos-opt (x86_64)',
    memoryLine: 'memory: 380MB / 16GB (2.3%)',
    bootLine: 'boot_time: 3.4s (systemd-parallel)',
    statusLine: 'status: secured (LUKS2 + Sandbox)',
    checksumX64: '9a4f81c3e2b70d56a418f09c3b1e74285d6c1f09a2b3e4f5c6d7e8a9b0c1d2e3',
    checksumArm64: '7c2e19a8f0b45d67e123c89a4f56b78d9e01a2b3c4d5e6f7a8b9c0d1e2f3a4b5',
    fileX64: 'sethos-desktop-1.0-standard-x86_64.iso',
    fileArm64: 'sethos-desktop-1.0-standard-arm64.iso',
  },
  lite: {
    id: 'lite',
    tabLabel: 'Édition Lite',
    shortName: 'Édition Lite',
    description:
      'Édition Lite minimaliste pour machines légères et conteneurs (1,1 Go ISO 64-bit).',
    isoSize: '1,1 Go',
    ramIdle: '215 Mo',
    bootTime: '2,1 s',
    kernel: 'kernel: 6.12-sethos-lite (x86_64)',
    memoryLine: 'memory: 215MB / 8GB (2.6%)',
    bootLine: 'boot_time: 2.1s (minimal-init)',
    statusLine: 'status: secured (LUKS2 + Firewall)',
    checksumX64: '3d8a22f1c9b04e77d192f64a8c3b20195e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b',
    checksumArm64: '5e1b74d2a8c36f90b241e75c9d4a31206f5e4d3c2b1a0987654321fedcba9876',
    fileX64: 'sethos-desktop-1.0-lite-x86_64.iso',
    fileArm64: 'sethos-desktop-1.0-lite-arm64.iso',
  },
};

export const ECOSYSTEM_CARDS = [
  {
    id: 'productivity',
    title: 'Productivité & Bureautique',
    description:
      'Compatibilité native et fidèle avec vos documents professionnels .docx, .xlsx, .pptx et .pdf dès l’installation.',
    tags: ['.docx', '.xlsx', '.pptx', '.pdf'],
    icon: 'file-text' as const,
  },
  {
    id: 'compatibility',
    title: 'Compatibilité Logicielle',
    description:
      'Exécutez vos applications favorites, conteneurs et chaînes d’outils de développement sans friction ni perte de performance.',
    tags: ['Flatpak', 'OCI / Docker', 'POSIX'],
    icon: 'code' as const,
  },
  {
    id: 'assistant',
    title: 'Assistant Intelligent Intégré',
    description:
      'Une assistance contextuelle directement intégrée au cœur du système pour automatiser vos tâches tout en respectant vos données.',
    tags: ['Exécution locale', 'Raccourci global'],
    icon: 'sparkles' as const,
  },
];

export const BENTO_FEATURES = [
  {
    id: 'boot',
    title: 'Démarrage Instantané',
    description:
      'Initialisation parallèle des services critiques pour un bureau opérationnel en quelques secondes.',
    icon: 'zap' as const,
  },
  {
    id: 'security',
    title: 'Sécurité Renforcée',
    description:
      'Bac à sable strict des applications, chiffrement natif et pare-feu configuré par défaut.',
    icon: 'shield' as const,
  },
  {
    id: 'interface',
    title: 'Interface Intuitive',
    description:
      'Gestes fluides, raccourcis cohérents et typographie lisible sur tous les écrans haute densité.',
    icon: 'layout' as const,
  },
  {
    id: 'sovereignty',
    title: 'Souveraineté & Liberté',
    description:
      'Code source ouvert, zéro télémétrie cachée et contrôle absolu sur vos fichiers locaux.',
    icon: 'unlock' as const,
  },
  {
    id: 'updates',
    title: 'Mises à jour Fluides',
    description:
      'Mises à niveau atomiques en arrière-plan avec retour arrière instantané en cas de besoin.',
    icon: 'refresh' as const,
  },
  {
    id: 'future',
    title: 'Prêt pour l’Avenir',
    description:
      'Support natif de Wayland, Vulkan et des dernières architectures x86_64 et ARM64.',
    icon: 'compass' as const,
  },
];

export const SYSTEM_REQUIREMENTS = [
  { label: 'Processeur', value: 'Dual-Core 2.0 GHz', icon: 'cpu' as const },
  { label: 'Mémoire vive', value: '4 Go min / 8 Go rec.', icon: 'memory' as const },
  { label: 'Stockage', value: '20 Go SSD', icon: 'hard-drive' as const },
  { label: 'Graphismes', value: 'OpenGL 3.3+', icon: 'monitor' as const },
];

export const COMMUNITY_CARDS = [
  {
    id: 'community' as const,
    title: 'Communauté',
    description:
      'Échangez avec des milliers d’utilisateurs francophones, partagez vos astuces et recevez de l’entraide.',
    icon: 'users' as const,
  },
  {
    id: 'contribute' as const,
    title: 'Contribuer',
    description:
      'Explorez nos dépôts Git, soumettez vos correctifs ou participez aux traductions et tests système.',
    icon: 'git' as const,
  },
  {
    id: 'organizations' as const,
    title: 'Organisations',
    description:
      'Déployez SethOS sur votre parc informatique avec support dédié, images personnalisées et gestion centralisée.',
    icon: 'building' as const,
  },
];

export const TERMINAL_COMMANDS: Record<string, string[]> = {
  'sethos --help': [
    'Commandes disponibles :',
    '  sethos --info       Informations noyau et mémoire',
    '  sethos --edition    Détails de l’édition active',
    '  uname -a            Architecture système',
    '  free -h             Utilisation de la mémoire vive',
    '  clear               Effacer l’affichage',
  ],
  'uname -a': [
    'SethOS 6.12-sethos-opt #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux',
  ],
  'free -h': [
    '               total        used        free      shared  buff/cache',
    'Mem:            15Gi       380Mi        13Gi        42Mi       1.8Gi',
    'Swap:          4.0Gi          0B       4.0Gi',
  ],
  'sethos --edition': [
    'release: SethOS Desktop 1.0 (LTS)',
    'desktop: SethOS Shell (Wayland + Vulkan)',
    'updates: atomic-image (rollback enabled)',
  ],
};
