import { render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import HomePage from './HomePage';

it('orders the localized galleries, keeps project images clickable and combines the bio and CVs', () => {
  render(<HomePage locale="bg" />);

  expect(screen.getByRole('heading', { level: 1, name: 'Панайот Гайдов' })).toBeInTheDocument();
  expect(
    screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)
  ).toEqual(['Игри', 'Литература', 'Кино и телевизия', 'Автобиография']);
  const games = within(screen.getByRole('region', { name: 'Игри' }));
  expect(games.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
    '/bg/work/the-making-of-a-voyvoda',
    '/bg/work/the-great-nefarious-revision',
    '#fiction',
  ]);
  expect(
    within(games.getByRole('link', { name: 'Раждането на войвода' })).getByRole('img')
  ).toBeInTheDocument();
  expect(games.getByRole('heading', { name: 'The Great Nefarious Revision' })).toHaveAttribute(
    'lang',
    'en'
  );
  expect(games.getByText(/Мисля, следователно съществувам/)).toBeInTheDocument();
  const fiction = within(screen.getByRole('region', { name: 'Литература' }));
  expect(fiction.getByRole('link', { name: 'Някои от тези митове са истина' })).toHaveAttribute(
    'href',
    '/bg/work/some-of-these-myths-are-true'
  );
  expect(fiction.getByText(/Бабите гледаха набъбващата галактика/)).toBeInTheDocument();

  const film = within(screen.getByRole('region', { name: 'Кино и телевизия' }));
  expect(film.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual([
    'Имаш очите на майка си',
    'Други екранни проекти',
  ]);
  const credits = within(film.getByRole('region', { name: 'Други екранни проекти' }));
  expect(credits.getByRole('heading', { name: 'Други екранни проекти' })).toHaveAttribute(
    'id',
    'other-screen-credits'
  );
  expect(
    credits
      .getAllByRole('listitem')
      .map((card) => within(card).getByRole('heading', { level: 4 }).textContent)
  ).toEqual(['Героят утешител', 'Летище']);
  const featured = film.getByRole('link', { name: 'Имаш очите на майка си' });
  expect(featured).toHaveAttribute('href', '/bg/work/you-have-your-mothers-eyes');
  expect(within(featured).getByRole('img')).toBeInTheDocument();
  expect(within(featured).getByText('България · 2022 г. · 5 мин 32 сек')).toBeInTheDocument();
  const producerLabel = 'Автобиография на творчески продуцент';
  expect(film.getByRole('link', { name: producerLabel })).toHaveAttribute(
    'href',
    '/cv/Panayot-Gaidov-CV.pdf'
  );
  expect(film.getByRole('link', { name: 'Към игрите' })).toHaveAttribute('href', '#games');

  const cv = within(screen.getByRole('region', { name: 'Автобиография' }));
  expect(cv.getByText('Royal Holloway, University of London')).toHaveAttribute('lang', 'en');
  expect(cv.getByText('McGill University')).toHaveAttribute('lang', 'en');
  expect(cv.getAllByRole('img')).toHaveLength(2);
  const writer = cv.getByRole('link', { name: 'Автобиография на писател' });
  const producer = cv.getByRole('link', { name: producerLabel });
  expect(writer).toHaveAttribute('href', '/cv/Panayot-Gaidov-Writer-CV.pdf');
  expect(producer).toHaveAttribute('href', '/cv/Panayot-Gaidov-CV.pdf');
  expect(writer).toHaveAttribute('download');
  expect(producer).toHaveAttribute('download');
});
