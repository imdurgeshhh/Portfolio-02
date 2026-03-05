import React, { useMemo, useState } from 'react'
import './ProfileSection.css'
import About from './pages/about'
import Contact from './pages/contact'
import Portfolio from './pages/portfolio'
import Resume from './pages/resume'

const SectionHeader = ({ icon, title }) => (
  <header className="rs-sec-hd">
    <div className="rs-sec-icon" aria-hidden="true">{icon}</div>
    <h3 className="rs-sec-title">{title}</h3>
  </header>
)

const TimelineItem = ({ title, period, description }) => (
  <li className="rs-tl-item">
    <div className="rs-tl-dot" aria-hidden="true" />
    <div className="rs-tl-body">
      <h4 className="rs-tl-title">{title}</h4>
      {period && <div className="rs-tl-period">{period}</div>}
      {description && <p className="rs-tl-text">{description}</p>}
    </div>
  </li>
)

const ProfileSection = () => {
  const [activeTab, setActiveTab] = useState('About')
  
  


  const renderAbout = () => (
    <About />
  )


  const renderContact = () => (
    <Contact />
  )

  const renderPortfolio = () => (
    <Portfolio />
  )
   const renderResume = () => (
    <Resume />
  )

  return (
    <section className="ps-wrapper">
      <header className="ps-tabs">
        <nav className="ps-tabbar" aria-label="Profile sections">
          <button className={`ps-tab ${activeTab === 'About' ? 'ps-active' : ''}`} type="button" onClick={() => setActiveTab('About')} aria-current={activeTab === 'About' ? 'page' : undefined}>About</button>
          <button className={`ps-tab ${activeTab === 'Resume' ? 'ps-active' : ''}`} type="button" onClick={() => setActiveTab('Resume')} aria-current={activeTab === 'Resume' ? 'page' : undefined}>Resume</button>
          <button className={`ps-tab ${activeTab === 'Portfolio' ? 'ps-active' : ''}`} type="button" onClick={() => setActiveTab('Portfolio')} aria-current={activeTab === 'Portfolio' ? 'page' : undefined}>Portfolio</button>
          <button className={`ps-tab ${activeTab === 'Contact' ? 'ps-active' : ''}`} type="button" onClick={() => setActiveTab('Contact')} aria-current={activeTab === 'Contact' ? 'page' : undefined}>Contact</button>
        </nav>
      </header>

      <div className="ps-content">
        {activeTab === 'About' ? renderAbout() : null}
        {activeTab === 'Resume' ? renderResume() : null}
        {activeTab === 'Portfolio' ? renderPortfolio() : null}
        {activeTab === 'Contact' ? renderContact() : null}
      </div>
    </section>
  )
}

export default ProfileSection
