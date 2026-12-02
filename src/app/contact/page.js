export default function Contact() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">

        <div className="logo">
          Y.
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


      {/* CONTACT */}
      <main className="page-container contact-page">
        <p className="contact-description">
          Have a project idea, collaboration opportunity, or just want
          to connect? Feel free to reach out.
        </p>


        <div className="contact-grid">


          {/* PHONE */}
          <div className="contact-card">

            
            

          </div>


          {/* GITHUB */}
          <div className="contact-card">

            <h2>
              GitHub
            </h2>

            <p>
              Check out my projects and source code.
            </p>

            <a
              href="https://github.com/y72348239-maker"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub →
            </a>

          </div>


          {/* LINKEDIN */}
          <div className="contact-card">

            <h2>
              LinkedIn
            </h2>

            <p>
              Connect with me professionally.
            </p>

            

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