import React from 'react'
import '../DetailSection.css'
import '../ProfileSection.css'

const education = [
  {
    title: "Shri Shankaracharya Technical Campus, Bhilai",
    year: "2021 — 2025",
    desc: [
      "Bachelor of Engineering in Computer Science",
      "Minors in AIML",
      "CGPA: 8.2/10",
      "Dean’s List (2021–2025)",
      "Relevant Coursework: Software Engineering"
    ]

  },
  {
    title: "Chhattisgarh Board of Secondary Education",
    year: "2020 — 2021",
    desc:
      "Higher Secondary (12th), CGBSE — PCM, 84%."
  },
];

const experience = [
  {
    title: "Java Developer Intern ",
    subtitle: "Softcrayons Tech Solutions PVT. LTD.",
    year: "Jan 2025 – Apr 2025 ",
    desc: [
      "Developed REST APIs using Java + Spring Boot for user and product modules.",
      "Built a React.js admin interface to manage users/products for internal teams.",
      "Optimized basic database queries and collaborated through GitHub for version control and code reviews."
    ]
  }
];

const Certificate = [
  {
    title: "Java Development",
    subtitle: "Softcrayons Tech Solutions PVT. LTD.",
    year: "Aug 2024 – Jan 2025 ",
  },
  {
    title: "Full Stack Development",
    subtitle: "Kodnest",
    year: "Sep 2025 – Present ",
  }
];

function TimelineItem({ title, subtitle, year, desc }) {
  const descText = Array.isArray(desc) ? desc.map(item => `• ${item}`).join('\n') : desc;
  return (
    <div className="timeline-item">
      <span className="dot"></span>
      <div className="content">
        <h4>{title}</h4>
        {subtitle && <p className="subtitle">{subtitle}</p>}
        <span className="year">{year}</span>
        <p>{descText}</p>
      </div>
    </div>
  );
}

export default function Resume() {
  return (
    <>
      <style>{`
        .resume {
          background:#171718;
          color:#fff;
          padding:3px;
          border-radius:20px;
          min-height:100vh;
          font-family:system-ui, sans-serif;
        }

        .top-nav {
          display:flex;
          gap:28px;
          justify-content:flex-end;
          margin-bottom:24px;
        }

        .top-nav span {
          color:#b5b5b5;
          cursor:pointer;
        }

        .top-nav .active {
          color:#f5c16c;
        }

        .title {
        
          font-size:32px;
          position:relative;
          margin-bottom:32px;
        }

        .title::after {
          content:"";
          width:40px;
          height:4px;
          background:#f5c16c;
          position:absolute;
          left:0;
          bottom:-10px;
          border-radius:2px;
        }

        .section {
          margin-top:48px;
        }

        .section h3 {
          font-size:22px;
          margin-bottom:24px;
        }

        .timeline {
          position:relative;
          padding-left:32px;
          
        }

        .timeline::before {
          content:"";
          position:absolute;
          left:7px;
          top:0;
          bottom:0;
          width:2px;
          background:#333;
        }

        .timeline-item {
          position:relative;
          margin-bottom:32px;
        }
        .content h4 {
          
          margin:0;
          font-size:17px;
        }

        .year {
          display:block;
          color:#f5c16c;
          font-size:14px;
          margin:6px 0;
        }

        .subtitle {
          color:#b5b5b5;
          font-size:14px;
          margin:4px 0;
        }

        .content p {
          color:#b5b5b5;
          line-height:1.6;
          max-width:720px;
          margin-top: 12px;
          white-space: pre-line;
        }

        @media(max-width:768px){
          .top-nav {
            justify-content:flex-start;
            flex-wrap:wrap;
          }
        }
      `}</style>

      <section className="resume">

        <h1 className="title">Resume</h1>

        <div className="section">
          <h3>Education</h3>
          <div className="timeline">
            {education.map((item, i) => (
              <TimelineItem key={i} {...item} />
            ))}
          </div>
        </div>

        <div className="section">
          <h3>Experience</h3>
          <div className="timeline">
            {experience.map((item, i) => (
              <TimelineItem key={i} {...item} />
            ))}
          </div>
        </div>

        <div className="section">
          <h3>Certificates</h3>
          <div className="timeline">
            {Certificate.map((item, i) => (
              <TimelineItem key={i} {...item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
