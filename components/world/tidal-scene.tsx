/* finesse · register=brand · A=ice and midnight · B=FangYuan · C=interactive illustration · D=depth with static fallback · E=procedural geometry */
'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Rotate3D } from 'lucide-react';
import { usePathname } from 'next/navigation';
import type { mountOcean } from './ocean-engine';

export type OceanKind = 'marlin' | 'pages' | 'network' | 'orbit' | 'loop';
type Engine = NonNullable<ReturnType<typeof mountOcean>>;

const pauseKey = 'bluefin:pause-motion';
function sceneFor(path: string): OceanKind {
  if (/^\/(about|brand|founders|contact)(\/|$)/.test(path)) return 'marlin';
  if (
    /^\/(knowledge|research|answers|training|services\/personal-knowledge)(\/|$)/.test(
      path,
    )
  )
    return 'pages';
  if (/^\/(events|partners|news)(\/|$)/.test(path)) return 'network';
  if (/^\/(services|solutions|fde|evidence)(\/|$)/.test(path)) return 'loop';
  return 'orbit';
}

// Keep the poster, article and all navigation in the initial HTML. The canvas
// is decoration and is mounted only when close to the viewport.
export function TidalScene({
  kind,
  variant = 'inline',
}: {
  kind?: OceanKind;
  variant?: 'hero' | 'inline' | 'compact' | 'photo';
}) {
  const path = usePathname();
  const model = kind ?? sceneFor(path);
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<Engine | null>(null);
  const [mode, setMode] = useState<'still' | 'playing' | 'paused'>('still');
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const container = el.closest('[data-voyage]');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const save = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    let version = 0;
    let inRange = false;
    function stop() {
      version++;
      engine.current?.cleanup();
      engine.current = null;
      setMode('still');
    }
    function update() {
      if (container?.hasAttribute('data-scene') || reduce.matches || save) {
        stop();
        return;
      }
      if (!el || !inRange || engine.current) return;
      const target = el;
      const tag = ++version;
      void import('./ocean-engine')
        .then(({ mountOcean }) => {
          if (tag !== version) return;
          const stage = mountOcean(target, model, stop);
          if (!stage) return;
          engine.current = stage;
          let paused = false;
          try {
            paused = localStorage.getItem(pauseKey) === 'true';
          } catch {
            /* storage may be disabled */
          }
          stage.pause(paused);
          setMode(paused ? 'paused' : 'playing');
        })
        .catch(() => {
          if (tag === version) stop();
        });
    }
    const io = new IntersectionObserver(
      ([e]) => {
        inRange = e.isIntersecting;
        if (inRange) update();
      },
      { rootMargin: '160px' },
    );
    const watcher = new MutationObserver(update);
    if (container)
      watcher.observe(container, {
        attributes: true,
        attributeFilter: ['data-scene'],
      });
    io.observe(el);
    reduce.addEventListener('change', update);
    return () => {
      io.disconnect();
      watcher.disconnect();
      version++;
      reduce.removeEventListener('change', update);
      engine.current?.cleanup();
      engine.current = null;
    };
  }, [model]);
  function pause() {
    const paused = mode === 'playing';
    engine.current?.pause(paused);
    setMode(paused ? 'paused' : 'playing');
    try {
      localStorage.setItem(pauseKey, String(paused));
    } catch {
      /* session only */
    }
  }
  return (
    <div
      data-ocean={model}
      data-mode={mode}
      className={'ocean-scene ocean-' + variant}
    >
      <div
        className="ocean-viewport"
        title={mode === 'playing' ? '左右拖动可旋转，点击转一周' : undefined}
        ref={host}
        aria-hidden="true"
      >
        <Image
          unoptimized
          alt=""
          src={'/world/depth/' + model + '.webp'}
          width={960}
          height={650}
          loading={variant === 'hero' ? 'eager' : 'lazy'}
          draggable={false}
        />
      </div>
      {mode !== 'still' && (
        <fieldset className="ocean-controls" aria-label="三维动画">
          {mode === 'playing' && (
            <button
              type="button"
              onClick={() => engine.current?.spin()}
              title="旋转一周"
              aria-label="旋转一周"
            >
              <Rotate3D size={18} aria-hidden />
              {variant === 'hero' && <span>旋转一周</span>}
            </button>
          )}
          <button
            type="button"
            onClick={pause}
            title={mode === 'paused' ? '播放动画' : '暂停动画'}
            aria-label={mode === 'paused' ? '播放动画' : '暂停动画'}
          >
            {mode === 'paused' ? (
              <Play size={16} aria-hidden />
            ) : (
              <Pause size={16} aria-hidden />
            )}
          </button>
        </fieldset>
      )}
    </div>
  );
}
