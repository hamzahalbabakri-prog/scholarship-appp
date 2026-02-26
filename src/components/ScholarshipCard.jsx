import React from 'react';

const ScholarshipCard = ({ scholarship, isFavorite, onToggleFavorite }) => {
  return (
    <div className="scholarship-card">
      <div className="card-image-wrapper">
        <img src={scholarship.image} alt={scholarship.name} className="university-image" />
        <div className="funding-badge">
          {scholarship.fundingType} Funding
        </div>
        <button
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(scholarship.id);
          }}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <svg viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      <div className="card-content">
        <h3 className="university-name">{scholarship.name}</h3>
        <p className="scholarship-major">Major: {scholarship.major}</p>

        <div className="card-details">
          <div className="detail-item">
            <span className="icon">📍</span>
            <span className="text">{scholarship.location}</span>
          </div>
          <div className="detail-item">
            <span className="icon">💰</span>
            <span className="text">{scholarship.amount}</span>
          </div>
        </div>

        <div className="card-footer">
          <div className="deadline-box">
            <span className="deadline-label">Deadline</span>
            <span className="deadline-date">{scholarship.deadline}</span>
          </div>
          <a href={scholarship.applyUrl} target="_blank" rel="noopener noreferrer" className="apply-btn">
            Apply Now
          </a>
        </div>
      </div>

      <style jsx>{`
        .scholarship-card {
          background: white;
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1px solid var(--border);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .scholarship-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          border-color: var(--accent);
        }
        .card-image-wrapper {
          position: relative;
          height: 240px;
          overflow: hidden;
        }
        .university-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .scholarship-card:hover .university-image {
          transform: scale(1.1);
        }
        .funding-badge {
          position: absolute;
          top: 16px;
          right: 16px;
          background: var(--accent);
          color: white;
          padding: 6px 12px;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .favorite-btn {
          position: absolute;
          top: 16px;
          left: 16px;
          background: rgba(255, 255, 255, 0.9);
          color: var(--text-muted);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 5;
        }
        .favorite-btn svg {
          width: 20px;
          height: 20px;
        }
        .favorite-btn:hover {
          transform: scale(1.1);
          color: var(--error);
        }
        .favorite-btn.active {
          background: var(--error);
          color: white;
          border-color: var(--error);
        }
        .card-content {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .university-name {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 4px;
          line-height: 1.2;
        }
        .scholarship-major {
          color: var(--accent);
          font-weight: 600;
          font-size: 0.875rem;
          margin-bottom: 20px;
        }
        .card-details {
          margin-bottom: 24px;
          display: grid;
          gap: 12px;
        }
        .detail-item {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-muted);
          font-size: 0.9rem;
        }
        .card-footer {
          margin-top: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 20px;
          border-top: 1px solid var(--border);
        }
        .deadline-box {
          display: flex;
          flex-direction: column;
        }
        .deadline-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          color: var(--text-muted);
          font-weight: 700;
          letter-spacing: 0.05em;
        }
        .deadline-date {
          font-weight: 700;
          color: var(--error);
          font-size: 0.9rem;
        }
        .apply-btn {
          background: var(--primary);
          color: white;
          padding: 10px 20px;
          border-radius: var(--radius-md);
          font-weight: 700;
          text-decoration: none;
          font-size: 0.9rem;
          transition: all 0.2s;
        }
        .apply-btn:hover {
          background: var(--accent);
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
};

export default ScholarshipCard;
