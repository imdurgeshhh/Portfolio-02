import React from 'react'
import DetailSection from './component/DetailSection'
import ProfileSection from './component/ProfileSection'
import './App.css'

const App = () => {
  return (
    <main className="layout">
      {/* Left/Main content: details */}
      <section className="layout-col layout-col--details" aria-label="User details">
        <DetailSection />
      </section>

      {/* Right/Secondary content: profile tabs/content */}
      <section className="layout-col layout-col--profile" aria-label="Profile content">
        <ProfileSection />
      </section>
    </main>
  )
}

export default App