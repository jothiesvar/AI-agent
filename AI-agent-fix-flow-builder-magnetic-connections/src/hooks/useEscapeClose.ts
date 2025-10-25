import { useEffect } from 'react';

/**
 * Calls the provided onClose function when the Escape key is pressed.
 * Usage: useEscapeClose(() => setShowModal(false));
 */
export function useEscapeClose(onClose: () => void) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);
}
