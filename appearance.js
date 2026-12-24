// Apply saved preferences before painting the storefront.
(() => {
  let dark = false;
  let motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    dark = localStorage.getItem('mitcha_theme') === 'dark';
    const savedMotion = localStorage.getItem('mitcha_motion');
    if (savedMotion !== null) motion = savedMotion === 'on';
  } catch {}
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.motion = motion ? 'on' : 'off';
})();
