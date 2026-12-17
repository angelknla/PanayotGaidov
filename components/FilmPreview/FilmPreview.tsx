'use client';

import type Player from '@vimeo/player';
import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { preconnect } from 'react-dom';
import styles from './FilmPreview.module.css';

const previewSeconds = 10;
const playerOrigin = 'https://player.vimeo.com';

const pausePreview = (player: Player, rewindTo?: number) => {
  void player
    .pause()
    .then(() => {
      if (rewindTo !== undefined) return player.setCurrentTime(rewindTo);
    })
    .catch(() => undefined);
};

const FilmPreview = ({
  children,
  className,
  startSeconds,
  title,
  videoId,
}: {
  children: ReactNode;
  className: string;
  startSeconds: number;
  title: string;
  videoId: number;
}) => {
  const [loadPlayer, setLoadPlayer] = useState(false);
  const [playerVersion, setPlayerVersion] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [playing, setPlaying] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const readyPlayer = useRef<Player>(null);
  const wantsPlayback = useRef(false);
  const playbackStarted = useRef(false);
  const retriedPlayback = useRef(false);

  const playPreview = useCallback((player: Player) => {
    void player.play().catch(() => {
      if (!wantsPlayback.current || readyPlayer.current !== player || retriedPlayback.current) {
        return;
      }
      retriedPlayback.current = true;
      setPlayerVersion((version) => version + 1);
    });
  }, []);

  const stopPreview = useCallback(() => {
    if (!wantsPlayback.current) return;
    wantsPlayback.current = false;
    const rewindTo = playbackStarted.current ? startSeconds : undefined;
    playbackStarted.current = false;
    setPlaying(false);
    if (readyPlayer.current) pausePreview(readyPlayer.current, rewindTo);
  }, [startSeconds]);

  useEffect(() => {
    const element = preview.current;
    if (
      !element ||
      !window.matchMedia?.('(any-hover: hover)').matches ||
      !window.IntersectionObserver
    ) {
      return;
    }

    preconnect(playerOrigin);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some(({ isIntersecting }) => isIntersecting)) {
          observer.disconnect();
          setLoadPlayer(true);
        }
      },
      { rootMargin: '1800px 0px' }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = host.current;
    if (!loadPlayer || !container) return;
    setPlaying(false);
    let player: Player | undefined;
    let disposed = false;
    const iframe = document.createElement('iframe');
    iframe.title = title;
    iframe.tabIndex = -1;
    iframe.allow = 'autoplay; encrypted-media';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.src = `${playerOrigin}/video/${videoId}?autoplay=1&autopause=0&muted=1&preload=auto&controls=0&title=0&byline=0&portrait=0&dnt=1#t=${startSeconds}s`;
    // Vimeo owns this iframe once its SDK is ready, so it can clean up on unmount.
    container.append(iframe);

    const finish = () => {
      if (!disposed) stopPreview();
    };

    void import('@vimeo/player')
      .then(({ default: VimeoPlayer }) => {
        if (disposed) return;

        const vimeo = new VimeoPlayer(iframe);
        player = vimeo;
        let pausedAfterPreload = false;
        const pauseAfterPreload = () => {
          if (pausedAfterPreload) return;
          pausedAfterPreload = true;
          pausePreview(vimeo, startSeconds);
        };
        const updatePreview = ({ seconds }: { seconds: number }) => {
          if (disposed) return;
          if (!wantsPlayback.current) {
            if (seconds > 0) pauseAfterPreload();
            return;
          }
          pausedAfterPreload = true;
          if (seconds >= startSeconds + previewSeconds) finish();
          else if (seconds >= startSeconds) {
            playbackStarted.current = true;
            setPlaying(true);
          }
        };

        vimeo.on('playing', ({ seconds }) => {
          if (disposed) return;
          if (!wantsPlayback.current) {
            pauseAfterPreload();
            return;
          }
          playbackStarted.current = true;
          if (seconds < startSeconds)
            void vimeo.setCurrentTime(startSeconds).catch(() => undefined);
          updatePreview({ seconds });
        });
        vimeo.on('timeupdate', updatePreview);
        vimeo.on('ended', finish);
        return vimeo.ready().then(() => {
          if (disposed) return;
          readyPlayer.current = vimeo;
          if (wantsPlayback.current && playerVersion === 0) playPreview(vimeo);
        });
      })
      .catch(finish);

    return () => {
      disposed = true;
      readyPlayer.current = null;
      playbackStarted.current = false;
      if (player) void player.destroy().catch(() => undefined);
      else iframe.remove();
    };
  }, [loadPlayer, playerVersion, playPreview, startSeconds, stopPreview, title, videoId]);

  return (
    <div
      className={`${styles.preview} ${className}`}
      data-active={hovering}
      ref={preview}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'mouse') return;
        wantsPlayback.current = true;
        retriedPlayback.current = false;
        setHovering(true);
        setLoadPlayer(true);
        if (readyPlayer.current) playPreview(readyPlayer.current);
      }}
      onPointerLeave={() => {
        setHovering(false);
        stopPreview();
      }}
    >
      {children}
      {loadPlayer && (
        <div
          aria-hidden="true"
          className={styles.overlay}
          data-playing={playing}
          inert
          ref={host}
        />
      )}
    </div>
  );
};

export default FilmPreview;
