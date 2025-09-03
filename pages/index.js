import { useState } from 'react';
import Head from 'next/head';
import TextAnalyzer from '../src/components/TextAnalyzer';
import AnalysisResults from '../src/components/AnalysisResults';
import SyntaxTree from '../src/components/SyntaxTree';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [analysisResults, setAnalysisResults] = useState(null);

  const handleAnalysisComplete = (results) => {
    setAnalysisResults(results);
  };

  const handleReset = () => {
    setAnalysisResults(null);
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Multilingual Grammar & Syntax Analyzer</title>
        <meta name="description" content="Compare grammar and syntax across English, Spanish, German, and Russian" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className={styles.header}>
        <h1 className={styles.title}>🌍 Multilingual Grammar & Syntax Analyzer</h1>
        <p className={styles.description}>
          Comparative analysis of grammar and syntax across English, Spanish, German, and Russian
        </p>
      </header>

      <main className={styles.main}>
        <div className={styles.analyzerSection}>
          <TextAnalyzer onAnalysisComplete={handleAnalysisComplete} />
          
          {analysisResults && (
            <button onClick={handleReset} className={styles.resetButton}>
              Analyze New Text
            </button>
          )}
        </div>

        {analysisResults && (
          <div className={styles.resultsSection}>
            <div className={styles.resultsGrid}>
              <div className={styles.resultsLeft}>
                <AnalysisResults results={analysisResults} />
              </div>
              <div className={styles.resultsRight}>
                <SyntaxTree data={analysisResults.syntax_tree} />
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        <p>Built with Next.js and D3.js | Supporting EN, ES, DE, RU</p>
      </footer>
    </div>
  );
}
