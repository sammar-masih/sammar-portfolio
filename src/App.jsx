
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">
          <img src="/logo.png" alt="Sammar Masih Logo" />
        </h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

     
{/* Hero Section */}
<section className="hero" id="home">

  <div className="hero-content">
    <p className="welcome">WELCOME TO MY PORTFOLIO</p>

    <h1>
      Hi, I'm <span>Sammar Masih</span>
    </h1>

    <h2>Frontend Developer</h2>

    <p className="description">
      I am a Computer Science graduate passionate about
      building modern, responsive and user-friendly
      web applications using React.js and Flutter.
    </p>

    <div className="hero-buttons">
      <a href="#projects" className="btn primary">
        View My Work
      </a>

      <a href="#contact" className="btn secondary">
        Contact Me
      </a>

      <a href="/Sammar-Masih-CV.pdf" download className="btn secondary">
        Download CV
      </a>
    </div>
  </div>

  {/* Profile Picture */}
  <div className="hero-image">
    <img src="/Profile.jpg" alt="Sammar Masih" />
  </div>

</section>


      {/* About Section */}
      <section className="about" id="about">
        <h2>About <span>Me</span></h2>

        <p>
          I am a Computer Science graduate from Iqra University,
          Islamabad. I have experience in frontend development,
          Flutter applications and networking.

          I also completed a six-week internship at OGDCL,
          where I worked on web-based systems, UI improvements
          and bug fixes.

          My goal is to grow as a professional developer
          and create useful digital solutions.
        </p>
      </section>

      {/* Skills Section */}
      <section className="about" id="skills">
        <h2>My <span>Skills</span></h2>

        <div className="skills-list">
          <span>React.js</span>
          <span>JavaScript</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>Flutter</span>
          <span>Firebase</span>
          <span>SQL</span>
          <span>Networking</span>
        </div>
      </section>

      {/* Projects Section */}
      
<section className="projects" id="projects">
  <h2>My <span>Projects</span></h2>

  <p className="section-description">
    Here are some projects I have developed.
  </p>

  <div className="project-container">

    <div className="project-card">
      <h3>IQRA Insight App</h3>
      <p>
        A library management application allowing users
        to browse, issue and return books with Firebase
        authentication and database management.
      </p>
      <div className="tags">
        <span>Flutter</span>
        <span>Kotlin</span>
        <span>Firebase</span>
      </div>
    </div>

    <div className="project-card">
      <h3>React To-Do Task Manager</h3>

      <p>
        A modern and responsive task management application
        built with React.js. Users can add, edit, delete,
        search and filter tasks, track progress and switch
        between dark and light mode.
      </p>

      <div className="tags">
        <span>React.js</span>
        <span>JavaScript</span>
        <span>CSS</span>
        <span>LocalStorage</span>
      </div>

      <div className="project-links">
        <a
          href="https://react-to-do-task-manager.netlify.app/"
          target="_blank"
          rel="noreferrer"
        >
          Live Demo
        </a>

        <a
          href="https://github.com/sammar-masih/react-to-do-task-manager"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </div>
    </div>


    <div className="project-card">
      <h3>Weather Application</h3>
      <p>
        A weather application providing real-time
        weather updates and forecasts using a
        weather API.
      </p>
      <div className="tags">
        <span>Flutter</span>
        <span>Kotlin</span>
        <span>OpenWeather API</span>
      </div>
    </div>

    <div className="project-card">
      <h3>E-commerce Website</h3>
      <p>
        A responsive shopping website featuring
        product listings, shopping cart, authentication,
        search and filtering functionality.
      </p>
      <div className="tags">
        <span>React.js</span>
        <span>JavaScript</span>
        <span>CSS</span>
      </div>
    </div>

  </div>
</section>


{/* Experience Section */}
<section className="about" id="experience">
  <h2>My <span>Experience</span></h2>

  <div className="experience-card">
    <h3>Web Developer Intern</h3>
    <h4>OGDCL – 6 Weeks</h4>
    <p>
      Assisted in developing and maintaining internal
      web-based systems, improving user interfaces,
      fixing bugs and collaborating with senior developers.
    </p>
  </div>

  <div className="experience-card">
    <h3>Networking & IT Support</h3>
    <h4>IT Solutions / Computer Lab – 1 Year</h4>
    <p>
      Worked on LAN configuration, network troubleshooting,
      IP configuration, routers, switches and technical support.
    </p>
  </div>
</section>

{/* Education Section */}
<section className="about" id="education">
  <h2>My <span>Education</span></h2>

  <div className="experience-card">
    <h3>Bachelor of Science in Computer Science</h3>
    <h4>Iqra University, Islamabad</h4>
    <p>2020 – 2024 | CGPA: 3.00</p>
  </div>
</section>



      {/* Contact Section */}
      <section className="about" id="contact">
        <h2>Contact <span>Me</span></h2>

        <p>Email: <a href="mailto:sammarmasih7@gmail.com">sammarmasih7@gmail.com
          </a>
        </p>

        <div className="social-links">
          <a 
            href="https://www.linkedin.com/in/samsohotra/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/sammar-masih"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

        </div>

        <p>Location: Islamabad, Pakistan</p>
      </section>

      <footer>
        <p>© 2026 Sammar Masih. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default App
