import { useEffect, useRef } from 'react';

export function useKeyboardControls({
  isPlaying,
  isPaused,
  onTogglePause,
  onRestart,
  onEscape,
  onSwitchTarget,
}) {
  const keysRef = useRef({
    left: false,
    right: false,
    up: false,
    down: false,
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore shortcuts while typing into form inputs
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      const key = e.key.toLowerCase();

      if (key === ' ' || e.code === 'Space') {
        if (isPlaying || isPaused) {
          e.preventDefault();
          onTogglePause?.();
        }
        return;
      }

      if (key === 'r' && (isPlaying || isPaused)) {
        e.preventDefault();
        onRestart?.();
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        onEscape?.();
        return;
      }

      if (key === '1') onSwitchTarget?.(0);
      if (key === '2') onSwitchTarget?.(1);
      if (key === 'tab' && isPlaying) {
        e.preventDefault();
        onSwitchTarget?.('toggle');
      }

      if (key === 'a' || e.key === 'ArrowLeft') {
        e.preventDefault();
        keysRef.current.left = true;
      }
      if (key === 'd' || e.key === 'ArrowRight') {
        e.preventDefault();
        keysRef.current.right = true;
      }
      if (key === 'w' || e.key === 'ArrowUp') {
        e.preventDefault();
        keysRef.current.up = true;
      }
      if (key === 's' || e.key === 'ArrowDown') {
        e.preventDefault();
        keysRef.current.down = true;
      }
    };

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();
      if (key === 'a' || e.key === 'ArrowLeft') keysRef.current.left = false;
      if (key === 'd' || e.key === 'ArrowRight') keysRef.current.right = false;
      if (key === 'w' || e.key === 'ArrowUp') keysRef.current.up = false;
      if (key === 's' || e.key === 'ArrowDown') keysRef.current.down = false;
    };

    const handleBlur = () => {
      keysRef.current = { left: false, right: false, up: false, down: false };
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [isPlaying, isPaused, onTogglePause, onRestart, onEscape, onSwitchTarget]);

  return keysRef;
}
