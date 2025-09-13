import React from 'react';
import { Routes, Route } from 'react-router-dom';
import TopPage from './pages/TopPage';
import BrainstormPage from './pages/BrainstormPage';
import ResultPage from './pages/ResultPage';
import './App.css';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<TopPage />} />
        <Route path="/brainstorm" element={<BrainstormPage />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </div>
  );
}

export default App;
