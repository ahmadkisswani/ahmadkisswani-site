const copyButton = document.querySelector('.copy-profile');
const copyStatus = document.querySelector('#copy-status');
copyButton?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.label);
    copyStatus.textContent = 'Contact details copied.';
    copyButton.firstChild.textContent = 'Copied ';
    window.setTimeout(() => { copyStatus.textContent = ''; copyButton.firstChild.textContent = 'Copy contact details'; }, 2400);
  } catch {
    copyStatus.textContent = 'Select the title above to copy it.';
  }
});

// Project slider: arrow buttons scroll one card at a time.
document.querySelectorAll('[data-slider]').forEach((slider) => {
  const track = slider.querySelector('.project-track');
  slider.querySelectorAll('[data-dir]').forEach((button) => {
    button.addEventListener('click', () => {
      const card = track.querySelector('.project-card');
      const step = card ? card.getBoundingClientRect().width + 24 : track.clientWidth;
      track.scrollBy({ left: step * Number(button.dataset.dir), behavior: 'smooth' });
    });
  });
});

// Theme toggle: light by default, choice remembered per browser.
// The new theme is revealed as a circle growing from the toggle where supported.
const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  const dark = theme === 'dark';
  if (dark) root.dataset.theme = 'dark';
  else delete root.dataset.theme;
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  themeColor?.setAttribute('content', dark ? '#0e0d0c' : '#ece5db');
  try { localStorage.setItem('theme', theme); } catch { /* storage unavailable */ }
}

if (themeToggle) {
  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

  themeToggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduceMotion) {
      applyTheme(next);
      return;
    }

    const box = themeToggle.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document.startViewTransition(() => applyTheme(next)).ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(.65, 0, .35, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    });
  });
}
