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
