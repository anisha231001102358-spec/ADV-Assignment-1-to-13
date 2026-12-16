import "./App.css";

function Header() {
  return (
    <header>
      <h2>Anisha.dev</h2>
      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <p className="tag">WELCOME TO MY PORTFOLIO</p>
      <h1>Hi, I'm <span>Anisha Ghosh</span></h1>
      <h3> BCA Student | Aspiring Web Developer</h3>
      <p>
        I am passionate about technology, programming
        and creating beautiful websites.
      </p>
      <a className="btn" href="#contact">Contact Me</a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>
      <p>
        I am a Bachelor of Computer Applications student.
        I enjoy learning new technologies and developing
        creative web applications. My goal is to become
        a skilled software professional.
      </p>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section">
      <h2>Education</h2>
      <div className="card">
        <h3>Bachelor of Computer Applications (BCA)</h3>
        <p>Techno India University</p>
        <p>Currently Pursuing</p>
      </div>
      <div className="card">
        <h3>Higher Secondary</h3>
        <p>Completed</p>
      </div>
      <div className="card">
        <h3>Secondary Education</h3>
        <p>Completed</p>
      </div>
    </section>
  );
}

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Java", "Python"];

  return (
    <section id="skills" className="section">
      <h2>My Skills</h2>
      <div className="skills">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact Me</h2>
      <p>Email: anishaghosh@gmail.com</p>
      <p>Location: Kolkata, West Bengal</p>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <p>© 2026 Anisha Ghosh | Personal Portfolio</p>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
