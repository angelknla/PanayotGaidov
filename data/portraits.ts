import candid from '../assets/portraits/panayot-candid.webp';
import notebook from '../assets/portraits/panayot-notebook.webp';
import seated from '../assets/portraits/panayot-seated.webp';
import seatedMobile from '../assets/portraits/panayot-seated-mobile.webp';

export const portraits = {
  hero: {
    src: seated,
    width: 3000,
    height: 2004,
    mobile: {
      src: seatedMobile,
      width: 1380,
      height: 1780,
    },
    alt: {
      en: 'Panayot Gaidov seated in a white jacket, looking toward the light.',
      bg: 'Панайот Гайдов с бяло сако, седнал и обърнат към светлината.',
    },
  },
  about: [
    {
      src: candid,
      width: 1440,
      height: 1800,
      alt: {
        en: 'Panayot laughing as he leans on the back of a chair.',
        bg: 'Панайот се смее, подпрян на облегалката на стол.',
      },
    },
    {
      src: notebook,
      width: 1440,
      height: 1800,
      alt: {
        en: 'Panayot looking down at an open notebook, pen in hand.',
        bg: 'Панайот гледа отворен бележник с химикал в ръка.',
      },
    },
  ],
} as const;
