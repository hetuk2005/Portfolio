import { Navbar } from "./navbar";
import "../Style/auroraHome.css";

export const AuroraHome = () => {
  return (
    <div className="aurora-home">
      {/* Aurora background effects */}
      <div className="aurora-glow aurora-glow-one"></div>
      <div className="aurora-glow aurora-glow-two"></div>
      <div className="aurora-glow aurora-glow-three"></div>

      <div className="aurora-stars"></div>

      {/* Main portfolio container */}
      <main className="aurora-container">
        <Navbar />

        {/* Hero section */}
        <section className="aurora-hero">
          <div className="aurora-content">
            <div className="aurora-status">
              <span className="aurora-status-dot"></span>
              Available for opportunities
            </div>

            <h1>
              Hi! I'm
              <span className="aurora-name">Hetuk</span>
            </h1>

            <div className="aurora-role">FRONT-END DEVELOPER</div>

            <p>
              Front-End Developer skilled in building responsive web
              applications with HTML, CSS, JavaScript, React, Redux, and REST
              APIs, with a focus on reusable UI, performance, and smooth user
              experiences.
            </p>

            <div className="aurora-actions">
              <button className="aurora-hire-button">
                Hire Me <span>↗</span>
              </button>

              <button className="aurora-project-button">
                Explore Projects
              </button>
            </div>
          </div>

          {/* Developer illustration */}
          <div className="aurora-visual">
            <div className="aurora-orbit aurora-orbit-one"></div>
            <div className="aurora-orbit aurora-orbit-two"></div>

            <div className="aurora-image-glow"></div>

            <img src="/Ring.svg" alt="" className="aurora-ring" />

            <img
              src="/Person.svg"
              alt="Developer illustration"
              className="aurora-person"
            />

            <div className="aurora-floating-card aurora-card-code">
              <span>〈 / 〉</span>
              <small>Clean Code</small>
            </div>

            <div className="aurora-floating-card aurora-card-react">
              <span>✦</span>
              <small>Creative UI</small>
            </div>
          </div>
        </section>

        {/* Bottom information */}
        <div className="aurora-footer">
          <span>DESIGNING EXPERIENCES</span>
          <span className="aurora-footer-line"></span>
          <span>BUILDING THE FUTURE</span>
        </div>
      </main>
    </div>
  );
};
