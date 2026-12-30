import React from "react";
const ContentApp=()=>{
    return(
        <>
          <>
  <section className="section" id="about">
    <p className="subtitle">GET TO KNOW ME</p>
    <h2 className="section-title">About Me</h2>
    <div className="about-content">
      <div>
        <h3>Passionate About Building Websites</h3>
      </div>
      <p>
        Hi, I'm DRIJ, a passionate Frontend Developer who loves creating
        attractive and responsive websites. I enjoy working with HTML, CSS and
        JavaScript to develop modern web interfaces. My goal is to create
        websites that provide excellent user experiences across all devices.
      </p>
    </div>
  </section>
  {/* Skills */}
  <section className="section skills-section" id="skills">
    <p className="subtitle">WHAT I KNOW</p>
    <h2 className="section-title">My Skills</h2>
    <div className="skills-grid">
      <div className="skill-card">
        <h3>HTML5</h3>
        <p>Semantic Web Structure</p>
      </div>
      <div className="skill-card">
        <h3>CSS3</h3>
        <p>Responsive Web Design</p>
      </div>
      <div className="skill-card">
        <h3>JavaScript</h3>
        <p>Interactive Websites</p>
      </div>
      <div className="skill-card">
        <h3>React JS</h3>
        <p>Modern UI Development</p>
      </div>
      <div className="skill-card">
        <h3>Bootstrap</h3>
        <p>Responsive Layouts</p>
      </div>
      <div className="skill-card">
        <h3>Git &amp; GitHub</h3>
        <p>Version Control</p>
      </div>
    </div>
  </section>
  {/* Projects */}
  <section className="section" id="projects">
    <p className="subtitle">MY RECENT WORK</p>
    <h2 className="section-title">Featured Projects</h2>
    <div className="project-grid">
      <div className="project-card">
        <div className="project-img">🌐</div>
        <div className="project-info">
          <h3>Personal Portfolio</h3>
          <p>A clean and responsive personal portfolio website.</p>
          <span>HTML • CSS</span>
        </div>
      </div>
      <div className="project-card">
        <div className="project-img">🛒</div>
        <div className="project-info">
          <h3>E-Commerce Website</h3>
          <p>A modern shopping website with product layouts.</p>
          <span>HTML • CSS • JavaScript</span>
        </div>
      </div>
      <div className="project-card">
        <div className="project-img">📊</div>
        <div className="project-info">
          <h3>Admin Dashboard</h3>
          <p>A responsive dashboard with modern UI components.</p>
          <span>HTML • CSS • Bootstrap</span>
        </div>
      </div>
    </div>
  </section>
  {/* Contact */}
  <section className="section contact-section" id="contact">
    <p className="subtitle">LET'S CONNECT</p>
    <h2 className="section-title">Contact Me</h2>
    <div className="contact-box">
      <h3>Have a Project in Mind?</h3>
      <p>Let's work together and create something amazing!</p>
      <a href="mailto:your-email@example.com" className="btn primary">
        Send Me an Email
      </a>
    </div>
  </section>
</>

        </>
    )
}
export default ContentApp