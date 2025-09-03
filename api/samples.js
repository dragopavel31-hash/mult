const { SAMPLE_SENTENCES } = require('./dictionaries');

export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { lang } = req.query;

    if (!lang) {
      return res.status(400).json({ error: 'Language parameter is required' });
    }

    const samples = SAMPLE_SENTENCES[lang];
    if (!samples) {
      return res.status(404).json({ error: `No samples found for language: ${lang}` });
    }

    res.status(200).json({ samples });
  } catch (error) {
    console.error('Samples endpoint error:', error);
    res.status(500).json({ error: 'Failed to get samples' });
  }
}
