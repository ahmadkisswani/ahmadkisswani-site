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
