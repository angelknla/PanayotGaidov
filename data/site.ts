import type { Localized } from './locales';

export const navSections = ['work', 'about', 'contact'] as const;

type SiteCopy = {
  name: string;
  role: string;
  description: string;
  introduction: string;
  navigation: Record<(typeof navSections)[number], string>;
  menu: string;
  language: string;
  cv: string;
  writerCv: string;
  fullCv: string;
  contactLine: string;
  skip: string;
  viewScreenCredits: string;
  workTitle: string;
  featuredAction: string;
  screenCredits: string;
  moreWork: string;
  openWork: string;
  backToWork: string;
  originalLanguage: string;
  about: string;
  educationTitle: string;
  education: readonly { course: string; institution: string }[];
  notFoundTitle: string;
  notFoundMessage: string;
  goHome: string;
};

export const siteCopy: Localized<SiteCopy> = {
  en: {
    name: 'Panayot Gaidov',
    role: 'Screenwriter, writer & narrative designer',
    description:
      'Panayot Gaidov writes character-driven stories for film, television, games and literary fiction.',
    introduction:
      'I write character-driven stories for film, television, games and literary fiction.',
    navigation: { work: 'Work', about: 'About', contact: 'Contact' },
    menu: 'Menu',
    language: 'Language',
    cv: 'Download CV',
    writerCv: 'Writer CV',
    fullCv: 'Full CV',
    contactLine: 'For writing work and creative collaborations, get in touch by email or LinkedIn.',
    skip: 'Skip to content',
    viewScreenCredits: 'Explore screen credits',
    workTitle: 'Selected work',
    featuredAction: 'Explore the film',
    screenCredits: 'Screen credits',
    moreWork: 'Games & fiction',
    openWork: 'View project',
    backToWork: 'Back to selected work',
    originalLanguage: 'Original English text',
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
    role: 'Сценарист, писател и наративен дизайнер',
    description:
      'Панайот Гайдов пише истории за киното, телевизията, игрите и художествената литература.',
    introduction:
      'Пиша истории за киното, телевизията, игрите и художествената литература, в които героите са на преден план.',
    navigation: { work: 'Проекти', about: 'За мен', contact: 'Контакт' },
    menu: 'Меню',
    language: 'Език',
    cv: 'Изтегли автобиография',
    writerCv: 'Творческа автобиография',
    fullCv: 'Пълна автобиография',
    contactLine:
      'За сценарна работа и творчески проекти можете да ми пишете по имейл или в LinkedIn.',
    skip: 'Към основното съдържание',
    viewScreenCredits: 'Към киното и телевизията',
    workTitle: 'Избрани проекти',
    featuredAction: 'Повече за филма',
    screenCredits: 'Кино и телевизия',
    moreWork: 'Игри и литература',
    openWork: 'Към проекта',
    backToWork: 'Към избраните проекти',
    originalLanguage: 'Оригинален текст на английски',
    about:
      'Разработвам проекти от идеята и проучването до писането и продукцията. Сред тях са документален филм за БНТ, работата ми в сценарен екип на сериал за праймтайма и независим танцов филм, показван на международни фестивали. Пиша и художествена проза и създавам истории с разклонен сюжет.',
    educationTitle: 'Образование и курсове',
    education: [
      { course: 'Курс по писане за видеоигри', institution: 'ELVTR' },
      {
        course: 'Магистратура по творческо писане',
        institution: 'Royal Holloway, University of London',
      },
      { course: 'Бакалавър по английска литература', institution: 'McGill University' },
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
  full: '/cv/Panayot-Gaidov-CV.pdf',
};

export const pdfDetails: Localized<{ writer: string; full: string }> = {
  en: { writer: 'English PDF · 1 page', full: 'English PDF · 2 pages' },
  bg: { writer: 'PDF на английски · 1 страница', full: 'PDF на английски · 2 страници' },
};

export const screenCredits = [
  {
    title: 'The Comforting Hero',
    credit: {
      en: 'Writer & director · Bulgarian National Television',
      bg: 'Сценарист и режисьор · Българска национална телевизия',
    },
    description: {
      en: 'I conceived and pitched this 54-minute documentary, then led archival research, casting, interviews, editing and post-production. I coordinated an eight-person team and 20 participants, recorded the Bulgarian narration and appeared on screen. I also helped develop the premiere campaign.',
      bg: 'Разработих и представих идеята за този 54-минутен документален филм, след което ръководих архивното проучване, подбора на участници, интервютата, монтажа и постпродукцията. Координирах екип от осем души и 20 участници, записах българския задкадров текст и се появих в кадър. Участвах и в подготовката на кампанията за премиерата.',
    },
  },
  {
    title: 'Airport',
    credit: {
      en: 'Screenwriter · Falconwing Studio / BNT',
      bg: 'Сценарист · Falconwing Studio / БНТ',
    },
    description: {
      en: 'I worked in the first-season writers’ room for this forthcoming 12-part BNT dramedy, developing characters and storylines and revising scripts. In three weeks, I helped prepare three scripts, character profiles and the series bible for production approval. I co-wrote the final scripts for episodes 9 and 12.',
      bg: 'Работих в сценарния екип на първия сезон на предстоящия комедийно-драматичен сериал на БНТ от 12 епизода. Разработвах герои и сюжетни линии и редактирах сценарии. В рамките на три седмици помогнах да подготвим три сценария, профили на героите и библията на сериала за одобрение на продукцията. Съавтор съм на финалните сценарии за епизоди 9 и 12.',
    },
  },
] satisfies readonly { title: string; credit: Localized<string>; description: Localized<string> }[];
