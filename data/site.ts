import type { Locale, Localized } from './locales';

const portfolioSections = ['games', 'fiction', 'film-tv'] as const;
export type PortfolioSection = (typeof portfolioSections)[number];
export const navSections = [...portfolioSections, 'contact', 'cv'] as const;
export const screenCreditsAnchor = 'other-screen-credits';

type IntroPart = string | { text: string; section: PortfolioSection };

type SiteCopy = {
  name: string;
  role: string;
  description: string;
  introduction: readonly IntroPart[];
  navigation: Record<(typeof navSections)[number], string>;
  menu: string;
  language: string;
  writerCv: string;
  producerCv: string;
  contactLine: string;
  emailLabel: string;
  linkedInLabel: string;
  skip: string;
  explorePortfolio: string;
  exploreFiction: string;
  nextProject: string;
  screenCreditsTitle: string;
  exploreGames: string;
  featuredAction: string;
  openWork: string;
  backToGames: string;
  backToFilm: string;
  excerpt: string;
  about: string;
  educationTitle: string;
  education: readonly { course: string; institution: string; institutionLang?: Locale }[];
  notFoundTitle: string;
  notFoundMessage: string;
  goHome: string;
};

export const siteCopy: Localized<SiteCopy> = {
  en: {
    name: 'Panayot Gaidov',
    role: 'Writer & Narrative Designer | Screenwriter',
    description:
      'Panayot Gaidov writes character-driven stories for games, fiction, and film & television.',
    introduction: [
      'I write character-driven stories for ',
      { text: 'games', section: 'games' },
      ', ',
      { text: 'fiction', section: 'fiction' },
      ', and ',
      { text: 'film & television', section: 'film-tv' },
      '.',
    ],
    navigation: {
      games: 'Games',
      fiction: 'Fiction',
      'film-tv': 'Film & TV',
      contact: 'Contact',
      cv: 'CV',
    },
    menu: 'Menu',
    language: 'Language',
    writerCv: 'Writer CV',
    producerCv: 'Creative Producer CV',
    contactLine: 'For writing work and creative collaborations, get in touch by email or LinkedIn.',
    emailLabel: 'p.gaidov@gmail.com',
    linkedInLabel: 'LinkedIn',
    skip: 'Skip to content',
    explorePortfolio: 'Explore portfolio',
    exploreFiction: 'Explore fiction',
    nextProject: 'Next project',
    screenCreditsTitle: 'Other screen credits',
    exploreGames: 'Explore Games',
    featuredAction: 'Explore the film',
    openWork: 'View project',
    backToGames: 'Back to Games',
    backToFilm: 'Back to Film & TV',
    excerpt: 'Excerpt',
    about:
      'I develop projects from concept and research through writing and production. My work includes a documentary for Bulgarian National Television, a primetime writers’ room and an independent dance film that toured international festivals. I also write literary fiction and design branching narratives.',
    educationTitle: 'Education & training',
    education: [
      { course: 'Advanced Game Writing', institution: 'ELVTR' },
      { course: 'MA Creative Writing', institution: 'Royal Holloway, University of London' },
      { course: 'BA English', institution: 'McGill University' },
    ],
    notFoundTitle: 'Page not found',
    notFoundMessage: 'This page may have moved or the link may be out of date.',
    goHome: 'Back to home',
  },
  bg: {
    name: 'Панайот Гайдов',
    role: 'Писател и наративен дизайнер | Сценарист',
    description:
      'Панайот Гайдов пише истории за игри, художествена литература, кино и телевизия, в които героите са на преден план.',
    introduction: [
      'Героите са в центъра на историите, които пиша за ',
      { text: 'игри', section: 'games' },
      ', ',
      { text: 'художествена литература', section: 'fiction' },
      ', ',
      { text: 'кино и телевизия', section: 'film-tv' },
      '.',
    ],
    navigation: {
      games: 'Игри',
      fiction: 'Литература',
      'film-tv': 'Кино и телевизия',
      contact: 'Контакт',
      cv: 'Автобиография',
    },
    menu: 'Меню',
    language: 'Език',
    writerCv: 'Автобиография на писател',
    producerCv: 'Автобиография на творчески продуцент',
    contactLine:
      'За сценарна работа и творчески проекти можете да ми пишете по имейл или в Линкдин.',
    emailLabel: 'Пиши ми по имейл',
    linkedInLabel: 'Профил в Линкдин',
    skip: 'Към основното съдържание',
    explorePortfolio: 'Разгледай портфолиото',
    exploreFiction: 'Към литературата',
    nextProject: 'Следващ проект',
    screenCreditsTitle: 'Други екранни проекти',
    exploreGames: 'Към игрите',
    featuredAction: 'Повече за филма',
    openWork: 'Към проекта',
    backToGames: 'Обратно към игрите',
    backToFilm: 'Обратно към киното и телевизията',
    excerpt: 'Откъс',
    about:
      'Разработвам проекти от идеята и проучването до писането и продукцията. Сред тях са документален филм за БНТ, работата ми в сценарен екип на сериал за праймтайма и независим танцов филм, показван на международни фестивали. Пиша и художествена проза и създавам истории с разклонен сюжет.',
    educationTitle: 'Образование и курсове',
    education: [
      { course: 'Курс по писане за видеоигри', institution: 'Ел Ви Ти Ар' },
      {
        course: 'Магистратура по творческо писане',
        institution: 'Royal Holloway, University of London',
        institutionLang: 'en',
      },
      {
        course: 'Бакалавър по английска литература',
        institution: 'McGill University',
        institutionLang: 'en',
      },
    ],
    notFoundTitle: 'Страницата не е намерена',
    notFoundMessage: 'Страницата може да е преместена или връзката да е остаряла.',
    goHome: 'Към началната страница',
  },
};

