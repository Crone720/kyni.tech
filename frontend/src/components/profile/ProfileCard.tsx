import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import type { ParallaxOffset } from '../../hooks/usePointerParallax';
import type { ActivityResponse, PresenceStatus, ProfileData } from '../../types/bio';
import { BadgeStrip } from '../badges/BadgeStrip';
import { AvatarThornFrame, GothicDecorations } from '../decorations/GothicDecorations';
import {
  ArrowDiagonalIcon,
  CheckSigilIcon,
  CopySigilIcon,
  DiscordCrestIcon,
  SocialIcon,
  SoundCloudIcon,
} from '../icons/GothicIcons';

interface ProfileCardProps {
  profile: ProfileData;
  activity: ActivityResponse | null;
  parallax: ParallaxOffset;
  reducedMotion: boolean;
  devOpen: boolean;
  onToggleDev: () => void;
  footerSlot?: ReactNode;
}

const STATUS_META: Record<PresenceStatus, { label: string; dotClass: string }> = {
  online: { label: 'В сети', dotClass: 'bg-[#63C784]' },
  idle: { label: 'Не активен', dotClass: 'bg-[#E5B85B]' },
  dnd: { label: 'Не беспокоить', dotClass: 'bg-[#E05263]' },
  offline: { label: 'Не в сети', dotClass: 'bg-[#6B6670]' },
  unavailable: { label: 'Не в сети', dotClass: 'bg-[#4A464E]' },
};

