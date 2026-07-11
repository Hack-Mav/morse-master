import { useState, useCallback, useRef, useEffect } from 'react';
import { morseToAudioTiming, AUDIO_TIMING, isValidFrequency, isValidSpeed } from '../utils/audio';

interface UseAudioOptions {
  frequency?: number;
  speed?: number;
  onEnd?: () => void;
}

interface ActiveSource {
  oscillator: OscillatorNode;
  gainNode: GainNode;
}

export function useAudio(options: UseAudioOptions = {}) {
  const {
    frequency = AUDIO_TIMING.DEFAULT_FREQUENCY,
    speed = 1,
    onEnd,
  } = options;

  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const activeSourcesRef = useRef<ActiveSource[]>([]);
  const endTimeoutRef = useRef<number | null>(null);

  // Initialize AudioContext
  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      const AudioContextClass = window.AudioContext || (window as unknown as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        audioContextRef.current = new AudioContextClass();
      }
    }
    return audioContextRef.current;
  }, []);

  // Stop playback
  const stop = useCallback(() => {
    if (endTimeoutRef.current) {
      clearTimeout(endTimeoutRef.current);
      endTimeoutRef.current = null;
    }

    activeSourcesRef.current.forEach(({ oscillator, gainNode }) => {
      try {
        oscillator.stop();
      } catch {
        // Oscillator may already be stopped
      }
      try {
        oscillator.disconnect();
        gainNode.disconnect();
      } catch {
        // Nodes may already be disconnected
      }
    });
    activeSourcesRef.current = [];

    setIsPlaying(false);
  }, []);

  // Play morse code
  const playMorse = useCallback(async (morse: string) => {
    if (!isValidFrequency(frequency)) {
      setError(`Invalid frequency: ${frequency} Hz. Must be between ${AUDIO_TIMING.MIN_FREQUENCY} and ${AUDIO_TIMING.MAX_FREQUENCY} Hz.`);
      return;
    }

    if (!isValidSpeed(speed)) {
      setError(`Invalid speed: ${speed}x. Must be between 0.25x and 2x.`);
      return;
    }

    const ctx = initAudioContext();
    if (!ctx) {
      setError('Web Audio API not supported in this browser.');
      return;
    }

    // Resume context if suspended (required for some browsers)
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    stop();
    setIsPlaying(true);
    setError(null);

    const timing = morseToAudioTiming(morse, speed);
    let offsetMs = 0;

    const sources: ActiveSource[] = [];

    for (let i = 0; i < timing.length; i += 2) {
      const duration = timing[i];
      const isTone = timing[i + 1] === 1;
      const offsetSec = offsetMs / 1000;

      if (isTone) {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

        gainNode.gain.setValueAtTime(0.3, ctx.currentTime + offsetSec);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + offsetSec + duration / 1000);

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.start(ctx.currentTime + offsetSec);
        oscillator.stop(ctx.currentTime + offsetSec + duration / 1000);

        oscillator.onended = () => {
          oscillator.disconnect();
          gainNode.disconnect();
        };

        sources.push({ oscillator, gainNode });
      }

      offsetMs += duration;
    }

    activeSourcesRef.current = sources;

    // Schedule end callback
    endTimeoutRef.current = window.setTimeout(() => {
      stop();
      onEnd?.();
    }, offsetMs);
  }, [frequency, speed, initAudioContext, onEnd, stop]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stop();
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [stop]);

  return {
    playMorse,
    stop,
    isPlaying,
    error,
  };
}
