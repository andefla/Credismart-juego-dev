const root = document.documentElement;

if (root.classList.contains('mobile-loading')) {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('../css/mobile.css', import.meta.url);
  const styled = new Promise((resolve, reject) => {
    stylesheet.addEventListener('load', resolve, {once:true});
    stylesheet.addEventListener('error', reject, {once:true});
  });
  const desktop = [...document.body.childNodes];
  document.head.append(stylesheet);
  try {
    const [mobile] = await Promise.all([import('./mobile.js'), styled]);
    await mobile.mountMobile();
    root.classList.remove('mobile-loading');
  } catch (error) {
    stylesheet.remove();
    document.body.replaceChildren(...desktop);
    for (const desktopStylesheet of document.querySelectorAll('[data-desktop-style]')) {
      desktopStylesheet.media = 'all';
    }
    root.classList.remove('mobile-loading');
    console.warn('No se pudo iniciar la vista móvil.', error);
    await import('./experience.js');
  }
} else {
  await import('./experience.js');
}
