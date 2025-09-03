import { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './TextAnalyzer.module.css';

const TextAnalyzer = ({ onAnalysisComplete }) => {
  const [text, setText] = useState('');
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [samples, setSamples] = useState([]);

  const languages = {
    en: 'English',
    es: 'Spanish',
    de: 'German',
    ru: 'Russian'
  };

  // Load sample sentences when language changes
  useEffect(() => {
    const loadSamples = async () => {
      try {
        const response = await axios.get(`/api/samples?lang=${language}`);
        setSamples(response.data.samples || []);
      } catch (err) {
        console.error('Failed to load samples:', err);
        setSamples([]);
      }
    };
    loadSamples();
  }, [language]);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError('Please enter some text to analyze');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/analyze', {
        text: text.trim(),
        language: language
      });

      onAnalysisComplete(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleAnalyze();
    }
  };

  const handleSampleClick = (sample) => {
    setText(sample);
  };

  return (
    <div className={styles.textAnalyzer}>
      <div className={styles.inputSection}>
        <div className={styles.languageSelector}>
          <label htmlFor="language">Language:</label>
          <select 
            id="language"
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className={styles.languageSelect}
          >
            {Object.entries(languages).map(([code, name]) => (
              <option key={code} value={code}>{name}</option>
            ))}
          </select>
        </div>

        {samples.length > 0 && (
          <div className={styles.samplesSection}>
            <label>Sample sentences ({languages[language]}):</label>
            <div className={styles.sampleButtons}>
              {samples.map((sample, index) => (
                <button
                  key={index}
                  onClick={() => handleSampleClick(sample)}
                  className={styles.sampleButton}
                  type="button"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className={styles.textInputSection}>
          <label htmlFor="text-input">Enter text to analyze:</label>
          <textarea
            id="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={`Enter text in ${languages[language]}... (Ctrl+Enter to analyze)`}
            className={styles.textInput}
            rows="4"
          />
        </div>

        <button 
          onClick={handleAnalyze} 
          disabled={loading || !text.trim()}
          className={styles.analyzeButton}
        >
          {loading ? 'Analyzing...' : 'Analyze Text'}
        </button>

        {error && <div className={styles.errorMessage}>{error}</div>}
      </div>
    </div>
  );
};

export default TextAnalyzer;
