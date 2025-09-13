import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import TopPage from './pages/TopPage';
import BrainstormPage from './pages/BrainstormPage';
import ResultPage from './pages/ResultPage';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main className="App-content">
        <Routes>
          <Route path="/" element={<TopPage />} />
          <Route path="/brainstorm" element={<BrainstormPage />} />
          <Route path="/result" element={<ResultPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
