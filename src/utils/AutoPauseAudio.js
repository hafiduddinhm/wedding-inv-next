'use client';

import {useEffect} from 'react';

// Pauses the invitation music while the page is out of focus (another tab or
// app is in front) and resumes it on return. Works for every template without
// touching their audio code: it remembers each media element that has been
// played and only resumes the ones it paused itself, so a song the guest
// paused by hand stays paused.
const AutoPauseAudio = () => {
  useEffect(() => {
    const played = new Set();
    const pausedByUs = new Set();
    const originalPlay = HTMLMediaElement.prototype.play;

    HTMLMediaElement.prototype.play = function play(...args) {
      played.add(this);
      return originalPlay.apply(this, args);
    };

    const isAway = () => document.hidden || !document.hasFocus();

    const sync = () => {
      if (isAway()) {
        played.forEach((media) => {
          if (!media.paused) {
            media.pause();
            pausedByUs.add(media);
          }
        });
      } else {
        pausedByUs.forEach((media) => {
          // Playback can be refused by the browser; nothing more to do then.
          originalPlay.call(media).catch(() => {});
        });
        pausedByUs.clear();
      }
    };

    document.addEventListener('visibilitychange', sync);
    window.addEventListener('blur', sync);
    window.addEventListener('focus', sync);

    return () => {
      HTMLMediaElement.prototype.play = originalPlay;
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('blur', sync);
      window.removeEventListener('focus', sync);
    };
  }, []);

  return null;
};

export default AutoPauseAudio;
