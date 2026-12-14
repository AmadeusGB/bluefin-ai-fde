/* finesse · register=brand · A=ice and midnight · B=FangYuan · C=interactive illustration · D=depth with static fallback · E=procedural geometry */
'use client';
import { useSyncExternalStore, useState } from 'react';
import { Box, ImageIcon } from 'lucide-react';
import { TidalScene, type OceanKind } from './tidal-scene';

function listen(notify: () => void) {
  const watcher = new MutationObserver(notify);
  const container = document.querySelector('[data-voyage]');
  if (container)
    watcher.observe(container, {
      attributes: true,
      attributeFilter: ['data-scene'],
    });
  const query = matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', notify);
  return () => {
    watcher.disconnect();
    query.removeEventListener('change', notify);
  };
}
const preference = () =>
  document.querySelector('[data-voyage][data-scene]') ||
  matchMedia('(prefers-reduced-motion: reduce)').matches ||
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    ?.saveData
    ? 'photo'
    : 'model';
const initial = () => 'original' as const;

// Without scripts, prioritize the original, captioned photograph.
export function SceneSwitch({
  children,
  kind,
  caption,
}: {
  children: React.ReactNode;
  kind: OceanKind;
  caption: string;
}) {
  const defaultView = useSyncExternalStore(listen, preference, initial);
  const [choice, setView] = useState<'model' | 'photo'>();
  const view = defaultView === 'photo' ? 'photo' : (choice ?? defaultView);
  return (
    <div className="ocean-switch" data-view={view}>
      {children}
      {view === 'model' && <TidalScene variant="photo" kind={kind} />}
      <fieldset
        hidden={defaultView === 'photo'}
        className="ocean-tabs"
        aria-label="切换展示内容"
      >
        <button
          type="button"
          aria-pressed={view === 'model'}
          onClick={() => setView('model')}
        >
          <Box aria-hidden size={17} />
          3D
        </button>
        <button
          type="button"
          aria-pressed={view !== 'model'}
          onClick={() => setView('photo')}
        >
          <ImageIcon aria-hidden size={17} />
          {caption}
        </button>
      </fieldset>
    </div>
  );
}
