import styles from './AnalysisResults.module.css';

const AnalysisResults = ({ results }) => {
  if (!results) return null;

  const getPosColor = (pos) => {
    const colors = {
      'noun': '#96ceb4',
      'sustantivo': '#96ceb4',
      'Substantiv': '#96ceb4',
      'существительное': '#96ceb4',
      'verb': '#ffeaa7',
      'verbo': '#ffeaa7',
      'Verb': '#ffeaa7',
      'глагол': '#ffeaa7',
      'adj': '#dda0dd',
      'adjetivo': '#dda0dd',
      'Adjektiv': '#dda0dd',
      'прилагательное': '#dda0dd',
      'adv': '#98d8c8',
      'adverbio': '#98d8c8',
      'Adverb': '#98d8c8',
      'наречие': '#98d8c8',
      'unknown': '#f7f1e3'
    };
    return colors[pos] || '#f7f1e3';
  };

  return (
    <div className={styles.analysisResults}>
      <h3>Analysis Results</h3>
      
      <div className={styles.originalText}>
        <h4>Original Text ({results.language.toUpperCase()}):</h4>
        <p className={styles.textDisplay}>{results.text}</p>
      </div>

      <div className={styles.posAnalysis}>
        <h4>Parts of Speech Analysis:</h4>
        <div className={styles.wordTags}>
          {results.analysis.map((item, index) => (
            <span
              key={index}
              className={styles.wordTag}
              style={{
                backgroundColor: getPosColor(item.pos),
                color: '#333',
                padding: '4px 8px',
                margin: '2px',
                borderRadius: '4px',
                display: 'inline-block',
                fontSize: '14px',
                border: '1px solid #ddd'
              }}
              title={`${item.clean_word}: ${item.pos}`}
            >
              {item.word}
              <small style={{ display: 'block', fontSize: '10px', opacity: 0.8 }}>
                {item.pos}
              </small>
            </span>
          ))}
        </div>
      </div>

      <div className={styles.legend}>
        <h4>Legend:</h4>
        <div className={styles.legendItems}>
          <span className={styles.legendItem}>
            <span className={styles.legendColor} style={{ backgroundColor: '#96ceb4' }}></span>
            Noun/Sustantivo/Substantiv/Существительное
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendColor} style={{ backgroundColor: '#ffeaa7' }}></span>
            Verb/Verbo/Verb/Глагол
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendColor} style={{ backgroundColor: '#dda0dd' }}></span>
            Adjective/Adjetivo/Adjektiv/Прилагательное
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendColor} style={{ backgroundColor: '#98d8c8' }}></span>
            Adverb/Adverbio/Adverb/Наречие
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendColor} style={{ backgroundColor: '#f7f1e3' }}></span>
            Unknown
          </span>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResults;