export const contact = {
  email: 'p.gaidov@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/panayotgaidov/',
};

export const cvFiles = {
  writer: '/cv/Panayot-Gaidov-Writer-CV.pdf',
  producer: '/cv/Panayot-Gaidov-CV.pdf',
};

export const pdfDetails: Localized<Record<keyof typeof cvFiles, string>> = {
  en: { writer: 'English PDF · 1 page', producer: 'English PDF · 2 pages' },
  bg: {
    writer: 'Документ на английски · 1 страница',
    producer: 'Документ на английски · 2 страници',
  },
};

export const screenCredits = [
  {
    title: { en: 'The Comforting Hero', bg: 'Героят утешител' },
    credit: {
      en: 'Writer & director · Bulgarian National Television',
      bg: 'Сценарист и режисьор · Българска национална телевизия',
    },
    description: {
      en: 'Pitched, wrote and directed this 54-minute documentary on the enduring legend of a Bulgarian rebel, also leading archival research, casting, interviews, editing and post-production.',
      bg: 'Представих идеята, написах сценария и режисирах този 54-минутен документален филм за легендата за български бунтовник, която се пази и до днес. Ръководих и архивното проучване, подбора на участници, интервютата, монтажа и постпродукцията.',
    },
  },
  {
    title: { en: 'Airport', bg: 'Летище' },
    credit: {
      en: 'Screenwriter · Falconwing Studio / BNT',
      bg: 'Сценарист · Студио „Фолкънуинг“ / БНТ',
    },
    description: {
      en: 'Worked in the first season writers’ room for the 12-part dramedy, developing characters and storylines and revising scripts. Co-wrote the scripts for episodes 9 and 12.',
      bg: 'Работих в сценарния екип на първия сезон на 12-серийния комедийно-драматичен сериал. Разработвах герои и сюжетни линии и редактирах сценарии. Съавтор съм на сценариите за епизоди 9 и 12.',
    },
  },
] satisfies readonly {
  title: Localized<string>;
  credit: Localized<string>;
  description: Localized<string>;
}[];
