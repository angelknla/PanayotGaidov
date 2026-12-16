import type { Localized } from './locales';

export const errorCopy: Localized<{ title: string; message: string; retry: string }> = {
  en: {
    title: 'Something went wrong',
    message: 'Please try again.',
    retry: 'Try again',
  },
  bg: {
    title: 'Възникна грешка',
    message: 'Моля, опитайте отново.',
    retry: 'Опитай отново',
  },
};
