import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { BackgroundStage } from './components/background/BackgroundStage';
import { LyricsPanel } from './components/music/LyricsPanel';
import { MusicPlayer } from './components/music/MusicPlayer';
import { DeveloperPanel } from './components/profile/DeveloperPanel';
import { ProfileCard } from './components/profile/ProfileCard';
import { useActivityStream } from './hooks/useActivityStream';
import { usePointerParallax } from './hooks/usePointerParallax';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useTrackPlayer } from './hooks/useTrackPlayer';

type RightPanel = 'none' | 'lyrics' | 'dev';

export function App() {
  const reducedMotion = useReducedMotion();
  const parallax = usePointerParallax(reducedMotion);
  const { profile, activity } = useActivityStream();
  const player = useTrackPlayer(profile.music);

  const [rightPanel, setRightPanel] = useState<RightPanel>('none');

  useEffect(() => {
    if (profile.global_name) {
      document.title = profile.global_name;
    }
  }, [profile.global_name]);

  const toggleLyrics = () => {
    setRightPanel((prev) => (prev === 'lyrics' ? 'none' : 'lyrics'));
  };

  const toggleDev = () => {
    setRightPanel((prev) => (prev === 'dev' ? 'none' : 'dev'));
  };

  const isPanelOpen = rightPanel !== 'none';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full text-[#D8D5D8]">
        <BackgroundStage
          backgroundUrl={profile.background_url}
          theme={profile.theme}
          reducedMotion={reducedMotion}
        />

        <audio ref={player.audioRef} src={player.track.audio_url} preload="metadata" />

        <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl items-center justify-center px-4 py-10">
          <div className="relative flex w-full flex-col items-center justify-center gap-4 lg:flex-row">
            <div
              className={`w-full max-w-[440px] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isPanelOpen ? 'lg:-translate-x-[238px]' : 'lg:translate-x-0'
              }`}
              style={{ willChange: 'transform' }}
            >
              <ProfileCard
                profile={profile}
                activity={activity}
                parallax={parallax}
                reducedMotion={reducedMotion}
                devOpen={rightPanel === 'dev'}
                onToggleDev={toggleDev}
                footerSlot={
                  <MusicPlayer
                    player={player}
                    lyricsOpen={rightPanel === 'lyrics'}
                    onToggleLyrics={toggleLyrics}
                    reducedMotion={reducedMotion}
                  />
                }
              />
            </div>

            <div className="flex w-full justify-center lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-[calc(50%-2px)] lg:w-[460px] lg:items-center">
              <div className="w-full max-w-[440px] lg:pointer-events-auto lg:max-w-none">
                <AnimatePresence mode="wait" initial={false}>
                  {rightPanel === 'lyrics' && (
                    <LyricsPanel
                      key="lyrics-panel"
                      lines={player.lrcLines}
                      activeIndex={player.activeLyricIndex}
                      currentTime={player.currentTime}
                      onSeek={(t) => void player.seekAndPlay(t)}
                      onClose={() => setRightPanel('none')}
                      reducedMotion={reducedMotion}
                    />
                  )}
                  {rightPanel === 'dev' && profile.about && (
                    <DeveloperPanel
                      key="dev-panel"
                      about={profile.about}
                      onClose={() => setRightPanel('none')}
                      reducedMotion={reducedMotion}
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
