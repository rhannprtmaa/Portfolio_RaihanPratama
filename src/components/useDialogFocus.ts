import { useEffect, useRef } from 'react';

export function useDialogFocus(open: boolean) {
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = dialog.current;
    if (!open || !panel) return;
    const origin = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.focus({ preventScroll: true });

    const keepFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const controls = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled)'
      );
      const first = controls[0];
      const last = controls[controls.length - 1];
      const current = document.activeElement;
      if (current === panel || current === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    };
    panel.addEventListener('keydown', keepFocus);
    return () => {
      panel.removeEventListener('keydown', keepFocus);
      document.body.style.overflow = previousOverflow;
      if (origin instanceof HTMLElement) origin.focus({ preventScroll: true });
    };
  }, [open]);

  return dialog;
}
