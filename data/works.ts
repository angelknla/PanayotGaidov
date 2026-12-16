import type { StaticImageData } from 'next/image';
import mothersEyes from '../assets/work/mothers-eyes.webp';
import mothersEyesFestival from '../assets/work/mothers-eyes-festival.webp';
import mothersEyesPoster from '../assets/work/mothers-eyes-poster.webp';
import voyvoda from '../assets/work/voyvoda.webp';
import type { Localized } from './locales';
import { fictionExcerpt, missionPitch, type SampleBlock } from './writing';

type WorkCopy = {
  type: string;
  role: string;
  summary: string;
  description: string;
};

type Artwork = {
  src: StaticImageData;
  width: number;
  height: number;
  alt: Localized<string>;
  quality?: number;
};

type WorkLink = { href: string; label: Localized<string> };

type FilmDetails = {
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
  screeningStill: Artwork;
};

type WorkIdentity = {
  slug: string;
  title: string;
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
      sample: readonly SampleBlock[];
      preview: string;
      artwork?: never;
      action?: never;
      facts?: never;
    });

export const featuredWork: IllustratedWork = {
  slug: 'you-have-your-mothers-eyes',
  title: 'You Have Your Mother’s Eyes',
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
    href: 'https://vimeo.com/951938317',
    label: { en: 'Watch on Vimeo', bg: 'Гледай във Vimeo' },
  },
  facts: {
    en: ['Bulgaria', '2022', '5 min 32 sec'],
    bg: ['България', '2022 г.', '5 мин 32 сек'],
  },
  filmDetails: {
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
      title: { en: 'Prix Lumière', bg: 'Prix Lumière' },
      context: { en: 'Cinédanse Caraquet · 2023', bg: 'Cinédanse Caraquet · 2023 г.' },
    },
    links: [
      {
        href: "https://7arts.bg/m/g5369TdL/you-have-your-mother's-eyes",
        label: { en: '7Arts listing', bg: 'Филмът в 7Arts' },
      },
      {
        href: 'https://www.cinedanse.ca/cinedanse-edition-2023-caraquet/prix-lumiere-spectacle/',
        label: { en: 'Cinédanse programme', bg: 'Програмата на Cinédanse' },
      },
      {
        href: 'https://filmfreeway.com/YouHaveYourMothersEyes',
        label: { en: 'FilmFreeway', bg: 'FilmFreeway' },
      },
    ],
    poster: {
      src: mothersEyesPoster,
      width: 720,
      height: 1280,
      quality: 85,
      alt: {
        en: 'Film poster with a close-up of a woman’s face and stained fingers.',
        bg: 'Плакат на филма с близък план на женско лице и изцапани пръсти.',
      },
    },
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

export const otherWorks: readonly Work[] = [
  {
    slug: 'the-making-of-a-voyvoda',
    title: 'The Making of a Voyvoda',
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
          'Млад овчар решава да събере хайдушка чета на Балканите под османска власт. Кой ще му се довери, как ще защити близките си и в какъв водач ще се превърне зависи от избора на играча. Създадох прототипа в Twine със SugarCube 2 и го доработих след тестове с колеги.',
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
      label: { en: 'Play on itch.io', bg: 'Играй в itch.io' },
    },
    facts: {
      en: ['About 20 minutes', 'Four endings', 'Twine / SugarCube 2'],
      bg: ['Около 20 минути', 'Четири финала', 'Twine / SugarCube 2'],
    },
  },
  {
    slug: 'the-great-nefarious-revision',
    title: 'The Great Nefarious Revision',
    copy: {
      en: {
        type: 'Mission pitch',
        role: 'Portfolio writing sample for Ratchet & Clank: Rift Apart',
        summary:
          'A combat mission pitch in which Emperor Nefarious tries to rewrite galactic history.',
        description:
          'An independent portfolio sample for Ratchet & Clank: Rift Apart. The pitch uses Emperor Nefarious’s vanity to turn the Archives on Savali into a fast-paced combat encounter, with his printing press rewriting the galaxy’s history one subject at a time.',
      },
      bg: {
        type: 'Концепция за игрова мисия',
        role: 'Авторски образец за Ratchet & Clank: Rift Apart',
        summary:
          'Концепция за бойна мисия, в която император Нефариъс се опитва да пренапише историята на галактиката.',
        description:
          'Независим авторски образец за Ratchet & Clank: Rift Apart. Суетата на император Нефариъс превръща Архива на Савали в арена на динамична битка, докато неговата печатна машина пренаписва историята на галактиката тема по тема.',
      },
    },
    sample: missionPitch,
    preview:
      "I think, therefore I am. And I think I'm magnificent. Therefore, I am magnificent! It's basic philosophy, really.",
  },
  {
    slug: 'some-of-these-myths-are-true',
    title: 'Some of These Myths are True',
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
        description:
          'Този откъс е от роман с обем 80 000 думи за порастването и за начина, по който гневът се предава между поколенията и оформя идентичността и отношенията ни. Той включва „The Myth of Earth“ и „The Myth of the Many Eyes“.',
      },
    },
    sample: fictionExcerpt,
    preview:
      'The grandmothers’ eyes watched the swelling galaxy, expecting their little girl any minute. I, the Moon waxing, full of premonition, pulled them all in like a tide.',
  },
];

export const works: readonly Work[] = [featuredWork, ...otherWorks];

export const findWork = (slug: string) => works.find((work) => work.slug === slug);
