import { useState, useEffect, useCallback, useRef } from 'react';
import { SpeechSpeed } from '../types/phrase';
import { useLocalStorage } from './useLocalStorage';

interface UseTTSResult {
  canSpeak: boolean;
  noItalianVoice: boolean;
  speakingId: string | null;
  speed: SpeechSpeed;
  setSpeed: (speed: SpeechSpeed) => void;
  speak: (id: string, text: string) => void;
  stop: () => void;
}

export function useTTS(): UseTTSResult {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [speed, setSpeed] = useLocalStorage<SpeechSpeed>('italstina-tts-speed', 1);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  // Update playback speed immediately if audio is currently playing
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  const speakWithWebSpeechFallback = useCallback(
    (id: string, text: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setSpeakingId(null);
        return;
      }

      const cleanedText = text
        .replace(/\s*\/\s*/g, ', ')
        .replace(/…/g, '')
        .replace(/\([^)]*\)/g, '')
        .trim();

      const utterance = new SpeechSynthesisUtterance(cleanedText);
      utterance.lang = 'it-IT';
      utterance.rate = speed;

      const voices = window.speechSynthesis.getVoices();
      const italianVoice =
        voices.find((v) => v.lang.toLowerCase() === 'it-it') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('it'));
      if (italianVoice) {
        utterance.voice = italianVoice;
      }

      utterance.onstart = () => setSpeakingId(id);
      utterance.onend = () => setSpeakingId((prev) => (prev === id ? null : prev));
      utterance.onerror = () => setSpeakingId((prev) => (prev === id ? null : prev));

      window.speechSynthesis.speak(utterance);
    },
    [speed]
  );

  const speak = useCallback(
    (id: string, text: string) => {
      if (speakingId === id) {
        stop();
        return;
      }

      stop();

      const audioKey = id.replace(/^fc-/, '');
      const audio = new Audio(`${import.meta.env.BASE_URL}audio/${audioKey}.mp3`);
      audio.playbackRate = speed;
      audioRef.current = audio;

      setSpeakingId(id);

      audio.onended = () => {
        if (audioRef.current === audio) {
          audioRef.current = null;
        }
        setSpeakingId((prev) => (prev === id ? null : prev));
      };

      audio.onerror = () => {
        if (audioRef.current === audio) {
          audioRef.current = null;
        }
        speakWithWebSpeechFallback(id, text);
      };

      audio.play().catch(() => {
        if (audioRef.current === audio) {
          audioRef.current = null;
        }
        speakWithWebSpeechFallback(id, text);
      });
    },
    [speakingId, speed, stop, speakWithWebSpeechFallback]
  );

  return {
    canSpeak: true,
    noItalianVoice: false,
    speakingId,
    speed,
    setSpeed,
    speak,
    stop,
  };
}
