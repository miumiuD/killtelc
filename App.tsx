import React from 'react';
import { HashRouter, Routes, Route, Outlet } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ThemeDetail from './pages/ThemeDetail';
import StudyMode from './pages/StudyMode';
import PodcastMode from './pages/PodcastMode';
import Profile from './pages/Profile';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        {/* Routes wrapped in Layout (Home, Details) */}
        <Route element={<Layout><Outlet /></Layout>}>
          <Route path="/" element={<Home />} />
          <Route path="/theme/:id" element={<ThemeDetail />} />
        </Route>

        {/* Full screen or Special Pages */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/study/:themeId" element={<div className="h-screen bg-slate-50 max-w-md mx-auto overflow-hidden"><StudyMode /></div>} />
        <Route path="/audio/:themeId" element={<div className="h-screen bg-slate-900 max-w-md mx-auto overflow-hidden"><PodcastMode /></div>} />
      </Routes>
    </HashRouter>
  );
};

export default App;