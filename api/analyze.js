const { analyzeText, SUPPORTED_LANGUAGES } = require('./dictionaries');

export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text, language } = req.body;

    // Validation
    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Text cannot be empty' });
    }

    if (!language || !SUPPORTED_LANGUAGES[language]) {
      return res.status(400).json({ 
        error: `Language '${language}' not supported. Supported languages: ${Object.keys(SUPPORTED_LANGUAGES).join(', ')}` 
      });
    }

    // Analyze the text
    const result = analyzeText(text.trim(), language);

    res.status(200).json(result);
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Analysis failed: ' + error.message });
  }
}
