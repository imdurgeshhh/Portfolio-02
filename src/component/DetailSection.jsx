import React from 'react'
import './DetailSection.css'
import avatarImg from '../assets/IMG_4343.JPG'

const DetailSection = () => {
  return (
    <section className="ds-card">
      <div className="ds-avatar" aria-hidden="true">
        <img src={avatarImg} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover', }} />
      </div>

      <h2 className="ds-name">Durgesh Nandan Sahu</h2>
      <span className="ds-badge">Software Engineer</span>

      <hr className="ds-divider" />

      <ul className="ds-info-list" role="list">
        <li className="ds-info-item">
          <span className="ds-icon" aria-hidden="true">
            {/* mail icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>
              <path d="m22 6-10 7L2 6"/>
            </svg>
          </span>
          <div className="ds-text">
            <span className="ds-label">Email</span>
            <span className="ds-value">durgxhhh@gmail.com</span>
          </div>
        </li>

        <li className="ds-info-item">
          <span className="ds-icon" aria-hidden="true">
            {/* phone icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.89.32 1.76.59 2.6a2 2 0 0 1-.45 2.11L8 9a16 16 0 0 0 7 7l.57-.25a2 2 0 0 1 2.11.45c.84.27 1.71.47 2.6.59A2 2 0 0 1 22 16.92z"/>
            </svg>
          </span>
          <div className="ds-text">
            <span className="ds-label">Phone</span>
            <span className="ds-value">+91 97558-17821</span>
          </div>
        </li>

        <li className="ds-info-item">
          <span className="ds-icon" aria-hidden="true">
            {/* calendar icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </span>
          <div className="ds-text">
            <span className="ds-label">Birthday</span>
            <span className="ds-value">April 17, 2004</span>
          </div>
        </li>
      </ul>
    </section>
  )
}

export default DetailSection