import type { LrcLine, ParsedLrc } from '../types/bio';

const TIME_TAG_REGEX = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g;
const META_TAG_REGEX = /^\[(ti|ar|al|offset):(.+)\]$/i;

export function parseLrc(raw: string): ParsedLrc {
  const result: ParsedLrc = {
    offsetMs: 0,
    lines: [],
  };

  const rawLines = raw.replace(/\r\n/g, '\n').split('\n');

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;

    const metaMatch = trimmed.match(META_TAG_REGEX);
    if (metaMatch && metaMatch[1] && metaMatch[2]) {
      const key = metaMatch[1].toLowerCase();
      const val = metaMatch[2].trim();
      if (key === 'ti') result.title = val;
      else if (key === 'ar') result.artist = val;
      else if (key === 'al') result.album = val;
      else if (key === 'offset') {
        const parsed = Number.parseInt(val, 10);
        if (!Number.isNaN(parsed)) result.offsetMs = parsed;
      }
      continue;
    }

    const timestamps: number[] = [];
    TIME_TAG_REGEX.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = TIME_TAG_REGEX.exec(trimmed)) !== null) {
      const minutes = Number.parseInt(match[1] ?? '0', 10);
      const seconds = Number.parseInt(match[2] ?? '0', 10);
      const fracRaw = match[3] ?? '0';
      const fracSeconds =
        fracRaw.length === 1
          ? Number.parseInt(fracRaw, 10) / 10
          : fracRaw.length === 2
            ? Number.parseInt(fracRaw, 10) / 100
            : Number.parseInt(fracRaw, 10) / 1000;
      timestamps.push(minutes * 60 + seconds + fracSeconds);
    }

    if (timestamps.length === 0) continue;

    const text = trimmed.replace(TIME_TAG_REGEX, '').trim();
    for (const time of timestamps) {
      result.lines.push({
        time: Math.max(0, time + result.offsetMs / 1000),
        text,
        isBreak: text.length === 0,
      });
    }
  }

  result.lines.sort((a, b) => a.time - b.time);
  return result;
}

export function findActiveLyricIndex(lines: LrcLine[], currentTime: number): number {
  if (lines.length === 0) return -1;
  const first = lines[0];
  if (!first || currentTime < first.time) return -1;

  let low = 0;
  let high = lines.length - 1;
  let active = -1;

  while (low <= high) {
    const mid = (low + high) >> 1;
    const item = lines[mid];
    if (item && item.time <= currentTime) {
      active = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  if (active >= 0 && lines[active]?.isBreak) {
    return -1;
  }
  return active;
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
