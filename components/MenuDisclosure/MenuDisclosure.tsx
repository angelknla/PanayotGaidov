'use client';

import { type ReactNode, useCallback, useEffect, useId, useRef, useState } from 'react';
import styles from './MenuDisclosure.module.css';

type MenuDisclosureProps = {
  label: string;
  trigger: ReactNode;
  variant?: 'text' | 'plain';
  openOnHover?: boolean;
  children: (select: () => void) => ReactNode;
};

const MenuDisclosure = ({
  label,
  trigger,
  variant = 'plain',
  openOnHover = false,
  children,
}: MenuDisclosureProps) => {
  const [mode, setMode] = useState<'hover' | 'explicit' | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const select = useCallback(() => {
    button.current?.focus();
    setMode(null);
  }, []);

  useEffect(() => {
    const region = container.current;
    if (!region) return;

    const openOnPointerEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') {
        setMode((current) => current ?? 'hover');
      }
    };
    const closeOnPointerLeave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && !region.contains(document.activeElement)) {
        setMode((current) => (current === 'hover' ? null : current));
      }
    };
    const closeOnFocusOut = (event: FocusEvent) => {
      if (!(event.relatedTarget instanceof Node) || !region.contains(event.relatedTarget)) {
        setMode(null);
      }
    };

    if (openOnHover) {
      region.addEventListener('pointerenter', openOnPointerEnter);
      region.addEventListener('pointerleave', closeOnPointerLeave);
    }
    region.addEventListener('focusout', closeOnFocusOut);
    return () => {
      if (openOnHover) {
        region.removeEventListener('pointerenter', openOnPointerEnter);
        region.removeEventListener('pointerleave', closeOnPointerLeave);
      }
      region.removeEventListener('focusout', closeOnFocusOut);
    };
  }, [openOnHover]);

  useEffect(() => {
    if (!mode) return;
    const region = container.current;

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !region?.contains(event.target)) {
        setMode(null);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        select();
      }
    };

    region?.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOnOutsidePress);
    return () => {
      region?.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOnOutsidePress);
    };
  }, [mode, select]);

  return (
    <div className={styles.disclosure} ref={container}>
      <button
        ref={button}
        type="button"
        className={`${styles.trigger} ${styles[variant]}`}
        aria-label={label}
        aria-expanded={mode !== null}
        aria-controls={panelId}
        onClick={() => setMode((current) => (current === 'explicit' ? null : 'explicit'))}
      >
        {trigger}
      </button>
      <div className={styles.panel} id={panelId} hidden={mode === null}>
        {children(select)}
      </div>
    </div>
  );
};

export default MenuDisclosure;
