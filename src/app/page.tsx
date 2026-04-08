export default function Home() {
  return (
    <>
      {/* Background Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      <main className="container">
        {/* Navigation / Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', padding: '2rem 0', alignItems: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-color)' }}>
            VINOOTA<span style={{ color: 'var(--accent-color)' }}>.</span>
          </div>
          <a href="#contact" style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: 600 }}>Get In Touch</a>
        </header>

        {/* Hero Section */}
        <section className="hero">
          <p className="greeting">Hello World, I am</p>
          <h1>Vinoota</h1>
          <p className="skills-roles">
            Frontend Developer • Backend Developer • System Designer
          </p>
          <div style={{ marginTop: '3rem' }}>
            <a href="#about" className="skill-tag" style={{ textDecoration: 'none' }}>
              Discover My Journey
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="glass-panel" style={{ marginBottom: '4rem' }}>
          <h2 className="section-title">About Me</h2>
          <div style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <p style={{ marginBottom: '1rem' }}>
              I am Vinoota, an aspiring software developer hailing from the vibrant district of Bidar, Karnataka. 
              With a passion for technology and building robust systems, I am constantly learning and seeking new challenges.
            </p>
            <p>
              I have clear goals to achieve in my professional life and I'm actively looking for good opportunities to grow, 
              contribute, and make a significant impact in the tech industry.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 className="section-title">My Expertise</h2>
          <div className="grid-3">
            <div className="glass-panel">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-color)' }}>Frontend Development</h3>
              <p style={{ color: '#94a3b8' }}>
                Crafting beautiful, responsive, and highly interactive user interfaces. I focus on creating seamless experiences 
                that delight users and bring designs to life.
              </p>
            </div>
            <div className="glass-panel">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-color)' }}>Backend Development</h3>
              <p style={{ color: '#94a3b8' }}>
                Building robust, scalable, and secure server-side applications. I ensure that the hidden engines 
                powering web applications run smoothly and efficiently.
              </p>
            </div>
            <div className="glass-panel">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-color)' }}>System Design</h3>
              <p style={{ color: '#94a3b8' }}>
                Architecting complex software systems. I analyze requirements and design scalable structures 
                that can handle growth and perform reliably under load.
              </p>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="glass-panel">
          <h2 className="section-title">Education Journey</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 0' }}>
            
            <div className="timeline-item">
              <h3>B.E. (Bachelor of Engineering) - 2nd Semester</h3>
              <p>Guru Nanak Dev Engineering College, Bidar</p>
              <div style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--accent-color)' }}>Currently Studying</div>
            </div>

            <div className="timeline-item">
              <h3>1st & 2nd PU</h3>
              <p>SVV College</p>
              <div style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--accent-color)' }}>Completed</div>
            </div>

            <div className="timeline-item">
              <h3>10th Standard</h3>
              <p>Guru Nanak Dev Public School</p>
              <div style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--accent-color)' }}>Completed</div>
            </div>

          </div>
        </section>

        {/* Footer / Contact */}
        <footer id="contact" style={{ textAlign: 'center', margin: '6rem 0 2rem 0', padding: '2rem', borderTop: '1px solid var(--glass-border)' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Let's Build Something Great</h2>
          <p style={{ color: '#94a3b8', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
            I am actively looking for opportunities to grow and apply my skills in frontend, backend, and system design.
          </p>
          <a href="mailto:contact@vinoota.com" className="skill-tag" style={{ textDecoration: 'none', display: 'inline-block' }}>
            Contact Me
          </a>
          <div style={{ marginTop: '4rem', color: '#64748b', fontSize: '0.9rem' }}>
            © {new Date().getFullYear()} Vinoota. Designed & Built with Next.js
          </div>
        </footer>

      </main>
    </>
  );
}
