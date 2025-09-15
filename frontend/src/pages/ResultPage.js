import React, { useState, useEffect } from 'react';
import './ResultPage.css';
import { situations, technologies } from '../keywords';

// モックデータ（DBから取得するデータの代わり）
const mockIdeas = [
  {
    theme: '満員電車のストレスを軽減する方法',
    idea: 'AIがリアルタイムで車内の騒音や混雑を分析し、ノイズキャンセリングヘッドホンを通じて最適な癒やし音楽を生成・再生することで、満員電車の中にいながらでも個人の静かな空間を作り出すアプリ。',
    keywords: [situations[0], technologies[0]],
    timestamp: '2025-09-15T12:00:00.000Z',
  },
  {
    theme: 'チームの貢献度を公平に評価する方法',
    idea: 'ブロックチェーン技術を使い、タスクの進捗を不変の記録として刻むプロジェクト管理ツール。締め切り直前でも、完了した分までの貢献が公正に評価され、スマートコントラクトによって自動で報酬が支払われる仕組み。',
    keywords: [situations[1], technologies[1]],
    timestamp: '2025-09-15T12:05:00.000Z',
  }
];

function ResultPage() {
  const [ideas, setIdeas] = useState([]);

  useEffect(() => {
    // 本来はここでDBからデータを取得する
    // 今回はモックデータをセットする
    setIdeas(mockIdeas);
  }, []);

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => alert('URLをコピーしました！'))
      .catch(err => console.error('URLのコピーに失敗しました: ', err));
  };

  return (
    <div className="ResultPage-container">
      <h1 className="ResultPage-title">ブレスト結果</h1>

      <div className="Share-section">
        <p>このページを共有して、他のメンバーにも結果を見せましょう！</p>
        <input type="text" readOnly value={window.location.href} className="Share-url-input" />
        <button onClick={handleCopyUrl} className="Share-button">URLをコピー</button>
      </div>

      {ideas.length > 0 ? (
        <div className="Ideas-list">
          {ideas.map((item, index) => (
            <div key={index} className="Idea-card">
              <div className="Idea-header">
                <h2 className="Idea-theme">課題: {item.theme}</h2>
                <div className="Idea-keywords">
                  ヒント:
                  <span className="Keyword-box-result">{item.keywords[0]}</span>
                  <span className="Keyword-divider-result">×</span>
                  <span className="Keyword-box-result">{item.keywords[1]}</span>
                </div>
              </div>
              <p className="Idea-text">{item.idea}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>まだアイデアは投稿されていません。</p>
      )}
    </div>
  );
}

export default ResultPage;
