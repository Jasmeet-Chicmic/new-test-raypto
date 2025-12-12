import { useRef, useCallback, useEffect } from 'react';
import { useAppSelector } from '../store/hooks';

/**
 * Custom hook for managing game sounds
 * Automatically syncs volume with Redux global volume setting
 * @param {Object} soundMap - Object mapping sound names to audio file paths
 * @param {Object} options - Optional configuration
 * @param {boolean} options.muted - Whether sounds are muted
 * @returns {Object} - Object with playSound function and control methods
 */
const useGameSound = (soundMap = {}, options = {}) => {
  const { muted = false } = options;
  // Get volume from Redux global settings
  const volumeFromRedux = useAppSelector((state) => state.gameSettings.volume);
  
  const audioRefs = useRef({});
  const isMutedRef = useRef(muted);

  // Initialize audio objects
  const initializeAudio = useCallback(() => {
    if (typeof Audio === 'undefined') return;

    Object.entries(soundMap).forEach(([name, path]) => {
      if (!audioRefs.current[name]) {
        try {
          const audio = new Audio(path);
          audio.volume = volumeFromRedux; // Use Redux volume
          audioRefs.current[name] = audio;
        } catch (error) {
          console.warn(`Failed to load sound: ${name}`, error);
        }
      }
    });
  }, [soundMap, volumeFromRedux]);

  // Play a specific sound
  const playSound = useCallback((soundName) => {
    if (isMutedRef.current) return;

    // Initialize audio if not already done
    if (!audioRefs.current[soundName]) {
      initializeAudio();
    }

    const audio = audioRefs.current[soundName];
    if (!audio) {
      console.warn(`Sound not found: ${soundName}`);
      return;
    }

    try {
      audio.currentTime = 0;
      const playPromise = audio.play();
      
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          // Ignore autoplay errors
          if (error.name !== 'NotAllowedError') {
            console.warn(`Error playing sound: ${soundName}`, error);
          }
        });
      }
    } catch (error) {
      console.warn(`Error playing sound: ${soundName}`, error);
    }
  }, [initializeAudio]);

  // Mute/unmute all sounds
  const setMuted = useCallback((mute) => {
    isMutedRef.current = mute;
  }, []);

  // Set volume for all sounds
  const setVolume = useCallback((newVolume) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume));
    Object.values(audioRefs.current).forEach((audio) => {
      if (audio) {
        audio.volume = clampedVolume;
      }
    });
  }, []);

  // Cleanup on unmount
  const cleanup = useCallback(() => {
    Object.values(audioRefs.current).forEach((audio) => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    });
  }, []);

  // Automatically sync volume from Redux to all audio objects
  useEffect(() => {
    Object.values(audioRefs.current).forEach((audio) => {
      if (audio) {
        audio.volume = volumeFromRedux;
      }
    });
  }, [volumeFromRedux]);

  return {
    playSound,
    setMuted,
    setVolume,
    cleanup,
  };
};

export default useGameSound;
