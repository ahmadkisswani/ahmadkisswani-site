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

// Analytics activates only after a valid Google Analytics 4 Measurement ID
// is added to the google-analytics-id meta tag in index.html.
const analyticsId = document.querySelector('meta[name="google-analytics-id"]')?.content.trim();
if (/^G-[A-Z0-9]+$/i.test(analyticsId || '')) {
  const analyticsScript = document.createElement('script');
  analyticsScript.async = true;
  analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(analyticsId)}`;
  document.head.appendChild(analyticsScript);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', analyticsId, { anonymize_ip: true });
}
