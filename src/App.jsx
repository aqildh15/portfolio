import ProjectCard from './components/ProjectCard';

function App() {
  return (
    <div className="container">

      {/* HERO */}
      <header className="hero-section">
        <div className="row align-items-center g-5">
          <div className="col-md-4 text-center">
            <img
              src="/profile.jpeg"
              alt="Aqil Hakim"
              className="profile-photo-lg"
            />
          </div>

          <div className="col-md-8">
            <h1 className="hero-name">Aqil Dhiaulhaq Hakim</h1>
            <h2 className="hero-role">Web Developer</h2>
            <p className="hero-about">
              Web developer with experience contributing to production-level web
              applications. I specialize in building clean, maintainable React
              interfaces and integrating them with REST APIs. Comfortable working
              in both remote and on-site environments.
            </p>
          </div>
        </div>
      </header>

      {/* WORK MODE */}
      <section className="mb-5">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="card-glow">
              <h3>Remote Work Readiness</h3>
              <ul>
                <li>Async collaboration across time zones</li>
                <li>Clear written communication</li>
                <li>Independent task ownership</li>
              </ul>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card-glow">
              <h3>On-site / Hybrid Readiness</h3>
              <ul>
                <li>Team-based collaboration</li>
                <li>Adaptable to structured workflows</li>
                <li>Continuous learning mindset</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="mb-5">
        <h2 className="section-title">Project Experience</h2>

        <div className="row g-4">
          <div className="col project-section text-center">
            <ProjectCard
              title="Company Website & Internal System"
              description="Production-level system developed collaboratively with a team."
              stack="React, Express, Prisma, REST API"
              contribution="Frontend development & API integration"
              githubLink={"https://github.com/pandurizal352/Tim1Web.git"}
              liveLink="http://geomandiri.pblweb0202.cloud/"
              demoEmail={"halo1@gmail.com"}
              demoPassword={"123456"}
            />
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section>
        <h2 className="section-title">Technical Skills</h2>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="card-glow">
              <h3>Core Skills</h3>
              <ul>
                <li>JavaScript (ES6+)</li>
                <li>React.js</li>
                <li>REST API Integration</li>
                <li>Express.js</li>
                <li>Prisma ORM</li>
              </ul>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card-glow">
              <h3>Additional Skills</h3>
              <ul>
                <li>HTML5</li>
                <li>CSS3</li>
                <li>Bootstrap</li>
                <li>PHP (basic CRUD)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>📧 aqilhakim21@gmail.com</p>
        <p>Available for Remote & On-site Opportunities</p>
      </footer>
    </div>
  );
}

export default App;
