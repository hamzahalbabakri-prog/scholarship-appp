import React, { useState, useEffect } from 'react';
import ScholarshipCard from './ScholarshipCard';
import { fetchScholarshipsFromSheet } from '../utils/gsheets';

const Dashboard = ({ userProfile }) => {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    major: userProfile?.major || '',
    country: userProfile?.preferredCountry || ''
  });
  const [activeTab, setActiveTab] = useState('matched'); // 'matched', 'explore', 'favorites'
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('scholarpath_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('scholarpath_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const loadData = async () => {
    const data = await fetchScholarshipsFromSheet();
    setScholarships(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    // Poll for updates every 5 minutes (300,000ms)
    const interval = setInterval(loadData, 300000);
    return () => clearInterval(interval);
  }, []);

  // Simple fuzzy search utility for typo tolerance
  const fuzzyMatch = (text, query) => {
    if (!query) return true;
    if (!text) return false;

    const normalizedText = text.toLowerCase();
    const normalizedQuery = query.toLowerCase();

    // Exact or partial match
    if (normalizedText.includes(normalizedQuery)) return true;

    // Simple typo tolerance (Levenshtein distance of 1-2 depending on length)
    // For this implementation, we'll use a character-based fuzzy check
    let matches = 0;
    let textIdx = 0;
    let queryIdx = 0;

    while (textIdx < normalizedText.length && queryIdx < normalizedQuery.length) {
      if (normalizedText[textIdx] === normalizedQuery[queryIdx]) {
        matches++;
        queryIdx++;
      }
      textIdx++;
    }

    // If we matched at least 70% of the query characters in order, consider it a match
    return (matches / normalizedQuery.length) >= 0.7;
  };

  const filteredScholarships = scholarships.filter(s => {
    // Basic fuzzy search check for major and country (applies to all tabs if filters exist)
    const fuzzyMajor = !filters.major || fuzzyMatch(s.major, filters.major);
    const fuzzyCountry = !filters.country || fuzzyMatch(s.country, filters.country);

    if (activeTab === 'favorites') {
      return favorites.includes(s.id) && fuzzyMajor && fuzzyCountry;
    }

    if (activeTab === 'explore') {
      return fuzzyMajor && fuzzyCountry;
    }

    // Default 'matched' tab includes profile logic
    const matchesMajor = !filters.major || fuzzyMajor;
    const matchesCountry = !filters.country || fuzzyCountry;
    return matchesMajor && matchesCountry;
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Finding the best opportunities for you...</p>
        <style jsx>{`
                    .loading-state {
                        height: 100vh;
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        align-items: center;
                        color: var(--text-muted);
                    }
                    .spinner {
                        width: 40px;
                        height: 40px;
                        border: 3px solid var(--border);
                        border-top-color: var(--accent);
                        border-radius: 50%;
                        animation: spin 1s linear infinite;
                        margin-bottom: 20px;
                    }
                    @keyframes spin { to { transform: rotate(360deg); } }
                `}</style>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="container">
          <div className="header-flex">
            <div>
              <h1 className="h1">Student Opportunity Portal</h1>
              <p className="text-lg">Matched with your profile: <strong>{userProfile?.major}</strong> in <strong>{userProfile?.preferredCountry}</strong></p>
            </div>
            <div className="stats-group">
              <button onClick={() => window.location.reload()} className="btn-edit-profile">Change Profile</button>
              <div className="stats-accent">
                <span className="count">{filteredScholarships.length}</span>
                <span className="label">Opportunities</span>
              </div>
            </div>
          </div>

          <nav className="dashboard-nav">
            <button
              className={`nav-item ${activeTab === 'matched' ? 'active' : ''}`}
              onClick={() => setActiveTab('matched')}
            >
              Recommended
            </button>
            <button
              className={`nav-item ${activeTab === 'explore' ? 'active' : ''}`}
              onClick={() => setActiveTab('explore')}
            >
              Explore All
            </button>
            <button
              className={`nav-item ${activeTab === 'favorites' ? 'active' : ''}`}
              onClick={() => setActiveTab('favorites')}
            >
              My Favorites ({favorites.length})
            </button>
          </nav>
        </div>
      </header>

      <main className="container">
        <section className="filter-bar glass">
          <div className="filter-group">
            <label>Target Major</label>
            <input
              type="text"
              name="major"
              placeholder="Search by Major..."
              value={filters.major}
              onChange={handleFilterChange}
            />
          </div>
          <div className="filter-group">
            <label>Target Country</label>
            <input
              type="text"
              name="country"
              placeholder="Search by Country..."
              value={filters.country}
              onChange={handleFilterChange}
            />
          </div>
        </section>

        <div className="feed-grid">
          {filteredScholarships.length > 0 ? (
            filteredScholarships.map(s => (
              <ScholarshipCard
                key={s.id}
                scholarship={s}
                isFavorite={favorites.includes(s.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))
          ) : (
            <div className="no-results">
              <h3>No scholarships found matching your criteria.</h3>
              <p>Try adjusting your search or check back later.</p>
            </div>
          )}
        </div>
      </main>

      <style jsx>{`
        .dashboard-container {
          min-height: 100vh;
          background: var(--bg-main);
          padding-bottom: 80px;
        }
        .dashboard-header {
          background: white;
          padding: 60px 0 40px;
          border-bottom: 1px solid var(--border);
          margin-bottom: 0;
        }
        .header-flex {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .stats-group {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .btn-edit-profile {
          background: white;
          border: 1px solid var(--border);
          padding: 10px 20px;
          border-radius: var(--radius-md);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-edit-profile:hover {
          background: var(--bg-main);
          border-color: var(--accent);
        }
        .stats-accent {
          text-align: right;
          background: var(--primary);
          color: white;
          padding: 20px 30px;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
        }
        .stats-accent .count {
          display: block;
          font-size: 2.5rem;
          font-weight: 800;
          line-height: 1;
        }
        .stats-accent .label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          opacity: 0.8;
        }
        .dashboard-nav {
          display: flex;
          gap: 10px;
          margin-top: 30px;
          border-bottom: 1px solid var(--border);
          padding-bottom: 0;
        }
        .nav-item {
          padding: 12px 24px;
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--text-muted);
          background: none;
          border-bottom: 2px solid transparent;
          transition: all 0.2s;
        }
        .nav-item:hover {
          color: var(--primary);
        }
        .nav-item.active {
          color: var(--accent);
          border-bottom-color: var(--accent);
        }
        .filter-bar {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          padding: 30px;
          margin: -30px 0 40px;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow);
          z-index: 10;
          position: relative;
        }
        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .filter-group label {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-muted);
        }
        .filter-group input {
          background: white;
          border: 1px solid var(--border);
          padding: 12px 16px;
          border-radius: var(--radius-md);
          font-size: 1rem;
          transition: all 0.2s;
        }
        .filter-group input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
          outline: none;
        }
        .feed-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 30px;
        }
        .no-results {
          grid-column: 1 / -1;
          text-align: center;
          padding: 100px 0;
          color: var(--text-muted);
        }
        @media (max-width: 768px) {
          .header-flex { flex-direction: column; align-items: flex-start; gap: 20px; }
          .filter-bar { grid-template-columns: 1fr; }
          .stats-accent { text-align: left; width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
