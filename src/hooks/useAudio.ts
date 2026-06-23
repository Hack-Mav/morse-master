import { useState, useCallback, useRef, useEffect } from 'react';
import { morseToAudioTiming, AUDIO_TIMING, isValidFrequency, isValidSpeed } from '../utils/audio';

interface UseAudioOptions {
  frequency?: number;
  speed?: number;
  onEnd?: () => void;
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
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const timeoutRef = useRef<number | null>(null);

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

  // Play a single tone
  const playTone = useCallback((duration: number, freq: number) => {
    const ctx = initAudioContext();
    if (!ctx) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(freq, ctx.currentTime);
    
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration / 1000);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration / 1000);

    oscillatorRef.current = oscillator;
    gainNodeRef.current = gainNode;
  }, [initAudioContext]);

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

    setIsPlaying(true);
    setError(null);

    const timing = morseToAudioTiming(morse, speed);
    let currentTime = 0;

    timing.forEach((value, index) => {
      const isTone = index % 2 === 1;
      
      if (isTone) {
        const duration = timing[index - 1];
        timeoutRef.current = setTimeout(() => {
          playTone(duration, frequency);
        }, currentTime);
        currentTime += duration;
      } else {
        currentTime += value;
      }
    });

    // Schedule end callback
    timeoutRef.current = setTimeout(() => {
      setIsPlaying(false);
      onEnd?.();
    }, currentTime);
  }, [frequency, speed, initAudioContext, playTone, onEnd]);

  // Stop playback
  const stop = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
      } catch {
        // Oscillator may already be stopped
      }
      oscillatorRef.current = null;
    }
    
    if (gainNodeRef.current) {
      gainNodeRef.current = null;
    }
    
    setIsPlaying(false);
  }, []);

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
