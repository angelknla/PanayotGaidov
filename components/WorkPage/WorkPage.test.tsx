import { featuredWork, findWork } from '@data/works';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import WorkPage from './WorkPage';

it.each([
  ['en', 'Next project', 'Other screen credits'],
  ['bg', 'Следващ проект', 'Други екранни проекти'],
] as const)('links through the projects and on to the screen credits for %s', (locale, label, credits) => {
  const sequence = [
    'the-making-of-a-voyvoda',
    'the-great-nefarious-revision',
    'some-of-these-myths-are-true',
    'you-have-your-mothers-eyes',
  ] as const;

  for (const [index, nextSlug] of sequence.slice(1).entries()) {
    const work = findWork(sequence[index]);
    const next = findWork(nextSlug);
    if (!work || !next) throw new Error('Missing portfolio project');

    const { unmount } = render(<WorkPage locale={locale} work={work} />);
    expect(screen.getByRole('link', { name: `${label} ${next.title[locale]}` })).toHaveAttribute(
      'href',
      `/${locale}/work/${nextSlug}`
    );
    unmount();
  }

  render(<WorkPage locale={locale} work={featuredWork} />);
  expect(screen.getByRole('link', { name: credits })).toHaveAttribute(
    'href',
    `/${locale}#other-screen-credits`
  );
});

it('presents the film synopsis, localized cast credits and screening links', () => {
  render(<WorkPage locale="bg" work={featuredWork} />);

  expect(screen.getByRole('link', { name: 'Гледай филма' })).toHaveAttribute(
    'href',
    'https://vimeo.com/951938317'
  );
  expect(screen.getByRole('link', { name: 'Обратно към киното и телевизията' })).toHaveAttribute(
    'href',
    '/bg#film-tv'
  );
  expect(screen.getByText('5 мин 32 сек')).toBeInTheDocument();
  const credits = within(screen.getByRole('region', { name: 'Актьорски състав и прожекции' }));
  expect(credits.getByText('Ана Петкова')).toBeInTheDocument();
  expect(credits.getByText('Гергана Димитрова')).toBeInTheDocument();
  expect(
    credits.getByRole('heading', { name: 'Българска награда за танц на екран' })
  ).toBeInTheDocument();
  expect(credits.getByRole('heading', { name: 'Награда „Люмиер“' })).toBeInTheDocument();
  expect(credits.getByText('„Синеданс“, Каракет · 2023 г.')).toBeInTheDocument();
  expect(credits.getByRole('link', { name: 'Фестивален профил' })).toHaveAttribute(
    'href',
    'https://filmfreeway.com/YouHaveYourMothersEyes'
  );
  const poster = credits.getByRole('img', {
    name: 'Плакат на „Имаш очите на майка си“ с близък план на женско лице и изцапани пръсти.',
  });
  expect(poster).toHaveAttribute('loading', 'lazy');
  expect(poster).toHaveAttribute('src', expect.stringContaining('mothers-eyes-poster-bg'));
  expect(
    credits.getByRole('img', { name: 'Бота с ток до тъмно разлято петно на пода.' })
  ).toHaveAttribute('loading', 'lazy');
});

it('opens a different Vimeo excerpt for each film gallery image', async () => {
  const user = userEvent.setup();
  render(<WorkPage locale="en" work={featuredWork} />);

  for (const [name, start] of [
    [/white gloves/, 1],
    [/film poster/i, 80],
    [/heeled boot/, 195],
  ] as const) {
    const image = screen.getByRole('img', { name });
    const preview = image.closest('figure')?.parentElement;
    if (!preview) throw new Error('Missing film preview');

    await user.hover(image);
    const iframe = await within(preview).findByTitle('You Have Your Mother’s Eyes');
    const url = new URL(iframe.getAttribute('src') ?? '');
    expect(url.hash).toBe(`#t=${start}s`);
    expect(url.searchParams.get('autopause')).toBe('0');
    await user.unhover(image);
  }
});

it('shows both chapters and the entire fiction excerpt in Bulgarian', () => {
  const fiction = findWork('some-of-these-myths-are-true');
  if (!fiction) throw new Error('Missing fiction sample');
  render(<WorkPage locale="bg" work={fiction} />);

  expect(screen.getByText('Откъс')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Обратно към игрите' })).toHaveAttribute(
    'href',
    '/bg#games'
  );
  const firstHeading = screen.getByRole('heading', { name: 'Митът за Земята' });
  const sample = firstHeading.closest('[lang]');
  expect(sample).toHaveAttribute('lang', 'bg');
  expect(sample?.textContent).not.toMatch(/\p{Script=Latin}/u);
  expect(screen.getByRole('heading', { name: 'Митът за многото очи' })).toBeInTheDocument();
  expect(screen.getByText(/Трябваше да се хареса на големите ръце/)).toBeInTheDocument();
});

it('links out to the playable game in a new tab and shows its facts above the artwork', () => {
  const voyvoda = findWork('the-making-of-a-voyvoda');
  if (!voyvoda) throw new Error('Missing Voyvoda project');
  render(<WorkPage locale="en" work={voyvoda} />);

  const play = screen.getByRole('link', { name: 'Play here' });
  expect(play).toHaveAttribute('href', 'https://pgaidov.itch.io/the-making-of-a-voyvoda');
  expect(play).toHaveAttribute('target', '_blank');
  expect(screen.getByRole('link', { name: 'Back to Games' })).toHaveAttribute('href', '/en#games');
  const figure = within(screen.getByRole('figure'));
  expect(figure.getAllByRole('listitem').map((fact) => fact.textContent)).toEqual([
    'About 20 minutes',
    'Four endings',
    'Twine / SugarCube 2',
  ]);
  expect(figure.getByRole('img').previousElementSibling?.tagName).toBe('FIGCAPTION');
});

it('opens the mission pitch with the requested sentence and continues with the original pitch', () => {
  const pitch = findWork('the-great-nefarious-revision');
  if (!pitch) throw new Error('Missing mission pitch');
  render(<WorkPage locale="en" work={pitch} />);

  const title = screen.getByText('Ratchet & Clank: Rift Apart');
  expect(title.tagName).toBe('EM');
  expect(title.closest('p')).toHaveTextContent(
    'Mission pitch for Ratchet & Clank: Rift Apart (2021) in the brand voice of Insomniac Games.'
  );
  const firstPitchParagraph = screen.getByText(/^For this pitch, I have considered/);
  expect(firstPitchParagraph.parentElement?.previousElementSibling).toBe(title.closest('p'));
  expect(
    screen.queryByText(/portfolio (writing )?sample|original english text/i)
  ).not.toBeInTheDocument();
});

it('translates the entire mission pitch and keeps the English project title', () => {
  const pitch = findWork('the-great-nefarious-revision');
  if (!pitch) throw new Error('Missing mission pitch');
  const { container } = render(<WorkPage locale="bg" work={pitch} />);

  const name = 'The Great Nefarious Revision';
  expect(screen.getByRole('heading', { name })).toHaveAttribute('lang', 'en');
  expect(screen.getByText('Рачет и Кланк: Разлом между измеренията')).toBeInTheDocument();
  expect(screen.getByText(/^За да освободи Архива/)).toBeInTheDocument();
  expect(container.textContent?.replaceAll(name, '')).not.toMatch(/\p{Script=Latin}/u);
});
