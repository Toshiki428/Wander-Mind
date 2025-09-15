import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { situations, technologies } from '../keywords';
import './BrainstormPage.css';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

function BrainstormPage() {
  const [theme, setTheme] = useState('');
  const [idea, setIdea] = useState('');
  const [isStarted, setIsStarted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [selectedSituation, setSelectedSituation] = useState('');
  const [selectedTechnology, setSelectedTechnology] = useState('');
  const [timeLeft, setTimeLeft] = useState(180);
  const navigate = useNavigate();

  useEffect(() => {
    // ブレストの開始から、タイマーが0になるまで処理
    if (!isStarted || timeLeft <= 0) return;

    const timerId = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, isStarted]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    if (!theme.trim()) {
      alert('解決したい課題を入力してください。');
      return;
    }
    // キーワード生成
    const randomSituation = situations[Math.floor(Math.random() * situations.length)];
    const randomTechnology = technologies[Math.floor(Math.random() * technologies.length)];
    setSelectedSituation(randomSituation);
    setSelectedTechnology(randomTechnology);

    // ブレスト開始
    setIsStarted(true);
  };

  const handleSubmit = async () => {
    if (!idea) {
      alert('アイデアを入力してください。');
      return;
    }
    setIsSubmitting(true);

    try {
      const newIdea = {
        theme: theme,
        idea: idea,
        keywords: [selectedSituation, selectedTechnology],
        createdAt: serverTimestamp(),
      };
      await addDoc(collection(db, "ideas"), newIdea);
      navigate('/result');
    } catch (e) {
      console.error("Error adding document: ", e);
      alert("エラーが発生しました。投稿に失敗しました。");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="BrainstormPage-container">
      {/* 1. 課題入力 */}
      <div className="Brainstorm-section">
        <h2 className="Brainstorm-title">1. 解決したい課題を入力</h2>
        <div className="Theme-input-wrapper">
          <input
            type="text"
            className="Brainstorm-input"
            placeholder="例：朝起きるのが楽になる方法"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            disabled={isStarted}
          />
          {!isStarted && (
            <button className="Button Button-start" onClick={handleStart}>
              ブレスト開始
            </button>
          )}
        </div>
      </div>

      {isStarted && (
        <>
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
            <h2 className="Brainstorm-title">3. 思考の旅 ({formatTime(timeLeft)})</h2>
            <div className="Timer-display">
              <div className="Timer-bar" style={{ width: `${(timeLeft / 180) * 100}%` }}></div>
            </div>
          </div>

          {/* 4. アイデア投稿 */}
          <div className="Brainstorm-section">
            <h2 className="Brainstorm-title">4. アイデアを書き出す</h2>
            <textarea
              className={`Idea-textarea ${timeLeft <= 0 ? 'time-up' : ''}`}
              placeholder="キーワードをヒントに、最高のアイデアを一つだけ書き出そう"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
            />
            <button
              className="Button Button-submit"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? '投稿中...' : 'アイデアを投稿する'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default BrainstormPage;
