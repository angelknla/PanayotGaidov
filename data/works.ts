import type { StaticImageData } from 'next/image';
import mothersEyes from '../assets/work/mothers-eyes.webp';
import mothersEyesFestival from '../assets/work/mothers-eyes-festival.webp';
import mothersEyesPoster from '../assets/work/mothers-eyes-poster.webp';
import mothersEyesPosterBg from '../assets/work/mothers-eyes-poster-bg.webp';
import voyvoda from '../assets/work/voyvoda.webp';
import type { Localized } from './locales';
import type { PortfolioSection } from './site';
import {
  fictionExcerpt,
  missionOpening,
  missionPitch,
  type SampleBlock,
  type SampleRun,
} from './writing';
import {
  earthChapterBg,
  eyesChapterBg,
  fictionPreviewBg,
  missionPreviewBg,
  nefariousTitle,
} from './writing.bg';

type WorkCopy = {
  type: string;
  summary: string;
  role?: string;
  description?: string;
};

type Artwork = {
  src: StaticImageData;
  width: number;
  height: number;
  alt: Localized<string>;
  quality?: number;
};

type WorkLink = { href: string; label: Localized<string>; newTab?: boolean };

type FilmDetails = {
  vimeoId: number;
  previewStartSeconds: number;
  posterPreviewStartSeconds: number;
  screeningPreviewStartSeconds: number;
  heading: Localized<string>;
  castHeading: Localized<string>;
  cast: readonly { name: Localized<string>; character: Localized<string> }[];
  award: {
    label: Localized<string>;
    title: Localized<string>;
  };
  screening: {
    label: Localized<string>;
    title: Localized<string>;
    context: Localized<string>;
  };
  links: readonly WorkLink[];
  poster: Artwork;
  posterBg: StaticImageData;
  screeningStill: Artwork;
};

type WorkIdentity = {
  slug: string;
  title: Localized<string>;
  section: PortfolioSection;
  copy: Localized<WorkCopy>;
};

type IllustratedWork = WorkIdentity & {
  artwork: Artwork;
  action: WorkLink;
  facts: Localized<readonly string[]>;
  filmDetails?: FilmDetails;
  sample?: never;
};

export type Work =
  | IllustratedWork
  | (WorkIdentity & {
      sample: Localized<readonly SampleBlock[]>;
      opening?: Localized<readonly SampleRun[]>;
      preview: Localized<string>;
      artwork?: never;
      action?: never;
      facts?: never;
    });

const mothersEyesVimeoId = 951938317;

export const featuredWork: IllustratedWork = {
  slug: 'you-have-your-mothers-eyes',
  title: { en: 'You Have Your Mother’s Eyes', bg: 'Имаш очите на майка си' },
  section: 'film-tv',
  copy: {
    en: {
      type: 'Screendance short',
      role: 'Writer, producer & director',
      summary:
        'A woman’s party preparations turn into a nightmare when a spilled cup of coffee wakes her mother’s ghost.',
      description:
        'A woman is getting ready for a party when a guest arrives early with a camera. Startled, she spills her coffee and wakes the ghost of her mother. The encounter turns into a surreal nightmare, revealing how closely the two are still bound and how much of the past lives on in the present.',
    },
    bg: {
      type: 'Късометражен танцов филм',
      role: 'Сценарист, продуцент и режисьор',
      summary:
        'Подготовката за парти се превръща в кошмар, когато чаша разлято кафе пробужда призрака на майката.',
      description:
        'Една жена се подготвя за парти, когато гост с камера пристига по-рано от очакваното. Изненадана, тя разлива чаша кафе и пробужда призрака на майка си. Срещата се превръща в сюрреалистичен кошмар, който разкрива колко дълбока остава връзката им и как миналото продължава да живее в настоящето.',
    },
  },
  artwork: {
    src: mothersEyes,
    width: 1920,
    height: 1080,
    quality: 90,
    alt: {
      en: 'A woman in white gloves stirs coffee in a white cup.',
      bg: 'Жена с бели ръкавици разбърква кафе в бяла чаша.',
    },
  },
  action: {
    href: `https://vimeo.com/${mothersEyesVimeoId}`,
    label: { en: 'Watch on Vimeo', bg: 'Гледай филма' },
  },
  facts: {
    en: ['Bulgaria', '2022', '5 min 32 sec'],
    bg: ['България', '2022 г.', '5 мин 32 сек'],
  },
  filmDetails: {
    vimeoId: mothersEyesVimeoId,
    previewStartSeconds: 1,
    posterPreviewStartSeconds: 80,
    screeningPreviewStartSeconds: 195,
    heading: { en: 'Cast and screenings', bg: 'Актьорски състав и прожекции' },
    castHeading: { en: 'Cast', bg: 'Актьорски състав' },
    cast: [
      {
        name: { en: 'Ana Petkova', bg: 'Ана Петкова' },
        character: { en: 'The daughter', bg: 'Дъщерята' },
      },
      {
        name: { en: 'Gergana Dimitrova', bg: 'Гергана Димитрова' },
        character: { en: 'The mother', bg: 'Майката' },
      },
    ],
    award: {
      label: { en: 'Award winner', bg: 'Носител на награда' },
      title: { en: 'Bulgarian Screendance Award', bg: 'Българска награда за танц на екран' },
    },
    screening: {
      label: { en: 'Festival screening', bg: 'Фестивална прожекция' },
      title: { en: 'Prix Lumière', bg: 'Награда „Люмиер“' },
      context: { en: 'Cinédanse Caraquet · 2023', bg: '„Синеданс“, Каракет · 2023 г.' },
    },
    links: [
      {
        href: "https://7arts.bg/m/g5369TdL/you-have-your-mother's-eyes",
        label: { en: '7Arts listing', bg: 'Страница на филма' },
      },
      {
        href: 'https://www.cinedanse.ca/cinedanse-edition-2023-caraquet/prix-lumiere-spectacle/',
        label: { en: 'Cinédanse programme', bg: 'Фестивална програма' },
      },
      {
        href: 'https://filmfreeway.com/YouHaveYourMothersEyes',
        label: { en: 'FilmFreeway', bg: 'Фестивален профил' },
      },
    ],
    poster: {
      src: mothersEyesPoster,
      width: 720,
      height: 1280,
      quality: 85,
      alt: {
        en: 'Film poster with a close-up of a woman’s face and stained fingers.',
        bg: 'Плакат на „Имаш очите на майка си“ с близък план на женско лице и изцапани пръсти.',
      },
    },
    posterBg: mothersEyesPosterBg,
    screeningStill: {
      src: mothersEyesFestival,
      width: 1331,
      height: 748,
      quality: 85,
      alt: {
        en: 'A heeled boot beside a dark spill on the floor.',
        bg: 'Бота с ток до тъмно разлято петно на пода.',
      },
    },
  },
};

