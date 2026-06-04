import { useEffect } from 'react';

/**
 * Compensa o deslocamento visual causado pelo desaparecimento da scrollbar
 * quando modais/sheets abrem e bloqueiam o scroll da página.
 * Aplica padding tanto no body quanto em elementos fixed (como navbars).
 *
 * @param isOpen - Estado que indica se o modal está aberto
 */
export const useScrollbarCompensation = (isOpen: boolean) => {
  useEffect(() => {
    if (!isOpen) {
      document.body.style.paddingRight = '';

      // Remove padding de todos os elementos fixed
      document.querySelectorAll('[data-fixed-element]').forEach((el) => {
        (el as HTMLElement).style.paddingRight = '';
      });

      return;
    }

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    if (scrollbarWidth > 0) {
      // Aplica no body
      document.body.style.paddingRight = `${scrollbarWidth}px`;

      // Aplica em todos os elementos fixed marcados
      document.querySelectorAll('[data-fixed-element]').forEach((el) => {
        (el as HTMLElement).style.paddingRight = `${scrollbarWidth}px`;
      });
    }

    return () => {
      document.body.style.paddingRight = '';
      document.querySelectorAll('[data-fixed-element]').forEach((el) => {
        (el as HTMLElement).style.paddingRight = '';
      });
    };
  }, [isOpen]);
};
