import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import StoryChapters from './components/StoryChapters';
import InteractiveProjects from './components/InteractiveProjects';
import HorizontalGallery from './components/HorizontalGallery';
import CapabilitiesSection from './components/CapabilitiesSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import Contact from './components/Contact';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsConditions from './components/TermsConditions';
import Toast from './components/Toast';
import SplashCursor from './components/reactbits/SplashCursor';
import GhostCursor from './components/reactbits/GhostCursor';

function PortfolioHome({ onShowToast, cursorMode, onSelectCursorMode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5EFE8] text-[#280F14] relative">
      <ScrollProgress />
      <Navbar cursorMode={cursorMode} onSelectCursorMode={onSelectCursorMode} />
      <main className="flex-1">
        <Hero />
        <StoryChapters />
        <InteractiveProjects onShowToast={onShowToast} />
        <div id="gallery">
          <HorizontalGallery />
        </div>
        <CapabilitiesSection />
        <ExperienceTimeline />
        <Contact onShowToast={onShowToast} />
      </main>
    </div>
  );
}

export default function App() {
  const [toastMessage, setToastMessage] = useState(null);
  const [cursorMode, setCursorMode] = useState('splash'); // 'splash' | 'ghost' | 'off'

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  return (
    <>
      {/* Dynamic Cursor Overlays */}
      {cursorMode === 'splash' && (
        <SplashCursor
          colors={['#7E2633', '#C79A7E', '#2B0E13', '#9B3C4B']}
          rainbow={false}
          intensity={0.8}
          force={0.8}
          swirl={3}
          theme="dark"
          zIndex={50}
        />
      )}
      {cursorMode === 'ghost' && (
        <GhostCursor
          color="#C79A7E"
          brightness={0.9}
          size={70}
          trailLength={40}
          theme="dark"
        />
      )}

      <Routes>
        <Route
          path="/"
          element={
            <PortfolioHome
              onShowToast={showToast}
              cursorMode={cursorMode}
              onSelectCursorMode={setCursorMode}
            />
          }
        />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsConditions />} />
      </Routes>
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </>
  );
}
