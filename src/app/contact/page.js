export default function Contact() {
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


      {/* CONTACT */}
      <main className="page-container contact-page">

        <p className="section-small-title">
          GET IN TOUCH
        </p>

        <h1 className="page-title">
          Contact Me
        </h1>

        <p className="contact-description">
          Have a project idea, collaboration opportunity, or just want
          to connect? Feel free to reach out.
        </p>


        <div className="contact-grid">


          {/* PHONE */}
          <div className="contact-card">

            <h2>
              Phone
            </h2>

            <p>
              8970335961
            </p>

            <a href="tel:8970335961">
              Call Me →
            </a>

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
              href="https://github.com/Thuhar999"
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

            <a
              href="https://www.linkedin.com/in/thushar-j-kotian-aa76183ba"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn →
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