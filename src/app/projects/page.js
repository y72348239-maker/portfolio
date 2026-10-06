export default function Projects() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">

        <div className="logo">
          TJ.
        </div>

        <div className="nav-links">

          <a href="/">
            Home
          </a>

          <a href="/about">
            About
          </a>

          <a href="/projects">
            Projects
          </a>

          <a href="/contact">
            Contact
          </a>

        </div>

      </nav>


      {/* PROJECTS */}
      <main className="page-container">

        <p className="section-small-title">
          MY WORK
        </p>

        <h1 className="page-title">
          Projects
        </h1>


        <div className="projects-grid">


          {/* PROJECT 1 */}
          <div className="project-card">

            <div className="project-number">
              01
            </div>

            <h2>
              AI Crowd Management
            </h2>

            <p>
              An AI-powered crowd monitoring system that uses YOLO and
              OpenCV to detect and count people from a live camera feed.
            </p>

            <div className="project-tech">

              <span>Python</span>
              <span>YOLO</span>
              <span>OpenCV</span>
              <span>Flask</span>

            </div>

            <a
              href="https://github.com/Thuhar999"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project →
            </a>

          </div>


          {/* PROJECT 2 */}
          <div className="project-card">

            <div className="project-number">
              02
            </div>

            <h2>
              FraudShield
            </h2>

            <p>
              A web-based platform designed to report, manage, and track
              UPI fraud complaints through a structured reporting system.
            </p>

            <div className="project-tech">

              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Node.js</span>

            </div>

            <a
              href="https://github.com/Thuhar999"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project →
            </a>

          </div>


          {/* PROJECT 3 */}
          <div className="project-card">

            <div className="project-number">
              03
            </div>

            <h2>
              EV Charging Finder
            </h2>

            <p>
              A platform that helps electric vehicle users find nearby
              charging stations and explore available charging options.
            </p>

            <div className="project-tech">

              <span>Next.js</span>
              <span>JavaScript</span>
              <span>Maps</span>
              <span>API</span>

            </div>

            <a
              href="https://github.com/Thuhar999"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project →
            </a>

          </div>


        </div>

      </main>


      <footer>

        <p>
          © 2026 Thushar J. All rights reserved.
        </p>

      </footer>

    </>
  );
}