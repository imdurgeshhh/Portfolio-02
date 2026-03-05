import React from 'react'
import '../ProfileSection.css'

const About = () => {
  return (
    <>
      <h1 className="ps-title">About Me</h1>
      <div className="ps-title-underline" />

      <div className="ps-intro">
        <p>Software Engineer (Fresher) with hands-on experience building RESTful services with Java and Spring Boot and crafting responsive UIs with React. Through a Java Developer internship and full‑stack projects, I delivered authentication, admin workflows, and data features backed by MySQL, with exposure to AWS (EC2, S3, RDS) and Docker.</p>
        <p>I write clean, maintainable code, follow version control best practices with Git/GitHub, and apply basic security measures such as input validation and sensitive data handling. I’m comfortable across the stack and focus on reliable delivery and clear communication.</p>
      </div>

      <h2 className="ps-subtitle">What I Work With</h2>

      <div className="ps-grid">
        <article className="ps-card">
          <div className="ps-card-icon" aria-hidden="true">☕</div>
          <div className="ps-card-body">
            <h3 className="ps-card-title">Backend (Java + Spring Boot)</h3>
            <p className="ps-card-text">REST APIs, authentication (Spring Security + JWT), MySQL schema design.</p>
          </div>
        </article>

        <article className="ps-card">
          <div className="ps-card-icon" aria-hidden="true">⚛️</div>
          <div className="ps-card-body">
            <h3 className="ps-card-title">Frontend (React)</h3>
            <p className="ps-card-text">Admin dashboards, forms, filters, and responsive UI with CSS/Bootstrap/Tailwind.</p>
          </div>
        </article>

        <article className="ps-card">
          <div className="ps-card-icon" aria-hidden="true">🐳</div>
          <div className="ps-card-body">
            <h3 className="ps-card-title">DevOps & Cloud</h3>
            <p className="ps-card-text">Dockerized apps; exposure to AWS (EC2, S3, RDS); CI with GitHub.</p>
          </div>
        </article>

        <article className="ps-card">
          <div className="ps-card-icon" aria-hidden="true">🛡️</div>
          <div className="ps-card-body">
            <h3 className="ps-card-title">Practices</h3>
            <p className="ps-card-text">Git/GitHub collaboration, basic security, code reviews, iterative delivery.</p>
          </div>
        </article>
      </div>
    </>
  )
}

export default About
