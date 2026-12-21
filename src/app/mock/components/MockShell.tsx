import type { ReactNode } from 'react';

export type Ground = 'warm' | 'cool' | 'neutral';

/** Reads ?ground=warm|cool|neutral, so every mock page stays statically prerendered. */
const groundScript = `(function () {
  var ground = new URLSearchParams(location.search).get('ground');
  if (['warm', 'cool', 'neutral'].indexOf(ground) === -1) return;
  var root = document.querySelector('.mock-root');
  if (root) root.setAttribute('data-ground', ground);
})();`;

export const MockShell = ({ ground, children }: { ground: Ground; children: ReactNode }) => (
  <>
    <div id="top" className="mock-root" data-ground={ground}>
      {children}
    </div>
    <script dangerouslySetInnerHTML={{ __html: groundScript }} />
  </>
);
