import React, { useState, useEffect } from 'react';
import './ResultPage.css';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy } from "firebase/firestore";

function ResultPage() {
  const [ideas, setIdeas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        const q = query(collection(db, "ideas"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const ideasData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setIdeas(ideasData);
      } catch (error) {
        console.error("Error fetching documents: ", error);
        alert("データの取得に失敗しました。");
      } finally {
        setIsLoading(false);
      }
    };

    fetchIdeas();
  }, []);

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => alert('URLをコピーしました！'))
      .catch(err => console.error('URLのコピーに失敗しました: ', err));
  };

  const renderContent = () => {
    if (isLoading) {
      return <p>ローディング中...</p>;
    }
    if (ideas.length === 0) {
      return <p>まだアイデアは投稿されていません。</p>;
    }
    return (
      <div className="Ideas-list">
        {ideas.map((item) => (
          <div key={item.id} className="Idea-card">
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
    );
  };

  return (
    <div className="ResultPage-container">
      <h1 className="ResultPage-title">ブレスト結果</h1>

      <div className="Share-section">
        <p>このページを共有して、他のメンバーにも結果を見せましょう！</p>
        <input type="text" readOnly value={window.location.href} className="Share-url-input" />
        <button onClick={handleCopyUrl} className="Share-button">URLをコピー</button>
      </div>

      {renderContent()}
    </div>
  );
}

export default ResultPage;
