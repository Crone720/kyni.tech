import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { LrcLine, MusicConfig } from '../types/bio';
import { findActiveLyricIndex, parseLrc } from '../utils/lrc';

export const DEFAULT_TRACK: MusicConfig = {
  title: 'Nausicaä',
  artist: 'aquakey ft. benjamingotbenz',
  audio_url: './assets/music/nausicaa.mp3',
  cover_url: './assets/music/cover.jpg',
  lrc_url: './assets/music/lyrics.lrc',
};

export interface TrackPlayerController {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  track: MusicConfig;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  lrcLines: LrcLine[];
  activeLyricIndex: number;
  activeLyricPreview: string | null;
  togglePlay: () => Promise<void>;
  seek: (time: number) => void;
  seekAndPlay: (time: number) => Promise<void>;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
}

export function useTrackPlayer(music?: MusicConfig | null): TrackPlayerController {
  const track = music ?? DEFAULT_TRACK;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [lrcLines, setLrcLines] = useState<LrcLine[]>([]);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, [track.audio_url]);

  useEffect(() => {
    let cancelled = false;
    if (!track.lrc_url) {
      setLrcLines([]);
      return;
    }
    fetch(track.lrc_url)
      .then((res) => {
        if (!res.ok) throw new Error('LRC not found');
        return res.text();
      })
      .then((raw) => {
        if (!cancelled) setLrcLines(parseLrc(raw).lines);
      })
      .catch(() => {
        if (!cancelled) setLrcLines([]);
      });
    return () => {
      cancelled = true;
    };
  }, [track.lrc_url]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let rafId: number | null = null;

    const syncTime = () => {
      setCurrentTime(audio.currentTime);
      if (!audio.paused && !audio.ended) {
        rafId = window.requestAnimationFrame(syncTime);
      }
    };

    const handlePlay = () => {
      setIsPlaying(true);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(syncTime);
    };

    const handlePause = () => {
      setIsPlaying(false);
      setCurrentTime(audio.currentTime);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    };

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleSeeked = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(audio.duration || 0);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('seeked', handleSeeked);
    audio.addEventListener('ended', handleEnded);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('seeked', handleSeeked);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (audio.paused) await audio.play();
      else audio.pause();
    } catch {
    }
  }, []);

  const seek = useCallback((targetTime: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.max(0, Math.min(targetTime, audio.duration || targetTime));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  }, []);

  const seekAndPlay = useCallback(
    async (time: number) => {
      seek(time);
      const audio = audioRef.current;
      if (audio && audio.paused) {
        try {
          await audio.play();
        } catch {
        }
      }
    },
    [seek],
  );

  const setVolume = useCallback((next: number) => {
    setVolumeState(next);
    if (next > 0) setIsMuted(false);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const activeLyricIndex = useMemo(
    () => findActiveLyricIndex(lrcLines, currentTime),
    [lrcLines, currentTime],
  );

  const activeLyricPreview =
    activeLyricIndex >= 0 ? lrcLines[activeLyricIndex]?.text ?? null : null;

  return {
    audioRef,
    track,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    lrcLines,
    activeLyricIndex,
    activeLyricPreview,
    togglePlay,
    seek,
    seekAndPlay,
    setVolume,
    toggleMute,
  };
}
