import React, { useState, useEffect } from 'react';
import { situations, technologies } from '../keywords';
import './BrainstormPage.css';

function BrainstormPage() {
  const [theme, setTheme] = useState('');
  const [idea, setIdea] = useState('');

  const [selectedSituation, setSelectedSituation] = useState('');
  const [selectedTechnology, setSelectedTechnology] = useState('');

  useEffect(() => {
    const randomSituation = situations[Math.floor(Math.random() * situations.length)];
    const randomTechnology = technologies[Math.floor(Math.random() * technologies.length)];
    setSelectedSituation(randomSituation);
    setSelectedTechnology(randomTechnology);
  }, []);

  return (
    <div className="BrainstormPage-container">
      {/* 1. 課題入力 */}
      <div className="Brainstorm-section">
        <h2 className="Brainstorm-title">1. 解決したい課題を入力</h2>
        <input
          type="text"
          className="Brainstorm-input"
          placeholder="例：朝起きるのが楽になる方法"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        />
      </div>

      {/* 2. お題表示 */}
      <div className="Brainstorm-section">
        <h2 className="Brainstorm-title">2. 発想のヒント</h2>
        <div className="Keywords-display">
          <div className="Keyword-wrapper">
            <span className="Keyword-label">状況・問いかけ</span>
            <div className="Keyword-box">{selectedSituation}</div>
          </div>
          <span className="Keyword-divider">×</span>
          <div className="Keyword-wrapper">
            <span className="Keyword-label">モノ・技術</span>
            <div className="Keyword-box">{selectedTechnology}</div>
          </div>
        </div>
      </div>

      {/* 3. タイマー */}
      <div className="Brainstorm-section">
        <h2 className="Brainstorm-title">3. 思考の旅 (3:00)</h2>
        <div className="Timer-display">
          <p>タイマー実装エリア</p>
        </div>
      </div>

      {/* 4. アイデア投稿 */}
      <div className="Brainstorm-section">
        <h2 className="Brainstorm-title">4. アイデアを書き出す</h2>
        <textarea
          className="Idea-textarea"
          placeholder="キーワードをヒントに、最高のアイデアを一つだけ書き出そう"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
        />
        <button className="Submit-button">アイデアを投稿する</button>
      </div>
    </div>
  );
}

export default BrainstormPage;
