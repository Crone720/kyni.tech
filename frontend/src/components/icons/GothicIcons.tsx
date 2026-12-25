import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function PlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M8.2 5.45C7.2 4.86 6 5.58 6 6.74v10.52c0 1.16 1.2 1.88 2.2 1.29l9.1-5.26a1.5 1.5 0 0 0 0-2.58L8.2 5.45Z" />
    </svg>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <rect x="6.5" y="5" width="4" height="14" rx="1.4" />
      <rect x="13.5" y="5" width="4" height="14" rx="1.4" />
    </svg>
  );
}

export function VolumeHighIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M11 5.5L6.5 9.2H3.8a1 1 0 0 0-1 1v3.6a1 1 0 0 0 1 1h2.7L11 18.5V5.5Z" />
      <path d="M15.2 9.1a4.2 4.2 0 0 1 0 5.8" />
      <path d="M18.2 6.6a7.8 7.8 0 0 1 0 10.8" />
    </svg>
  );
}

export function VolumeMuteIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M11 5.5L6.5 9.2H3.8a1 1 0 0 0-1 1v3.6a1 1 0 0 0 1 1h2.7L11 18.5V5.5Z" />
      <path d="M16 9.5l5 5M21 9.5l-5 5" />
    </svg>
  );
}

export function LyricsScrollIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 6h12" />
      <path d="M4 11h10" />
      <path d="M4 16h6" />
      <path d="M16.5 17.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm0 0V10l4-1.2" />
    </svg>
  );
}

export function LockSigilIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="5" y="11" width="14" height="9" rx="2.5" />
      <path d="M8 11V8a4 4 0 1 1 8 0v3" />
    </svg>
  );
}

export function CloseCrossIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </svg>
  );
}

export function ArrowDiagonalIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M6 14L14 6M7.5 6H14v6.5" />
    </svg>
  );
}

export function CopySigilIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="7" y="7" width="9" height="9" rx="2" />
      <path d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-6A1.5 1.5 0 0 0 4 5.5v6A1.5 1.5 0 0 0 5.5 13H7" />
    </svg>
  );
}

export function CheckSigilIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  );
}

export function DiscordCrestIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.02.06.03.09.02 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02ZM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12Zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12Z" />
    </svg>
  );
}

export function SoundCloudIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 28 16" fill="currentColor" {...props}>
      <rect x="0.8" y="9.4" width="1.6" height="4.4" rx="0.8" />
      <rect x="3.5" y="7.1" width="1.6" height="7.1" rx="0.8" />
      <rect x="6.2" y="5.6" width="1.6" height="8.6" rx="0.8" />
      <rect x="8.9" y="6.6" width="1.6" height="7.6" rx="0.8" />
      <path d="M12.4 14.2h10.8a3.6 3.6 0 0 0 .5-7.16A5.2 5.2 0 0 0 13.7 5.2a4.6 4.6 0 0 0-1.3.42v8.58Z" />
    </svg>
  );
}

export function TelegramWingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.66 3.72a1.2 1.2 0 0 0-1.26-.18L3.45 10.1a1.1 1.1 0 0 0 .08 2.05l3.9 1.32 1.46 4.7a1 1 0 0 0 1.66.41l2.22-2.2 3.85 2.83a1.2 1.2 0 0 0 1.88-.72l2.58-13.6a1.2 1.2 0 0 0-.42-1.17Z" />
    </svg>
  );
}

export function GithubSigilIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.2A9.8 9.8 0 0 0 8.9 21.3c.49.09.67-.21.67-.47v-1.7c-2.72.59-3.3-1.31-3.3-1.31-.45-1.13-1.09-1.43-1.09-1.43-.89-.61.07-.6.07-.6.98.07 1.5 1.01 1.5 1.01.87 1.5 2.29 1.06 2.85.81.09-.63.34-1.06.62-1.31-2.17-.25-4.46-1.09-4.46-4.84 0-1.07.38-1.94 1.01-2.63-.1-.25-.44-1.24.1-2.59 0 0 .82-.26 2.7 1a9.4 9.4 0 0 1 4.9 0c1.87-1.26 2.69-1 2.69-1 .54 1.35.2 2.34.1 2.59.63.69 1.01 1.56 1.01 2.63 0 3.76-2.29 4.59-4.47 4.83.35.3.67.9.67 1.82v2.7c0 .26.18.57.68.47A9.8 9.8 0 0 0 12 2.2Z" />
    </svg>
  );
}

export function LinkChainIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M10 14l4-4" />
      <path d="M8.5 15.5l-1.8 1.8a3.2 3.2 0 0 1-4.5-4.5l3-3a3.2 3.2 0 0 1 4.5 0" />
      <path d="M15.5 8.5l1.8-1.8a3.2 3.2 0 0 1 4.5 4.5l-3 3a3.2 3.2 0 0 1-4.5 0" />
    </svg>
  );
}

export function SocialIcon({ name, className }: { name: string; className?: string }) {
  switch (name.toLowerCase()) {
    case 'discord':
      return <DiscordCrestIcon className={className} />;
    case 'soundcloud':
      return <SoundCloudIcon className={className} />;
    case 'telegram':
      return <TelegramWingIcon className={className} />;
    case 'github':
      return <GithubSigilIcon className={className} />;
    default:
      return <LinkChainIcon className={className} />;
  }
}
