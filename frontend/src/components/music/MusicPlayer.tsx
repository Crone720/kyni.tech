import { motion } from 'motion/react';
import { type TrackPlayerController } from '../../hooks/useTrackPlayer';
import { formatTime } from '../../utils/lrc';
import {
  LyricsScrollIcon,
  PauseIcon,
  PlayIcon,
  VolumeHighIcon,
  VolumeMuteIcon,
} from '../icons/GothicIcons';

interface MusicPlayerProps {
  player: TrackPlayerController;
  lyricsOpen: boolean;
  onToggleLyrics: () => void;
  reducedMotion: boolean;
}

export function MusicPlayer({
  player,
  lyricsOpen,
  onToggleLyrics,
  reducedMotion,
}: MusicPlayerProps) {
  const {
    track,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    activeLyricPreview,
    togglePlay,
    seek,
    setVolume,
    toggleMute,
  } = player;

  const progressPercent =
    duration > 0 ? Math.max(0, Math.min(100, (currentTime / duration) * 100)) : 0;
  const volumePercent = Math.max(0, Math.min(100, (isMuted ? 0 : volume) * 100));

  return (
    <div
      className="border-t border-[#D8D5D8]/8 bg-[#070709]/65 px-5 py-4 sm:px-6 sm:py-5"
      aria-label="Music Player"
    >
      <div className="flex items-center gap-3.5">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#D8D5D8]/12 bg-[#111113] shadow-[0_8px_20px_rgba(0,0,0,0.6)]">
          <img
            src={track.cover_url || './assets/music/cover.jpg'}
            alt={`${track.artist} — ${track.title}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="font-display truncate text-[14px] font-medium tracking-tight text-[#ECE9EC]">
            {track.title}
          </h2>
          <p className="mt-0.5 truncate text-[11.5px] text-[#777078]">
            {activeLyricPreview && !lyricsOpen ? activeLyricPreview : track.artist}
          </p>
        </div>

        <motion.button
          type="button"
          onClick={() => void togglePlay()}
          whileTap={reducedMotion ? undefined : { scale: 0.93 }}
          aria-label={isPlaying ? 'Пауза' : 'Воспроизвести'}
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D8D5D8]/18 bg-[#141317] text-[#ECE9EC] transition-colors hover:border-[#D8D5D8]/40 hover:bg-[#1C1B20]"
        >
          {isPlaying ? (
            <PauseIcon className="h-3.5 w-3.5" />
          ) : (
            <PlayIcon className="h-3.5 w-3.5 translate-x-[1px]" />
          )}
        </motion.button>
      </div>

      <div className="mt-3.5">
        <div className="group relative flex h-4 items-center">
          <div className="pointer-events-none relative h-[3px] w-full rounded-full bg-white/15">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[#ECE9EC]"
              style={{ width: `${progressPercent}%` }}
            />
            <div
              className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_6px_rgba(0,0,0,0.75)] transition-transform duration-150 group-hover:scale-125"
              style={{ left: `${progressPercent}%` }}
            />
          </div>
          <input
            type="range"
            aria-label="Seek track position"
            min={0}
            max={duration || 1}
            step={0.05}
            value={Math.min(currentTime, duration || 1)}
            onChange={(e) => seek(Number.parseFloat(e.target.value))}
            className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
          />
        </div>
        <div className="mt-0.5 flex items-center justify-between font-mono text-[10px] text-[#777078]/85">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted || volume === 0 ? 'Unmute' : 'Mute'}
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm text-[#777078] transition-colors hover:text-[#D8D5D8]"
          >
            {isMuted || volume === 0 ? (
              <VolumeMuteIcon className="h-3.5 w-3.5" />
            ) : (
              <VolumeHighIcon className="h-3.5 w-3.5" />
            )}
          </button>
          <div className="group relative flex h-4 w-20 items-center">
            <div className="pointer-events-none relative h-[2.5px] w-full rounded-full bg-white/15">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-[#C8C3CA]"
                style={{ width: `${volumePercent}%` }}
              />
              <div
                className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ECE9EC] transition-transform duration-150 group-hover:scale-125"
                style={{ left: `${volumePercent}%` }}
              />
            </div>
            <input
              type="range"
              aria-label="Volume"
              min={0}
              max={1}
              step={0.01}
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(Number.parseFloat(e.target.value))}
              className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleLyrics}
          aria-expanded={lyricsOpen}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-all duration-200 ${
            lyricsOpen
              ? 'border-[#D8D5D8]/25 bg-[#D8D5D8]/10 text-[#ECE9EC]'
              : 'border-[#D8D5D8]/10 bg-transparent text-[#A7A0A8] hover:border-[#D8D5D8]/22 hover:text-[#D8D5D8]'
          }`}
        >
          <LyricsScrollIcon className="h-3.5 w-3.5" />
          <span>Текст</span>
        </button>
      </div>
    </div>
  );
}
