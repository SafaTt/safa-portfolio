import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <div className="container about__container">
        <div className="about__label">
          <span>ABOUT</span>
        </div>

        <div className="about__content">
          <div className="about__intro">
            <h2 className="about__title">
              I turn ideas into reliable web and mobile products.
            </h2>

            <div className="about__text">
              <p>
                I'm a Full-Stack Web & Mobile Engineer with 3+ years
                of experience building digital products for clients
                across different industries and international markets.
              </p>

              <p>
                My work spans frontend, mobile and backend development,
                using React, React Native, TypeScript and Node.js.
                I've contributed to the entire development lifecycle,
                from understanding business requirements and building
                features to integrating APIs, testing, deployment
                and ongoing maintenance.
              </p>

              <p>
                I value clean code, maintainable solutions and
                thoughtful engineering. My goal is to build software
                that not only works, but solves real problems and
                delivers lasting value.
              </p>
            </div>
          </div>

         <div className="about__skills">
  <div className="about__skill-group">
    <h3>Development Capabilities</h3>

    <div className="about__stack">
      <span>Requirements Analysis</span>
      <span>Frontend Development</span>
      <span>Mobile Development</span>
      <span>Backend Development</span>
      <span>API Integration</span>
      <span>Real-Time Features</span>
      <span>Testing & Deployment</span>
      <span>Application Maintenance</span>
    </div>
  </div>

  <div className="about__skill-group">
    <h3>Technical Stack</h3>

    <div className="about__stack">
      <span>React</span>
      <span>React Native</span>
      <span>JavaScript</span>
      <span>TypeScript</span>
      <span>Node.js</span>
      <span>NestJS</span>
      <span>REST APIs</span>
      <span>MongoDB</span>
      <span>WebSockets</span>
      <span>Redux</span>
      <span>Firebase Cloud Messaging</span>
      <span>Docker</span>
    </div>
  </div>
</div>
        </div>
      </div>
    </section>
  );
}

export default About;