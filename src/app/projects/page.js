export default function Projects() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">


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
             Blood Donation 
            </h2>

            <p>
              A web-based Blood Donation Management System that connects blood donors with patients in need,making it easier to find and access blood during emergencies.
            </p>

            <div className="project-tech">

              <span>HTML</span>
              <span>CSS</span>
              <span>Javascript</span>
              <span>Node.js</span>

            </div>

          

            <a
              href="https://github.com/y72348239-maker"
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
          © 2026 Yogitha. All rights reserved.
        </p>

      </footer>

    </>
  );
}