export const works: readonly Work[] = [
  {
    slug: 'the-making-of-a-voyvoda',
    title: { en: 'The Making of a Voyvoda', bg: 'Раждането на войвода' },
    section: 'games',
    copy: {
      en: {
        type: 'Playable narrative prototype',
        role: 'Creator & narrative designer',
        summary: 'A branching historical RPG about the making of a folk hero in the 1790s Balkans.',
        description:
          'A young shepherd sets out to form a rebel band in the Ottoman-ruled Balkans. Who trusts him, how he protects his loved ones and the kind of leader he becomes depend on the player’s choices. I designed and built the playable prototype in Twine with SugarCube 2, then refined it through peer playtesting.',
      },
      bg: {
        type: 'Интерактивен прототип',
        role: 'Автор и наративен дизайнер',
        summary:
          'Историческа ролева игра с разклонен сюжет за раждането на народен герой на Балканите през 1790-те.',
        description:
          'Млад овчар решава да събере хайдушка чета на Балканите под османска власт. Кой ще му се довери, как ще защити близките си и в какъв водач ще се превърне зависи от избора на играча. Създадох прототипа в „Туайн“ със „Шугъркюб 2“ и го доработих след тестове с колеги.',
      },
    },
    artwork: {
      src: voyvoda,
      width: 1440,
      height: 810,
      alt: {
        en: 'Sepia illustration of a rider and a rebel band by a stone bridge.',
        bg: 'Илюстрация в сепия на конник и хайдушка чета до каменен мост.',
      },
    },
    action: {
      href: 'https://pgaidov.itch.io/the-making-of-a-voyvoda',
      label: { en: 'Play here', bg: 'Играй тук' },
      newTab: true,
    },
    facts: {
      en: ['About 20 minutes', 'Four endings', 'Twine / SugarCube 2'],
      bg: ['Около 20 минути', 'Четири финала', 'Туайн / Шугъркюб 2'],
    },
  },
  {
    slug: 'the-great-nefarious-revision',
    title: { en: nefariousTitle, bg: nefariousTitle },
    section: 'games',
    copy: {
      en: {
        type: 'Mission pitch',
        summary:
          'A combat mission pitch in which Emperor Nefarious tries to rewrite galactic history.',
      },
      bg: {
        type: 'Концепция за игрова мисия',
        summary:
          'Концепция за бойна мисия, в която император Нефариъс се опитва да пренапише историята на галактиката.',
      },
    },
    opening: missionOpening,
    sample: missionPitch,
    preview: {
      en: "I think, therefore I am. And I think I'm magnificent. Therefore, I am magnificent! It's basic philosophy, really.",
      bg: missionPreviewBg,
    },
  },
  {
    slug: 'some-of-these-myths-are-true',
    title: { en: 'Some of These Myths are True', bg: 'Някои от тези митове са истина' },
    section: 'fiction',
    copy: {
      en: {
        type: 'Literary fiction',
        role: 'Author · novel excerpt',
        summary: 'An excerpt from a coming-of-age novel about family, anger and identity.',
        description:
          'This excerpt comes from an 80,000-word coming-of-age manuscript about how anger passes between generations and shapes identity and relationships. The selection includes “The Myth of Earth” and “The Myth of the Many Eyes.”',
      },
      bg: {
        type: 'Художествена проза',
        role: 'Автор · откъс от роман',
        summary: 'Откъс от роман за порастването, семейството, гнева и идентичността.',
        description: `Този откъс е от роман с обем 80 000 думи за порастването и за начина, по който гневът се предава между поколенията и оформя идентичността и отношенията ни. Той включва „${earthChapterBg}“ и „${eyesChapterBg}“.`,
      },
    },
    sample: fictionExcerpt,
    preview: {
      en: 'The grandmothers’ eyes watched the swelling galaxy, expecting their little girl any minute. I, the Moon waxing, full of premonition, pulled them all in like a tide.',
      bg: fictionPreviewBg,
    },
  },
  featuredWork,
];

export const findWork = (slug: string) => works.find((work) => work.slug === slug);

export const findNextWork = (slug: string) => {
  const index = works.findIndex((work) => work.slug === slug);
  if (index === -1) return;
  return works.at(index + 1);
};
