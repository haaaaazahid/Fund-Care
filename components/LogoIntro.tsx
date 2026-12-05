'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const INTRO_MS = 8200;
const COIN_ANGLES = [0, 60, 120, 180, 240, 300];

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem('fc-intro-seen') === '1';
  } catch {
    return false;
  }
}

export default function LogoIntro() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const reducedMotion = useReducedMotion();
  const introStartedAt = useRef(0);
  const audioContext = useRef<AudioContext | null>(null);

  function stopIntroSound() {
    if (audioContext.current) {
      void audioContext.current.close();
      audioContext.current = null;
    }
    setSoundEnabled(false);
  }

  async function toggleIntroSound() {
    if (soundEnabled) {
      stopIntroSound();
      return;
    }

    try {
      const AudioContextClass = window.AudioContext;
      const context = new AudioContextClass();
      audioContext.current = context;
      await context.resume();
      setSoundEnabled(true);

      const elapsed = (Date.now() - introStartedAt.current) / 1000;
      const notes = [
        { at: 0.48, frequency: 784 },
        { at: 0.82, frequency: 988 },
        { at: 1.16, frequency: 1175 },
        { at: 1.50, frequency: 880 },
        { at: 1.84, frequency: 1047 },
        { at: 2.18, frequency: 1319 },
      ];

      for (const note of notes) {
        const delay = note.at - elapsed;
        if (delay < 0) continue;
        const start = context.currentTime + delay;
        const oscillator = context.createOscillator();
        const overtone = context.createOscillator();
        const gain = context.createGain();
        const overtoneGain = context.createGain();
        oscillator.type = 'sine';
        overtone.type = 'triangle';
        oscillator.frequency.setValueAtTime(note.frequency, start);
        overtone.frequency.setValueAtTime(note.frequency * 2.01, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.13, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.72);
        overtoneGain.gain.setValueAtTime(0.0001, start);
        overtoneGain.gain.exponentialRampToValueAtTime(0.035, start + 0.01);
        overtoneGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);
        oscillator.connect(gain).connect(context.destination);
        overtone.connect(overtoneGain).connect(context.destination);
        oscillator.start(start);
        overtone.start(start);
        oscillator.stop(start + 0.75);
        overtone.stop(start + 0.45);
      }

      const whooshDelay = 2.55 - elapsed;
      if (whooshDelay >= 0) {
        const start = context.currentTime + whooshDelay;
        const duration = 1.45;
        const length = Math.floor(context.sampleRate * duration);
        const buffer = context.createBuffer(1, length, context.sampleRate);
        const channel = buffer.getChannelData(0);
        for (let i = 0; i < length; i += 1) {
          const fadeIn = Math.min(1, i / (length * 0.2));
          const fadeOut = Math.pow(1 - i / length, 1.7);
          channel[i] = (Math.random() * 2 - 1) * fadeIn * fadeOut;
        }
        const source = context.createBufferSource();
        const filter = context.createBiquadFilter();
        const gain = context.createGain();
        source.buffer = buffer;
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(220, start);
        filter.frequency.exponentialRampToValueAtTime(2600, start + 0.95);
        filter.frequency.exponentialRampToValueAtTime(900, start + duration);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.085, start + 0.55);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        source.connect(filter).connect(gain).connect(context.destination);
        source.start(start);
        source.stop(start + duration);
      }

      const finishDelay = 5.12 - elapsed;
      const finishAt = finishDelay >= 0 ? context.currentTime + finishDelay : context.currentTime;
      {
        const start = finishAt;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(1318.5, start);
        oscillator.frequency.exponentialRampToValueAtTime(1760, start + 0.24);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.075, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.85);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.9);
      }
    } catch {
      stopIntroSound();
    }
  }

  useEffect(() => () => {
    if (audioContext.current) void audioContext.current.close();
  }, []);

  const closeIntro = () => {
    stopIntroSound();
    try {
      window.sessionStorage.setItem('fc-intro-seen', '1');
    } catch {
      // The intro can still be dismissed when storage is unavailable.
    }
    setVisible(false);
  };

  useEffect(() => {
    setMounted(true);
    if (!reducedMotion && !hasSeenIntro()) {
      introStartedAt.current = Date.now();
      setVisible(true);
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (!mounted || !visible || reducedMotion) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(closeIntro, INTRO_MS);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeIntro();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mounted, visible, reducedMotion]);

  if (!mounted || reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#06101f] px-4 py-12 text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Fund Care logo introduction"
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <motion.div
              className="absolute left-1/2 top-1/2 h-[min(110vw,900px)] w-[min(110vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(201,162,39,.19) 0%, rgba(201,162,39,.07) 34%, transparent 70%)',
              }}
              initial={{ opacity: 0, scale: 0.72 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            />
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(255,239,181,.45) 0 1px, transparent 1.5px)',
                backgroundSize: '68px 68px',
              }}
            />
          </div>

          <div className="relative flex w-full max-w-[680px] flex-col items-center justify-center">
            <div className="relative aspect-square w-[min(82vw,62svh,560px)] max-w-full">
              {/* Fine animated rings frame the mark without placing a solid disc behind it. */}
              <motion.div
                className="pointer-events-none absolute inset-[4%] rounded-full border border-[#e2c783]/35"
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{ opacity: [0, 0.65, 0.35], scale: [0.82, 1, 1.04] }}
                transition={{ delay: 0.15, duration: 5.8, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              />
              <motion.div
                className="pointer-events-none absolute inset-[9%] rounded-full border border-[#e2c783]/15"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: [0, 0.4, 0.18], scale: [0.9, 1.02, 1.06] }}
                transition={{ delay: 0.55, duration: 5.4, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              />

              {/* A warm medallion gives the logo's soft white halo a clean, intentional edge on the dark intro canvas. */}
              <div className="pointer-events-none absolute inset-[12%] rounded-full border border-[#d9bb78]/35 bg-[#f7f5ef] shadow-[0_18px_70px_rgba(0,0,0,.32)]" aria-hidden="true" />

              {/* Coins orbit first, then disappear as the real mark assembles. */}
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.86, rotate: 0 }}
                animate={{ opacity: [0, 1, 1, 0], scale: [0.86, 1, 1, 0.96], rotate: 360 }}
                transition={{
                  delay: 0.25,
                  duration: 2.8,
                  times: [0, 0.16, 0.76, 1],
                  ease: 'linear',
                }}
                aria-hidden="true"
              >
                {COIN_ANGLES.map((angle) => {
                  const radians = (angle * Math.PI) / 180;
                  const left = 50 + 43 * Math.cos(radians);
                  const top = 50 + 43 * Math.sin(radians);
                  return (
                    <div
                      key={angle}
                      className="absolute flex h-[clamp(19px,4.4vmin,31px)] w-[clamp(19px,4.4vmin,31px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#fff0a6] bg-[radial-gradient(circle_at_32%_28%,#fff4bd_0%,#e2b83d_42%,#9b711b_100%)] font-serif text-[clamp(10px,2vmin,15px)] text-[#17304e] shadow-[0_0_20px_rgba(226,184,61,.42)]"
                      style={{ left: left + '%', top: top + '%' }}
                    >
                      ₹
                    </div>
                  );
                })}
              </motion.div>

              {/* The rising arrow is revealed from its lower end to its peak. */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath:
                    'polygon(27% 65%, 38% 43%, 50% 54%, 66% 33%, 72% 42%, 52% 66%, 40% 56%, 33% 73%)',
                }}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ clipPath: 'inset(100% 0 0 0)', y: 24, opacity: 0 }}
                  animate={{ clipPath: 'inset(0% 0 0 0)', y: 0, opacity: 1 }}
                  transition={{
                    delay: 2.55,
                    duration: 1.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Image
                    src="/logo.svg"
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 640px) 82vw, 560px"
                    className="object-contain"
                  />
                </motion.div>
              </div>

              {/* The original coin stacks settle into their exact logo position. */}
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 3.35, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                style={{ clipPath: 'inset(37% 20% 34% 51%)' }}
              >
                <Image
                  src="/logo.svg"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 640px) 82vw, 560px"
                  className="object-contain"
                />
              </motion.div>

              {/* The hand fades in last, supporting the completed symbol. */}
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0, y: 18, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 4.05, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                style={{ clipPath: 'inset(57% 16% 16% 16%)' }}
              >
                <Image
                  src="/logo.svg"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 640px) 82vw, 560px"
                  className="object-contain"
                />
              </motion.div>

              {/* Final crossfade restores the complete, untouched brand artwork. */}
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 5.05, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src="/logo.svg"
                  alt="Fund Care — Invest today for better tomorrow"
                  fill
                  priority
                  sizes="(max-width: 640px) 82vw, 560px"
                  className="object-contain"
                />
              </motion.div>
            </div>

            <motion.p
              className="mt-5 text-center text-[9px] font-medium uppercase tracking-[0.34em] text-[#e6cc8c]/70 sm:text-[10px]"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 6.15, duration: 0.8 }}
            >
              A smarter future begins here
            </motion.p>
          </div>

          <button
            type="button"
            data-intro-control
            onClick={toggleIntroSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Turn intro sound off' : 'Enable intro sound'}
            className="absolute right-5 top-5 rounded-full border border-white/25 px-4 py-2 text-xs tracking-wide text-white/75 backdrop-blur transition hover:border-[#e2c783] hover:text-white sm:right-7 sm:top-7"
          >
            {soundEnabled ? 'Sound on · ♪' : 'Enable sound · ♪'}
          </button>

          <button
            type="button"
            data-intro-control
            onClick={closeIntro}
            className="absolute bottom-5 left-5 rounded-full border border-white/25 px-4 py-2 text-xs tracking-wide text-white/75 backdrop-blur transition hover:border-[#e2c783] hover:text-white sm:bottom-7 sm:left-7"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
