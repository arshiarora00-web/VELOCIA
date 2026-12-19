import { useLayoutEffect, useEffect, useRef, useState } from 'react';

// Every page has its own stylesheet in src/styles/pages. Only the stylesheet of the page
// that is on screen stays in the document, so page styles can never leak into each other.
const styleUrls = import.meta.glob('../styles/pages/*.css', {
  query: '?url',
  import: 'default',
  eager: true,
});

const loading = new Map();

function loadStyle(name) {
  const href = styleUrls[`../styles/pages/${name}.css`];
  if (!href) return Promise.resolve(null);

  if (!loading.has(name)) {
    loading.set(
      name,
      new Promise((resolve) => {
        const existing = document.querySelector(`link[data-page-style="${name}"]`);
        if (existing) return resolve(existing);
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.dataset.pageStyle = name;
        link.onload = () => resolve(link);
        link.onerror = () => {
          link.remove();
          loading.delete(name);
          resolve(null);
        };
        document.head.appendChild(link);
      }),
    );
  }
  return loading.get(name);
}

function removeOtherStyles(keep) {
  document.querySelectorAll('link[data-page-style]').forEach((link) => {
    if (link.dataset.pageStyle !== keep) {
      loading.delete(link.dataset.pageStyle);
      link.remove();
    }
  });
}

/**
 * Returns the location whose stylesheet is ready. The previous page stays on screen until
 * the next page's CSS has loaded, so there is never a flash of unstyled content.
 */
export default function usePageStyle(location, styleName) {
  const [ready, setReady] = useState(null);
  const readyStyle = useRef(null);

  useEffect(() => {
    let active = true;
    loadStyle(styleName).then(() => {
      if (!active) return;
      readyStyle.current = styleName;
      setReady({ location, styleName });
    });
    return () => {
      active = false;
    };
  }, [location, styleName]);

  // Once the new page is committed, drop the stylesheets of earlier pages.
  useLayoutEffect(() => {
    if (ready) removeOtherStyles(ready.styleName);
  }, [ready]);

  return ready ? ready.location : null;
}
