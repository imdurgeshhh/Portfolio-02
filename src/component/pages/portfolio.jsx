import React, { useState } from "react";

const categories = ["All", "Web design", "Applications", "Web development"];

const projects = [
  { title: "Portfolio Demo", category: "Web development", image: "Screenshot 2026-01-19 155158.png", link: "https://portfoliodemo-taupe.vercel.app/" },
  { title: "Phone Shopping Website", category: "Web development", image: "Screenshot 2026-01-19 155024.png", link: "https://rococo-gecko-a20da8.netlify.app/#" },
  { title: "Invoice Generator", category: "Applications", image: "Screenshot 2026-01-05 214004.png" },
  { title: "Car Marketplace", category: "Applications", image: "Screenshot 2026-02-24 114107.png", link: "https://car-marketplace-pink-xi.vercel.app/" },
  { title: "Template", category: "Web design", image: "Screenshot 2025-12-09 224628.png" },
  { title: "MetaSpark", category: "Web design" },
];

export default function Portfolio() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <>
      <style>{`
        .portfolio {
          background: #171718;
          padding: 3px;
          border-radius: 20px;
          color: #fff;
          min-height: 100vh;
        }

        .portfolio-title {
          font-size: 32px;
          margin-bottom: 24px;
          position: relative;
        }

        .portfolio-title::after {
          content: "";
          width: 40px;
          height: 4px;
          background: #f5c16c;
          position: absolute;
          left: 0;
          bottom: -10px;
          border-radius: 2px;
        }

        .portfolio-tabs {
          display: flex;
          gap: 24px;
          margin: 32px 0;
        }

        .tab {
          background: transparent;
          border: none;
          color: #b5b5b5;
          font-size: 15px;
          cursor: pointer;
          padding-bottom: 6px;
        }

        .tab.active {
          color: #f5c16c;
          border-bottom: 2px solid #f5c16c;
        }

        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 28px;
        }

        .portfolio-card {
          background: #2a2a2b;
          border-radius: 16px;
          padding: 16px;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          cursor: pointer;
        }

        .portfolio-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
        }

        .image-placeholder {
          width: 100%;
          aspect-ratio: 16 / 10;
          background: #3a3a3b;
          border-radius: 12px;
          margin-bottom: 14px;
        }

        .project-image {
          width: 100%;
          aspect-ratio: 16 / 10;
          object-fit: cover;
          border-radius: 12px;
          margin-bottom: 14px;
        }

        .project-title {
          font-size: 18px;
          margin: 0 0 6px;
        }

        .project-category {
          font-size: 14px;
          color: #9a9a9a;
        }
      `}</style>

      <section className="portfolio">
        <h1 className="portfolio-title">Portfolio</h1>

        <div className="portfolio-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`tab ${active === cat ? "active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filtered.map((project, index) => (
            project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="portfolio-card" key={index}>
                {project.image ? (
                  <img src={new URL(`../../assets/${project.image}`, import.meta.url).href} alt={project.title} className="project-image" />
                ) : (
                  <div className="image-placeholder"></div>
                )}
                <h3 className="project-title">{project.title}</h3>
                <p className="project-category">{project.category}</p>
              </a>
            ) : (
              <div className="portfolio-card" key={index}>
                {project.image ? (
                  <img src={new URL(`../../assets/${project.image}`, import.meta.url).href} alt={project.title} className="project-image" />
                ) : (
                  <div className="image-placeholder"></div>
                )}
                <h3 className="project-title">{project.title}</h3>
                <p className="project-category">{project.category}</p>
              </div>
            )
          ))}
            </div>
          </section>
        </>
        );
    }

 