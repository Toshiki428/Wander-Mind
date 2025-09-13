import React from 'react';
import { useNavigate } from 'react-router-dom';

function TopPage() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/brainstorm');
  };

  return (
    <div className="TopPage-container">
      <div className="TopPage-description">
        <p>
          アイデアは、既知の知識を旅して作り出すもの。<br />
          このサービスは、ランダムなキーワードの組み合わせを羅針盤に、<br />
          一人では見つけられない「発想の旅」へとあなたを誘います。
        </p>
      </div>

      <div className="HowToUse-section">
        <h2 className="HowToUse-title">Wander-Mindの使い方</h2>
        <div className="HowToUse-steps">
          <div className="HowToUse-step">
            <h3>1. テーマ設定</h3>
            <p>ブレストしたいお題を入力し、「旅の準備」をします。</p>
          </div>
          <div className="HowToUse-step">
            <h3>2. キーワード取得</h3>
            <p>発想の「羅針盤」となる２つのキーワードがランダムに選ばれます。</p>
          </div>
          <div className="HowToUse-step">
            <h3>3. ３分間の思考の旅</h3>
            <p>タイマー開始！キーワードをヒントに、最高のアイデアを一つ、時間内にひねり出しましょう。</p>
          </div>
        </div>
      </div>

      <button onClick={handleStart} className="TopPage-button">
        ブレストを始める
      </button>

    </div>
  );
}

export default TopPage;
