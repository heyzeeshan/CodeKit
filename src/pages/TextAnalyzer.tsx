import React, { useState, useMemo } from 'react';
import { FileText, BarChart3 } from 'lucide-react';

interface TextStats {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  readingTime: number;
  avgWordsPerSentence: number;
  avgCharsPerWord: number;
  mostCommonWords: { word: string; count: number }[];
}

const TextAnalyzer: React.FC = () => {
  const [text, setText] = useState('');

  const analyzeText = (inputText: string): TextStats => {
    if (!inputText.trim()) {
      return {
        characters: 0,
        charactersNoSpaces: 0,
        words: 0,
        sentences: 0,
        paragraphs: 0,
        readingTime: 0,
        avgWordsPerSentence: 0,
        avgCharsPerWord: 0,
        mostCommonWords: [],
      };
    }

    const characters = inputText.length;
    const charactersNoSpaces = inputText.replace(/\s/g, '').length;
    
    // Words
    const words = inputText.trim().split(/\s+/).filter(word => word.length > 0);
    const wordCount = words.length;

    // Sentences
    const sentences = inputText.split(/[.!?]+/).filter(sentence => sentence.trim().length > 0);
    const sentenceCount = sentences.length;

    // Paragraphs
    const paragraphs = inputText.split(/\n\s*\n/).filter(para => para.trim().length > 0);
    const paragraphCount = paragraphs.length;

    // Reading time (average 200 words per minute)
    const readingTime = Math.ceil(wordCount / 200);

    // Averages
    const avgWordsPerSentence = sentenceCount > 0 ? Math.round(wordCount / sentenceCount * 10) / 10 : 0;
    const avgCharsPerWord = wordCount > 0 ? Math.round(charactersNoSpaces / wordCount * 10) / 10 : 0;

    // Most common words
    const wordFreq: { [key: string]: number } = {};
    words.forEach(word => {
      const cleanWord = word.toLowerCase().replace(/[^\w]/g, '');
      if (cleanWord.length > 2) { // Ignore very short words
        wordFreq[cleanWord] = (wordFreq[cleanWord] || 0) + 1;
      }
    });

    const mostCommonWords = Object.entries(wordFreq)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([word, count]) => ({ word, count }));

    return {
      characters,
      charactersNoSpaces,
      words: wordCount,
      sentences: sentenceCount,
      paragraphs: paragraphCount,
      readingTime,
      avgWordsPerSentence,
      avgCharsPerWord,
      mostCommonWords,
    };
  };

  const stats = useMemo(() => analyzeText(text), [text]);

  return (
    <div className="text-analyzer-page">
      <div className="page-header">
        <FileText size={28} />
        <h1>Text Analyzer</h1>
        <p>Analyze your text for detailed statistics and insights</p>
      </div>

      <div className="text-analyzer-container">
        <div className="input-section">
          <label htmlFor="text-input">Text to Analyze</label>
          <textarea
            id="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste or type your text here to analyze..."
            className="text-input"
            rows={12}
          />
        </div>

        <div className="stats-section">
          <h3>
            <BarChart3 size={20} />
            Text Statistics
          </h3>
          
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{stats.characters.toLocaleString()}</div>
              <div className="stat-label">Characters</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">{stats.charactersNoSpaces.toLocaleString()}</div>
              <div className="stat-label">Characters (no spaces)</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">{stats.words.toLocaleString()}</div>
              <div className="stat-label">Words</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">{stats.sentences.toLocaleString()}</div>
              <div className="stat-label">Sentences</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">{stats.paragraphs.toLocaleString()}</div>
              <div className="stat-label">Paragraphs</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">{stats.readingTime}</div>
              <div className="stat-label">Reading Time (min)</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">{stats.avgWordsPerSentence}</div>
              <div className="stat-label">Avg Words/Sentence</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">{stats.avgCharsPerWord}</div>
              <div className="stat-label">Avg Chars/Word</div>
            </div>
          </div>

          {stats.mostCommonWords.length > 0 && (
            <div className="common-words-section">
              <h4>Most Common Words</h4>
              <div className="common-words-list">
                {stats.mostCommonWords.map((item, index) => (
                  <div key={index} className="word-item">
                    <span className="word">{item.word}</span>
                    <span className="count">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TextAnalyzer;
