// Forms are delivered by email through FormSubmit (https://formsubmit.co), free, no backend needed.
// The first submission sends an activation email to the address below: click "Activate" once.
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/institutzidnii@gmail.com';

const SUBJECTS = {
  registration: "[ZIDNII] Nouvelle inscription (cours d'essai)",
  contact: '[ZIDNII] Nouveau message de contact',
  newsletter: '[ZIDNII] Nouvel abonné à la newsletter',
};

export async function submitForm(type, data) {
  const payload = {
    ...data,
    formulaire: type,
    _subject: SUBJECTS[type] || '[ZIDNII] Formulaire du site',
    _template: 'table',
    _honey: '',
  };
  if (data.email) payload._replyto = data.email;

  const res = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  let json = null;
  try { json = await res.json(); } catch { /* ignore */ }
  if (!res.ok || String(json?.success) !== 'true') {
    throw new Error(json?.message || `HTTP ${res.status}`);
  }
  return json;
}
