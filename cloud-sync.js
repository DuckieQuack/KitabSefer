https://kitabsefer-api.howardodell88.workers.dev

function sendToKitabSeferD1(endpoint, payload) {
  fetch(`${KITABSEFER_API_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).catch(() => {});
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Relay Shared Heritage Stories to D1
  document.getElementById('post-story-btn')?.addEventListener('click', () => {
    const title = (document.getElementById('story-title-input')?.value || '').trim();
    const body = (document.getElementById('story-body-input')?.value || '').trim();
    const tradition = document.getElementById('story-tradition-input')?.value || 'both';
    const author = localStorage.getItem('kitabsefer_username') || 'Guest';

    if (!title || !body) return;

    sendToKitabSeferD1('/stories', {
      tradition,
      author_name: author,
      story_text: `${title}\n\n${body}`
    });
  }, true);

  // 2. Relay Zip Code Lookups to D1
  document.getElementById('save-zip-btn')?.addEventListener('click', () => {
    const zip = (document.getElementById('zip-input')?.value || '').trim().replace(/\D/g, '').slice(0, 5);
    if (zip.length < 3) return;

    sendToKitabSeferD1('/listings', {
      zip_code: zip,
      organization_name: 'Zip Code Lookup',
      tradition: 'Both',
      service_times: '',
      contact_email: ''
    });
  }, true);
});
