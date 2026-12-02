import { Navbar } from "./navbar";
import "../Style/auroraHome.css";

export const AuroraHome = () => {
  return (
    <div className="aroura-home">
      <div className="aroura-stars"></div>

      {/* Main portfolio container */}
      <main className="aroura-container">
        <Navbar />

        {/* Hero section */}
        <section className="aroura-hero">
          <div className="aroura-content">
            <h1>
              Hi! I'm
              <span className="aroura-name">Hetuk</span>
            </h1>

            <div className="aroura-role">FRONT-END DEVELOPER</div>

            <p>
              Front-End Developer skilled in building responsive web <br />
              applications with HTML, CSS, JavaScript, React, Redux, <br /> and
              REST APIs, with a focus on reusable UI, performance, <br />
              and smooth user experiences.
            </p>

            <div className="aroura-actions">
              <button className="aroura-hire-button">
                Hire Me <span>↗</span>
              </button>

              <button className="aroura-project-button">
                Explore Projects
              </button>
            </div>
          </div>

          {/* Developer illustration */}
          <div className="aroura-visual">
            <img src="/Ring.svg" alt="" className="aroura-ring" />

            <img
              src="/Person.svg"
              alt="Developer illustration"
              className="aroura-person"
            />
          </div>
        </section>
      </main>
    </div>
  );
};