function formatElapsed(startMs: number, nowMs: number): string {
  const diffSec = Math.max(0, Math.floor((nowMs - startMs) / 1000));
  const hrs = Math.floor(diffSec / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;
  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function DefaultGothicAvatar({ name }: { name: string }) {
  const initial = (name.trim()[0] ?? 'N').toUpperCase();
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#121115] text-[#D8D5D8]">
      <span className="font-display text-2xl font-medium tracking-tight">{initial}</span>
    </div>
  );
}

export function ProfileCard({
  profile,
  activity,
  parallax,
  reducedMotion,
  devOpen,
  onToggleDev,
  footerSlot,
}: ProfileCardProps) {
  const [copied, setCopied] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const activities = activity?.activities ?? [];
  const hasTimestamp = activities.some((item) => Boolean(item.timestamps?.start));

  useEffect(() => {
    if (!hasTimestamp) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [hasTimestamp]);

  const handleCopyUsername = async () => {
    try {
      await navigator.clipboard.writeText(profile.username);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
    }
  };

  const presenceStatus: PresenceStatus = activity?.status ?? 'unavailable';
  const statusMeta = STATUS_META[presenceStatus];

  const soundcloudLink =
    profile.links.find((l) => l.icon.toLowerCase() === 'soundcloud') ?? null;

  const githubLink = profile.links.find((l) => l.icon.toLowerCase() === 'github') ?? null;

  const otherLinks = profile.links.filter(
    (l) =>
      l.icon.toLowerCase() !== 'soundcloud' &&
      l.icon.toLowerCase() !== 'github' &&
      l.icon.toLowerCase() !== 'discord',
  );

  return (
    <motion.section
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full"
      aria-label="Profile"
    >
      <GothicDecorations
        config={profile.decorations}
        theme={profile.theme}
        parallax={parallax}
        reducedMotion={reducedMotion}
      />

      <div className="relative rounded-2xl border border-white/[0.11] bg-[#09090B]/94 shadow-[0_32px_90px_rgba(0,0,0,0.88)]">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[1px] rounded-t-2xl"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.26) 50%, transparent 100%)',
          }}
        />

        <div className="relative h-40 w-full overflow-hidden rounded-t-2xl bg-[#09090B]">
          {profile.banner_url ? (
            <img
              src={profile.banner_url}
              alt=""
              loading="eager"
              className="h-full w-full object-cover object-center brightness-[0.82] contrast-[1.06]"
              style={{
                maskImage:
                  'linear-gradient(to bottom, black 0%, black 34%, rgba(0,0,0,0.55) 68%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 0%, black 34%, rgba(0,0,0,0.55) 68%, transparent 100%)',
              }}
            />
          ) : profile.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt=""
              aria-hidden="true"
              className="h-full w-full scale-125 object-cover opacity-55 blur-2xl saturate-[0.75]"
              style={{
                maskImage:
                  'linear-gradient(to bottom, black 0%, black 30%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 0%, black 30%, transparent 100%)',
              }}
            />
          ) : null}

          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, rgba(9, 9, 11, 0.52) 55%, #09090B 100%)',
            }}
          />
        </div>

        <div className="relative px-5 pb-5 sm:px-6 sm:pb-6">
          <div className="-mt-14 mb-4 flex items-end justify-between gap-3">
            <div className="relative h-[88px] w-[88px] shrink-0">
              {profile.avatar_decoration_url ? (
                <img
                  src={profile.avatar_decoration_url}
                  alt=""
                  className="pointer-events-none absolute -inset-2 z-20 h-[calc(100%+16px)] w-[calc(100%+16px)] object-contain"
                />
              ) : profile.decorations.thorns ? (
                <AvatarThornFrame className="pointer-events-none absolute -inset-1.5 z-20 h-[calc(100%+12px)] w-[calc(100%+12px)]" />
              ) : null}

              <div className="relative z-10 h-full w-full overflow-hidden rounded-full border border-white/20 bg-[#111113] p-0.5 shadow-[0_14px_32px_rgba(0,0,0,0.85)]">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  {profile.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={profile.global_name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <DefaultGothicAvatar name={profile.global_name} />
                  )}
                </div>
              </div>

              {activity?.source_available && (
                <span
                  title={statusMeta.label}
                  aria-label={statusMeta.label}
                  className={`absolute right-0.5 bottom-0.5 z-30 h-4 w-4 rounded-full border-[3px] border-[#09090B] ${statusMeta.dotClass}`}
                />
              )}
            </div>

            <BadgeStrip badges={profile.badges} reducedMotion={reducedMotion} />
          </div>

          <div>
            <div className="flex flex-wrap items-baseline gap-2">
              <h1 className="font-display text-[22px] leading-tight font-medium tracking-tight text-[#F5F3F5]">
                {profile.glyphs[0] && (
                  <span className="mr-1.5 font-normal text-[#777078]">{profile.glyphs[0]}</span>
                )}
                {profile.global_name}
                {profile.glyphs[1] && (
                  <span className="ml-1.5 font-normal text-[#777078]">{profile.glyphs[1]}</span>
                )}
              </h1>
              {profile.pronouns && (
                <span className="text-xs text-[#777078]">{profile.pronouns}</span>
              )}
            </div>

            <div className="mt-1.5 flex items-center gap-2 text-xs text-[#777078]">
              <button
                type="button"
                onClick={handleCopyUsername}
                className="group inline-flex cursor-pointer items-center gap-1.5 text-[#A7A0A8] transition-colors hover:text-[#F5F3F5]"
                title="Скопировать Discord username"
              >
                <DiscordCrestIcon className="h-3.5 w-3.5 text-[#8B8490] transition-colors group-hover:text-[#F5F3F5]" />
                <span>@{profile.username}</span>
                {copied ? (
                  <CheckSigilIcon className="h-3.5 w-3.5 text-[#63C784]" />
                ) : (
                  <CopySigilIcon className="h-3.5 w-3.5 opacity-40 transition-opacity group-hover:opacity-100" />
                )}
              </button>
              {profile.location && (
                <>
                  <span className="opacity-35">·</span>
                  <span>{profile.location}</span>
                </>
              )}
            </div>
          </div>

          {activity?.custom_status && (
            <p className="mt-2.5 text-xs text-[#A7A0A8]">{activity.custom_status}</p>
          )}

          {profile.about && (
            <button
              type="button"
              onClick={onToggleDev}
              aria-expanded={devOpen}
              className={`group mt-4 flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left transition-colors duration-200 ${
                devOpen
                  ? 'border-white/25 bg-white/[0.08]'
                  : 'border-white/[0.08] bg-[#111015]/90 hover:border-white/20 hover:bg-[#16151C]'
              }`}
            >
              <div className="min-w-0">
                <p className="font-display truncate text-[12px] font-medium tracking-tight text-[#F5F3F5]">
                  {profile.about.role}
                </p>
                {profile.about.languages && (
                  <p className="mt-0.5 truncate font-mono text-[11px] text-[#8E8794]">
                    {profile.about.languages}
                  </p>
                )}
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 text-[11.5px] font-medium text-[#A7A0A8] transition-colors group-hover:text-[#F5F3F5]">
                <span>{devOpen ? 'Скрыть' : 'Стек'}</span>
                <span
                  className={`inline-block transition-transform duration-200 ${
                    devOpen ? 'rotate-180' : ''
                  }`}
                >
                  →
                </span>
              </span>
            </button>
          )}

          {(profile.tagline || profile.bio) && (
            <div className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-4">
              {profile.tagline && (
                <p className="text-[13px] font-medium text-[#ECE9EC]">
                  {profile.tagline}
                </p>
              )}
              {profile.bio && (
                <p className="text-[13px] leading-relaxed text-[#A7A0A8]">
                  {profile.bio}
                </p>
              )}
            </div>
          )}

          {activities.length > 0 && (
            <div className="mt-4 space-y-2.5">
              {activities.map((item, idx) => {
                const startMs = item.timestamps?.start ?? null;
                const endMs = item.timestamps?.end ?? null;
                const progress =
                  startMs && endMs && endMs > startMs
                    ? Math.max(0, Math.min(100, ((nowMs - startMs) / (endMs - startMs)) * 100))
                    : null;
                const hasArt = Boolean(item.assets?.large_image);

                return (
                  <div
                    key={`${item.name}-${idx}`}
                    className="relative min-h-[78px] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111015] shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
                  >
                    {hasArt && item.assets?.large_image && (
                      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 sm:w-36">
                        <img
                          src={item.assets.large_image}
                          alt={item.assets.large_text ?? item.name}
                          className="h-full w-full object-cover object-center"
                          style={{
                            maskImage:
                              'linear-gradient(to right, black 0%, black 46%, rgba(0,0,0,0.45) 74%, transparent 100%)',
                            WebkitMaskImage:
                              'linear-gradient(to right, black 0%, black 46%, rgba(0,0,0,0.45) 74%, transparent 100%)',
                          }}
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(90deg, rgba(17,16,21,0.08) 0%, rgba(17,16,21,0.35) 65%, #111015 100%)',
                          }}
                        />
                      </div>
                    )}

                    <div
                      className={`relative z-10 flex min-h-[78px] flex-col justify-center py-3 pr-3.5 ${
                        hasArt ? 'pl-[118px] sm:pl-[132px]' : 'pl-3.5'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[11px] text-[#8A838E]">
                          {item.type_label}{' '}
                          <span className="font-medium text-[#D8D5D8]">{item.name}</span>
                        </span>
                        {startMs && (
                          <span className="shrink-0 font-mono text-[10.5px] text-[#8A838E]">
                            {formatElapsed(startMs, nowMs)}
                          </span>
                        )}
                      </div>

                      {item.details && (
                        <p className="mt-0.5 truncate text-[13.5px] font-medium text-[#F5F3F5]">
                          {item.details}
                        </p>
                      )}
                      {item.state && (
                        <p className="truncate text-[12px] text-[#A7A0A8]">
                          {item.state}
                        </p>
                      )}

                      {progress !== null && (
                        <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-[#ECE9EC]/85 transition-[width] duration-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {(soundcloudLink || githubLink || otherLinks.length > 0) && (
          <div className="mt-4 space-y-2">
            {soundcloudLink && (
            <motion.a
              href={soundcloudLink.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={reducedMotion ? undefined : { y: -1 }}
              whileTap={reducedMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.18 }}
              className="group relative flex w-full items-center justify-between overflow-hidden rounded-full bg-[#FF5500] px-5 py-3 text-[#09090B] transition-colors duration-200 hover:bg-[#FF661A]"
            >
              <span className="flex items-center gap-2.5">
                <SoundCloudIcon className="h-4.5 w-7 text-[#09090B]" />
                <span className="text-[13px] font-semibold tracking-tight text-[#09090B]">
                  SoundCloud
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#09090B]">
                <span>Открыть профиль</span>
                <ArrowDiagonalIcon className="h-3.5 w-3.5 text-[#09090B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.a>
            )}

            {githubLink && (
              <motion.a
                href={githubLink.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={reducedMotion ? undefined : { y: -1 }}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.18 }}
                className="group flex w-full items-center justify-between rounded-full border border-white/[0.11] bg-[#141318] px-5 py-2.5 text-[#ECE9EC] transition-colors duration-200 hover:border-white/25 hover:bg-[#1B1A22]"
              >
                <span className="flex items-center gap-2.5">
                  <SocialIcon name="github" className="h-4.5 w-4.5 text-[#F5F3F5]" />
                  <span className="text-[13px] font-medium tracking-tight text-[#F5F3F5]">
                    GitHub
                  </span>
                </span>

                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#A7A0A8] transition-colors group-hover:text-[#F5F3F5]">
                  <span>{githubLink.handle}</span>
                  <ArrowDiagonalIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.a>
            )}

            {otherLinks.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {otherLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2 rounded-full border border-white/10 bg-[#141318]/80 px-4 py-2 text-xs text-[#D8D5D8] transition-colors hover:border-white/25 hover:bg-[#1C1B22]"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <SocialIcon
                        name={link.icon}
                        className="h-3.5 w-3.5 shrink-0 text-[#A7A0A8] group-hover:text-white"
                      />
                      <span className="truncate font-medium">{link.label}</span>
                    </span>
                    <ArrowDiagonalIcon className="h-3 w-3 shrink-0 text-[#777078] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </a>
                ))}
              </div>
            )}
          </div>
          )}
        </div>

        <div className="overflow-hidden rounded-b-2xl">{footerSlot}</div>
      </div>
    </motion.section>
  );
}
