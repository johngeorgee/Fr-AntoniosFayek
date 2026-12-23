export interface MemorialCollagePhoto {
  /** Unique identifier used for tracking and CSS overrides. */
  id: string;
  /** Path relative to the Angular public directory. */
  src: string;
  /** Accessible Arabic description of the original photograph. */
  alt: string;
  /** Controls visual prominence in the collage hierarchy. */
  tier: 'prominent' | 'supporting' | 'atmospheric';
  /** Natural or framed CSS aspect-ratio value. */
  aspectRatio: string;
  /** Inline CSS positioning variables so photos can be adjusted without editing markup. */
  layout: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
    width: string;
    rotate: string;
    opacity: number;
    zIndex: number;
    objectPosition: string;
    /** Soft vintage grading intensity (0–100%). */
    sepia: string;
    /** Slight blur in px (kept minimal so historical details stay recognizable). */
    blur?: string;
    /** Blending mode (useful for white-background studio portraits on cream paper). */
    mixBlendMode?: 'normal' | 'multiply';
    /** Subtle warm print frame around the photograph. */
    framed?: boolean;
  };
}

/**
 * Configurable collection of authentic historical photographs of
 * القمص المتنيح أنطونيوس فائق.
 *
 * Replace `src`, adjust `layout`, or reorder items here to update
 * the full-screen background collage without modifying templates.
 */
export const MEMORIAL_COLLAGE_PHOTOS: readonly MemorialCollagePhoto[] = [
  {
    id: 'liturgical-portrait',
    src: '/assets/images/father-antonios-liturgical-portrait.jpg',
    alt: 'صورة رسمية للمتنيح القمص أنطونيوس فائق بملابس الخدمة الكهنوتية حاملاً الصليب',
    tier: 'prominent',
    aspectRatio: '852 / 1280',
    layout: {
      top: '-4vh',
      right: '-3vw',
      width: 'clamp(230px, 28vw, 420px)',
      rotate: '-2.2deg',
      opacity: 0.68,
      zIndex: 3,
      objectPosition: 'center top',
      sepia: '18%',
      framed: true,
    },
  },
  {
    id: 'black-attire-portrait',
    src: '/assets/images/father-antonios-black-attire-portrait.jpg',
    alt: 'صورة تذكارية للمتنيح القمص أنطونيوس فائق بالزي الكهنوتي الأسود حاملاً الصليب',
    tier: 'prominent',
    aspectRatio: '896 / 1200',
    layout: {
      top: '10vh',
      left: '-2.5vw',
      width: 'clamp(210px, 24vw, 370px)',
      rotate: '2.4deg',
      opacity: 0.62,
      zIndex: 3,
      objectPosition: 'center top',
      sepia: '24%',
      mixBlendMode: 'multiply',
      framed: true,
    },
  },
  {
    id: 'memorial-service',
    src: '/assets/images/father-antonios-memorial-service.jpg',
    alt: 'صلاة الجناز وتوديع المتنيح القمص أنطونيوس فائق داخل الكنيسة بحضور الآباء والشعب',
    tier: 'supporting',
    aspectRatio: '2000 / 910',
    layout: {
      bottom: '-4vh',
      left: '6vw',
      width: 'clamp(300px, 44vw, 660px)',
      rotate: '-1.3deg',
      opacity: 0.34,
      zIndex: 2,
      objectPosition: '42% 46%',
      sepia: '42%',
      blur: '0.4px',
      framed: true,
    },
  },
  {
    id: 'memorial-candle',
    src: '/assets/images/father-antonios-memorial-candle.jpg',
    alt: 'شمعة مضاءة في صلاة توديع المتنيح القمص أنطونيوس فائق داخل الكنيسة',
    tier: 'atmospheric',
    aspectRatio: '2000 / 910',
    layout: {
      bottom: '5vh',
      right: '14vw',
      width: 'clamp(280px, 38vw, 560px)',
      rotate: '1.6deg',
      opacity: 0.24,
      zIndex: 1,
      objectPosition: '28% 40%',
      sepia: '55%',
      blur: '0.8px',
      framed: false,
    },
  },
];

export interface UpcomingSection {
  title: string;
  subtitle: string;
}

export const UPCOMING_SECTIONS: readonly UpcomingSection[] = [
  { title: 'السيرة والمسيرة', subtitle: 'محطات حياته وخدمته' },
  { title: 'أرشيف الصور', subtitle: 'ذكريات مصوّرة أصيلة' },
  { title: 'العظات والتأملات', subtitle: 'كلمات باقية للنفس' },
  { title: 'كلمات المحبة', subtitle: 'شهادات أبنائه ومحبيه' },
];
