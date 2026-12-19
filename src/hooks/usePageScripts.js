import { useEffect } from 'react';
import '../lib/recentlyViewed.js';

// Plain-JS page scripts (forms, localStorage tables, 360° viewers ...) live in src/scripts.
// They are bundled as text so they also work in the production build.
const sources = import.meta.glob('../scripts/*.js', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const EVENT_TARGETS = [document, window];

/**
 * Runs the given page scripts (e.g. ['wishlist', 'compare']) each time the page mounts,
 * and removes the global listeners they registered when the page unmounts.
 */
export default function usePageScripts(names = []) {
  const key = names.join(',');

  useEffect(() => {
    const registered = [];
    const originals = EVENT_TARGETS.map((target) => target.addEventListener);

    // Record every listener the scripts add to document/window so it can be cleaned up.
    EVENT_TARGETS.forEach((target, i) => {
      target.addEventListener = function (type, handler, options) {
        registered.push([target, type, handler, options]);
        return originals[i].call(this, type, handler, options);
      };
    });

    try {
      names.forEach((name) => {
        const code = sources[`../scripts/${name}.js`];
        if (!code) {
          console.warn(`Page script "${name}" not found`);
          return;
        }
        // Top-level functions are also exposed on window because some scripts
        // build markup that calls them (onclick="deleteCar(1)").
        const fnNames = [...code.matchAll(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)/gm)].map(
          (m) => m[1],
        );
        const exposed = fnNames.map((fn) => `window.${fn} = ${fn};`).join('\n');
        // eslint-disable-next-line no-new-func
        new Function(`${exposed}\n${code}`)();
      });
    } catch (error) {
      console.error('Page script failed:', error);
    } finally {
      EVENT_TARGETS.forEach((target, i) => {
        target.addEventListener = originals[i];
      });
    }

    document.dispatchEvent(new Event('velocia:page-mounted'));

    return () => {
      registered.forEach(([target, type, handler, options]) =>
        target.removeEventListener(type, handler, options),
      );
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
