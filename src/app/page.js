import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">TJ.</div>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/projects">Projects</a>
          <a href="/contact">Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <main className="hero">

        <div className="hero-content">

          <p className="hello">HELLO, I'M</p>

          <h1>
            Thushar <span>J</span>
          </h1>

          <h2>
            Computer Science Engineering Student
          </h2>

          <p className="description">
            I am passionate about web development, artificial intelligence,
            computer vision, and building real-world technology solutions.
          </p>

          <div className="hero-buttons">

            <a
              href="/projects"
              className="primary-btn"
            >
              View My Projects
            </a>

            <a
              href="/contact"
              className="secondary-btn"
            >
              Contact Me
            </a>

          </div>

          <div className="social-links">

            <a
              href="https://github.com/Thuhar999"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/thushar-j-kotian-aa76183ba"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

          </div>

        </div>


        {/* PROFILE CARD */}

        <div className="hero-card">

          <div className="profile-rectangle">

            <Image
              src="/profile.jpeg"
              alt="Thushar J"
              width={240}
              height={300}
              priority
            />

          </div>

          <h3>
            Thushar J
          </h3>

          <p>
            Developer • AI • Web
          </p>

        </div>

      </main>


      {/* SKILLS */}

      <section className="skills-section">

        <p className="section-small-title">
          WHAT I WORK WITH
        </p>

        <h2 className="section-title">
          My Skills
        </h2>

        <div className="skills">

          <div className="skill">C</div>
          <div className="skill">C++</div>
          <div className="skill">Python</div>
          <div className="skill">JavaScript</div>
          <div className="skill">Next.js</div>
          <div className="skill">HTML</div>
          <div className="skill">CSS</div>
          <div className="skill">OpenCV</div>
          <div className="skill">YOLO</div>
          <div className="skill">Node.js</div>
          <div className="skill">GitHub</div>

        </div>

      </section>


      {/* FOOTER */}

      <footer>
        <p>
          © 2026 Thushar J. All rights reserved.
        </p>
      </footer>

    </>
  );
}