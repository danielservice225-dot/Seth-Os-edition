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
    description: "Illustration conceptuelle d'un bureau ; le dock SethOS n'est pas intégré à la version de référence.",
    detail:
      "Aperçu conceptuel de l'interface visée. Le compositeur Wayland et le dock SethOS ne sont pas intégrés dans la configuration Ubuntu actuellement versionnée.",
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC-lT4qWNls59w3dUOAj1VvbpHWBsZDbDboDPSQPTTpiA22jlcQ2io2m8WmLN8TcETJzrUj63KxLctLjTSI5CALVEORYcoPNZqxuqqoFI3Ht0BnFBAUlr-uVCAajC8GI2rCpPVM6NpXLnyNEv9QvW5NfbOjlAxl99Vymcsq1afR0E6Svhvuy0eTmNWOhaRvhtkrfeZfjXSecvahxvi16eDlu3OWXNU35XzcRPiSuB4zp3Q0OngM9Der',
    alt: 'Aperçu du bureau épuré de SethOS',
    spanClass: 'lg:col-span-2',
  },
  {
    id: 'multitasking',
    title: 'Multitâche & Fenêtres',
    description: "Maquette d'une organisation des fenêtres ; cette fonction n'est pas encore validée.",
    detail:
      "Les fonctions de gestion avancée des fenêtres sont des objectifs d'interface ; elles ne sont pas validées dans une image SethOS.",
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDdGpSRMXiX9R0Xj3S2w92uEXd7F6DIrM9A_rOV4UShTtk1Un0F00ApN1ZVy2DjgJMVVNN0dYcriyhinzTbYTKkZrFj8YkGWCbwWc3EVEVhxsQ70oUEyxSHPXgEPKwULNWFjy4OiC2YhqPJMPAyH4uS_np2FIUa_pb384vOcoWUfk-o8WhN7O6TJaHwMypW67JACwOBuVWZb4hPFOIGtKmAgIg4I8Bjw_lO2T7qDOooJcwGujaZVNBlKl5EYZY',
    alt: 'Aperçu du multitâche et de la gestion des fenêtres sur SethOS',
    spanClass: 'lg:col-span-2',
  },
  {
    id: 'app-menu',
    title: 'Menu d’applications',
    description: "Concept de lanceur d'applications ; aucun lanceur SethOS propre n'est actuellement intégré.",
    detail:
      "Maquette de lanceur d'applications. Aucun lanceur SethOS propre n'est actuellement intégré à la base Ubuntu de référence.",
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB8v4TdTfPWAq9rHnTvzPMdVvHZ5VTGfpL_abIs19_30ItnGqoh-v38TZLSkX-4xshYCIOQTpHGDJtnJbIXlYJcNtdBEeO5FkVTgMRHPL2szzm29Rte-VJBM4GgbpH9gw04QsF9ZaI64WYWK57Aevo1l_Eq_mdgxGzPQU55_RAhFftZ9QpCYRYwbrdVFRHDdHV8TGCrldSkGVcMxBu03uVYlUlHHAlRKU7lg8jyjq_HL643Bw8RuYEvarI',
    alt: 'Aperçu du menu d’applications SethOS',
    spanClass: 'lg:col-span-2',
  },
  {
    id: 'terminal',
    title: 'Terminal SethOS',
    description: "Maquette visuelle du terminal ; le terminal présenté n'est pas une application système SethOS.",
    detail:
      "L'interface terminal présentée est illustrative. La configuration actuelle prévoit le terminal XFCE standard ; aucune accélération Vulkan spécifique SethOS n'est démontrée.",
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrByczqh8TGh2ucu5hLER0IatRaZdvmBsld0rTDNBQ_H8qrMHeg6lvCfodh60QbxOYMi3q5Q-YoznS5-6TmFbpaGZwWCntU4bg0BSG2ZBr1wSdxMTs8AXV88fjho73nLdrwnJeevTrt186BK28PMyLICkufbr9SRFxC8j057_8HAUoGtz0YiKGdI7pqw8Gyc-JvMWMhPdcpp49r8zgQFyzO7z7d9GgD8NbEUyH-TmWY3dzBj7hQvX1yGdAw',
    alt: 'Aperçu du Terminal natif SethOS',
    spanClass: 'lg:col-span-3',
  },
  {
    id: 'control-center',
    title: 'Centre de contrôle',
    description: 'Concept de panneau de réglages ; les fonctions et le matériel compatibles restent à tester.',
    detail:
      'Les réglages réseau et Bluetooth reposent sur les paquets Ubuntu prévus. Les fonctions avancées et la compatibilité matérielle restent à tester.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBHRuSN0FyCeT7fprPOB5dgXMBALCQCFqW8KYoaUNtv7HleJjmMp4k8KTzWatpbRROzlq5edoZcV3xh8FTEqY7uT4msDI9FQwOPTiPlQTZksqBt1ZtLv8b4MNpmVQXBfhbUzSY4_xtJ_YvJYhHYawnpFOq77TgJqmJtPW0N_QCoF5zj4s8dwlZIwF0K7YP8qQI26F2CBCw3G8TFzi_VbIW_wEa7UOF7uB8u4s7_8Y2PQwlQdO4rtS76jc4G6jMszqM',
    alt: 'Aperçu du Centre de contrôle SethOS',
    spanClass: 'lg:col-span-3',
  },
];

