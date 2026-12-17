const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/5cfff5929f2d05a8ef3173d25df18a31';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (!name || name.length > 120) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid name.' });
  }
  if (!email || email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (!message || message.length > 4000) {
    return res.status(400).json({ ok: false, error: 'Please enter a message.' });
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const upstream = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://kunalmate.dev',
        Referer: 'https://kunalmate.dev/',
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: 'New Portfolio Contact!',
        _template: 'table',
        _captcha: 'false',
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    const data = await upstream.json().catch(() => ({}));
    const accepted = upstream.ok && (data.success === true || data.success === 'true');

    if (!accepted) {
      return res.status(502).json({
        ok: false,
        error: data.message || 'Unable to forward message right now. Please email kunalm.mate@gmail.com directly.',
      });
    }

    return res.status(200).json({ ok: true, message: 'Message sent successfully.' });
  } catch {
    return res.status(502).json({
      ok: false,
      error: 'Unable to reach mail relay right now. Please email kunalm.mate@gmail.com directly.',
    });
  }
}
