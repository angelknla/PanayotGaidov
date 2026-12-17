import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import FilmPreview from './FilmPreview';

const player = vi.hoisted(() => ({
  on: vi.fn<(event: string, callback: (payload: { seconds: number }) => void) => void>(),
  ready: vi.fn().mockResolvedValue(undefined),
  play: vi.fn().mockResolvedValue(undefined),
  pause: vi.fn().mockResolvedValue(undefined),
  setCurrentTime: vi.fn(async (seconds: number) => seconds),
  destroy: vi.fn().mockResolvedValue(undefined),
}));

vi.mock('@vimeo/player', () => ({
  default: class {
    constructor(private readonly iframe: HTMLIFrameElement) {}
    on = player.on;
    ready = player.ready;
    play = player.play;
    pause = player.pause;
    setCurrentTime = player.setCurrentTime;
    destroy() {
      this.iframe.remove();
      return player.destroy();
    }
  },
}));

const renderPreview = () =>
  render(
    <FilmPreview className="preview" title="Film preview" videoId={951938317} startSeconds={1}>
      <span data-preview-still>Film still</span>
    </FilmPreview>
  );

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const emit = (event: string, seconds = 0) => {
  const callback = player.on.mock.calls.findLast(([name]) => name === event)?.[1];
  expect(callback).toBeDefined();
  act(() => callback?.({ seconds }));
};

it('warms the muted player ahead of hover and reuses it after restoring the still', async () => {
  player.setCurrentTime.mockImplementationOnce(() => new Promise(() => {}));
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(private readonly callback: (entries: { isIntersecting: boolean }[]) => void) {}
      observe() {
        this.callback([{ isIntersecting: true }]);
      }
      disconnect() {}
    }
  );
  const user = userEvent.setup();
  const { unmount } = renderPreview();
  const still = screen.getByText('Film still');
  const iframe = await screen.findByTitle('Film preview');
  const url = new URL(iframe.getAttribute('src') ?? '');
  expect(url.searchParams.get('preload')).toBe('auto');
  expect(url.searchParams.get('muted')).toBe('1');
  expect(url.searchParams.get('autoplay')).toBe('1');
  expect(url.hash).toBe('#t=1s');
  await waitFor(() => expect(player.on).toHaveBeenCalledWith('playing', expect.any(Function)));
  emit('playing', 1);
  await waitFor(() => expect(player.setCurrentTime).toHaveBeenCalledWith(1));
  expect(player.play).not.toHaveBeenCalled();

  await user.hover(still);
  await waitFor(() => expect(player.play).toHaveBeenCalledOnce());
  expect(iframe.parentElement).toHaveAttribute('data-playing', 'false');
  emit('playing', 0);
  emit('timeupdate', 0.9);
  expect(iframe.parentElement).toHaveAttribute('data-playing', 'false');
  emit('timeupdate', 1);
  expect(iframe.parentElement).toHaveAttribute('data-playing', 'true');

  await user.unhover(still);
  expect(iframe.parentElement).toHaveAttribute('data-playing', 'false');
  expect(player.pause).toHaveBeenCalledTimes(2);
  await waitFor(() => expect(player.setCurrentTime).toHaveBeenCalledTimes(3));
  expect(player.setCurrentTime).toHaveBeenLastCalledWith(1);
  expect(still).toBeInTheDocument();
  expect(screen.getByTitle('Film preview')).toBe(iframe);

  await user.hover(still);
  expect(player.play).toHaveBeenCalledTimes(2);
  expect(player.destroy).not.toHaveBeenCalled();
  unmount();
  expect(player.destroy).toHaveBeenCalledOnce();
});

it('pauses and rewinds the preview after ten seconds of playback', async () => {
  const user = userEvent.setup();
  renderPreview();
  expect(screen.queryByTitle('Film preview')).not.toBeInTheDocument();
  await user.hover(screen.getByText('Film still'));
  await waitFor(() => expect(player.play).toHaveBeenCalledOnce());
  emit('playing', 1);
  emit('timeupdate', 11);
  expect(screen.getByTitle('Film preview').parentElement).toHaveAttribute('data-playing', 'false');
  expect(player.pause).toHaveBeenCalledOnce();
  await waitFor(() => expect(player.setCurrentTime).toHaveBeenLastCalledWith(1));
});

it('restarts with Vimeo autoplay if the prepared player rejects the play command', async () => {
  const user = userEvent.setup();
  player.play.mockRejectedValueOnce(new Error('Play rejected'));
  renderPreview();

  await user.hover(screen.getByText('Film still'));
  await waitFor(() => expect(player.destroy).toHaveBeenCalledOnce());
  await waitFor(() => expect(player.ready).toHaveBeenCalledTimes(2));
  emit('playing', 1);
  expect(screen.getByTitle('Film preview').parentElement).toHaveAttribute('data-playing', 'true');
});