export const EDITIONS: Record<EditionId, EditionInfo> = {
  standard: {
    id: 'standard',
    tabLabel: 'Prototype Ubuntu · AMD64',
    shortName: 'Édition Standard',
    description:
      "Édition de référence envisagée sur Ubuntu 24.04 LTS. Aucune ISO publique validée n'est disponible.",
    isoSize: 'Non publié',
    ramIdle: 'Non mesuré',
    bootTime: 'Non mesuré',
    kernel: "kernel: version Ubuntu à relever dans l'image",
    memoryLine: 'memory: mesure non disponible',
    bootLine: 'boot_time: mesure non disponible',
    statusLine: 'status: chiffrement et sandbox non validés',
    checksumX64: 'Non publié',
    checksumArm64: 'Non publié',
    fileX64: 'Aucune ISO publiée',
    fileArm64: 'Non pris en charge',
  },
  lite: {
    id: 'lite',
    tabLabel: 'Édition Lite · planifiée',
    shortName: 'Édition Lite · planifiée',
    description:
      'Édition Lite · planifiée minimaliste pour machines légères et conteneurs (Non publié ISO 64-bit).',
    isoSize: 'Non publié',
    ramIdle: 'Non mesuré',
    bootTime: 'Non mesuré',
    kernel: "kernel: version Ubuntu à relever dans l'image",
    memoryLine: 'memory: mesure non disponible',
    bootLine: 'boot_time: mesure non disponible',
    statusLine: 'status: sécurité à auditer',
    checksumX64: 'Non publié',
    checksumArm64: 'Non publié',
    fileX64: 'Aucune ISO publiée',
    fileArm64: 'Non pris en charge',
  },
};

export const ECOSYSTEM_CARDS = [
  {
    id: 'productivity',
    title: 'Productivité & Bureautique',
    description:
      'Les applications bureautiques ne sont pas encore incluses dans la configuration de base actuellement versionnée.',
    tags: ['.docx', '.xlsx', '.pptx', '.pdf'], 
    icon: 'file-text' as const,
  },
  {
    id: 'compatibility',
    title: 'Compatibilité Logicielle',
    description:
      'La base prévoit des outils Linux et de développement ; les applications et conteneurs spécifiques restent à intégrer et tester.',
    tags: ['Étude future', 'À intégrer', 'À valider'], 
    icon: 'code' as const,
  },
  {
    id: 'assistant',
    title: 'Assistant IA — objectif futur',
    description:
      'Assistant IA : objectif futur, pas de composant intégré démontré dans le dépôt de référence.',
    tags: ['Exécution locale', 'Raccourci global'], 
    icon: 'sparkles' as const,
  },
];

export const BENTO_FEATURES = [
  {
    id: 'boot',
    title: 'Démarrage — à mesurer',
    description:
      "La durée de démarrage n'a pas encore été mesurée avec un protocole reproductible.",
    icon: 'zap' as const,
  },
  {
    id: 'security',
    title: 'Sécurité — à auditer',
    description:
      'Les mécanismes de sandbox et le chiffrement par défaut ne sont pas démontrés. La configuration de sécurité doit être auditée.',
    icon: 'shield' as const,
  },
  {
    id: 'interface',
    title: 'Interface — en conception',
    description:
      "L'ergonomie du bureau est un objectif de conception ; aucune interface SethOS complète n'est validée dans la base actuelle.",
    icon: 'layout' as const,
  },
  {
    id: 'sovereignty',
    title: 'Souveraineté & Liberté',
    description:
      'Le projet vise la transparence. Les composants et flux de données devront être audités avant toute garantie de confidentialité.',
    icon: 'unlock' as const,
  },
  {
    id: 'updates',
    title: 'Mises à jour — à définir',
    description:
      "Aucun système de mise à jour atomique ou de retour arrière n'est actuellement démontré.",
    icon: 'refresh' as const,
  },
  {
    id: 'future',
    title: 'Compatibilité — à valider',
    description:
      'La configuration de référence cible actuellement AMD64 et XFCE ; Wayland, Vulkan et ARM64 ne sont pas validés.',
    icon: 'compass' as const,
  },
];

export const SYSTEM_REQUIREMENTS = [
  { label: 'Processeur', value: 'À déterminer après tests', icon: 'cpu' as const },
  { label: 'Mémoire vive', value: 'À mesurer', icon: 'memory' as const },
  { label: 'Stockage', value: 'À confirmer', icon: 'hard-drive' as const },
  { label: 'Graphismes', value: 'À confirmer', icon: 'monitor' as const },
];

export const COMMUNITY_CARDS = [
  {
    id: 'community' as const,
    title: 'Communauté',
    description:
      "Communauté en construction ; aucun nombre d'utilisateurs ne peut être annoncé.",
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
      "Offre organisationnelle envisagée ; aucun service de support ou de gestion centralisée n'est actuellement publié.",
    icon: 'building' as const,
  },
];

export const TERMINAL_COMMANDS: Record<string, string[]> = {
  'sethos --help': [
    'Simulation de documentation — ce terminal ne lance aucune commande réelle :',
    '  sethos --info       commande prévue, non implémentée',
    '  sethos --edition    commande prévue, non implémentée',
    '  uname -a            Architecture système',
    '  free -h             Utilisation de la mémoire vive',
    '  clear               Effacer l’affichage',
  ],
  'uname -a': [
    "La version du noyau dépendra de l'image Ubuntu construite et devra être relevée sur le système démarré.",
  ],
  'free -h': [
    '               total        used        free      shared  buff/cache',
    'RAM : aucune mesure réelle disponible',
    'Swap : dépendra de la configuration finale',
  ],
  'sethos --edition': [
    'release: aucune version stable publiée',
    'desktop: XFCE prévu dans la configuration Ubuntu',
    'updates: politique de mise à jour à documenter',
  ],
};
