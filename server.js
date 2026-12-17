import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';
const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/5cfff5929f2d05a8ef3173d25df18a31';

app.use(express.json());
app.use(express.static(__dirname));

app.post('/api/contact', async (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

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

    return res.json({ ok: true, message: 'Message sent successfully.' });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: 'Unable to reach mail relay right now. Please email kunalm.mate@gmail.com directly.',
    });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Static portfolio server running at http://${HOST}:${PORT}`);
});
