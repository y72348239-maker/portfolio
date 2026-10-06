export default function About() {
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


      {/* ABOUT */}
      <main className="page-container">

        <p className="section-small-title">
          GET TO KNOW ME
        </p>

        <h1 className="page-title">
          About Me
        </h1>


        <div className="about-content">

          <div>

            <h2>
              Who am I?
            </h2>

            <p>
              I am a Computer Science Engineering student with a strong
              interest in software development, artificial intelligence,
              computer vision, and modern web technologies.
            </p>

            <p>
              I enjoy developing practical applications that solve
              real-world problems. I am continuously learning new
              technologies and improving my programming and development
              skills.
            </p>

            <p>
              My goal is to become a skilled software developer and
              contribute to innovative technology projects.
            </p>

          </div>


          <div className="info-card">

            <h2>
              Quick Info
            </h2>

            <p>
              <strong>Name:</strong> Thushar J
            </p>

            <p>
              <strong>Field:</strong> Computer Science Engineering
            </p>

            <p>
              <strong>Interest:</strong> AI & Web Development
            </p>

            <p>
              <strong>Role:</strong> Student Developer
            </p>

            <p>
              <strong>Focus:</strong> Real-world Projects
            </p>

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