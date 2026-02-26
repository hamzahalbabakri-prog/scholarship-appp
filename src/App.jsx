import React, { useState } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import './index.css';

function App() {
  const [userProfile, setUserProfile] = useState(null);

  const handleOnboardingComplete = (profile) => {
    setUserProfile(profile);
    window.scrollTo(0, 0);
  };

  return (
    <div className="App">
      {!userProfile ? (
        <div className="hero-section">
          <div className="container">
            <h1 className="h1" style={{ textAlign: 'center', marginTop: '40px' }}>
              Find Your Path to Global Education
            </h1>
            <p className="text-lg" style={{ textAlign: 'center', marginBottom: '40px' }}>
              Smart scholarship matching platform for ambitious students.
            </p>
            <Onboarding onComplete={handleOnboardingComplete} />
          </div>
        </div>
      ) : (
        <Dashboard userProfile={userProfile} />
      )}

      <footer className="main-footer">
        <div className="container">
          <p>© 2026 ScholarPath Portal. Built for future leaders.</p>
        </div>
      </footer>

      <style jsx>{`
        .hero-section {
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          padding: 60px 0;
          min-height: 100vh;
        }
        .main-footer {
          padding: 40px 0;
          text-align: center;
          color: var(--text-muted);
          border-top: 1px solid var(--border);
          background: white;
        }
      `}</style>
    </div>
  );
}

export default App;
