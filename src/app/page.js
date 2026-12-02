import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/projects">Projects</a>
         
        </div>
      </nav>
      {/* HERO SECTION */}
      <main className="hero">

        <div className="hero-content">

          <p className="hello">HELLO, I'M</p>

          <h1>
            Yogitha <span></span>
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

           
          </div>

          <div className="social-links">

            <a
              href="https://github.com/y72348239-maker"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            

          </div>

        </div>


        {/* PROFILE CARD */}

        <div className="hero-card">

          <div className="profile-rectangle">

            <Image
              src="/yogitha.jpg"
              alt="Yogitha"
              width={240}
              height={300}
              priority
            />

          </div>

          <h3>
            Yogitha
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
          <div className="skill">Java</div>

         
          <div className="skill">HTML</div>
          <div className="skill">CSS</div>
        
         
          
          <div className="skill">GitHub</div>

        </div>

      </section>


      {/* FOOTER */}

      <footer>
        <p>
          © 2026 Yogitha. All rights reserved.
        </p>
      </footer>

    </>
  );
}