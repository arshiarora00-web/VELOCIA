const scriptPromises = new Map();

export async function loadLegacyScripts(scripts = []) {
  for (const item of scripts) {
    if (item.src) {
      const file = item.src.split('/').pop();
      const key = `/src/legacy-js/${file}`;
      if (!scriptPromises.has(key)) {
        const promise = new Promise((resolve, reject) => {
          const existing = document.querySelector(`script[data-velocia-script="${file}"]`);
          if (existing) { resolve(); return; }
          const script = document.createElement('script');
          script.src = key;
          script.dataset.velociaScript = file;
          script.onload = resolve;
          script.onerror = () => { scriptPromises.delete(key); reject(new Error(`Failed loading ${file}`)); };
          document.body.appendChild(script);
        });
        scriptPromises.set(key, promise);
      }
      await scriptPromises.get(key);
    } else if (item.inline) {
      const script = document.createElement('script');
      script.text = item.inline;
      document.body.appendChild(script);
      script.remove();
    }
  }
  document.dispatchEvent(new Event('velocia:page-mounted'));
}
