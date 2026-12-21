import "./Hero.css";
import safaImage from "../../assets/Hero/safaImg.webp";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">
            FULL-STACK WEB & MOBILE ENGINEER
          </p>

          <h1 className="hero__title">
            Building software that gets used.
          </h1>

          <p className="hero__description">
            Full-Stack Web & Mobile Engineer with 3+ years of
            experience designing, building and delivering
            production applications for international clients.
            Working across React, React Native, TypeScript and
            Node.js, from frontend experiences to backend services.
          </p>

          <div className="hero__actions">
            <a href="#contact" className="hero__button">
              Let's collaborate
              <span className="hero__button-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <strong>3+</strong>
              <span>Years Experience</span>
            </div>

            <div className="hero__stat">
              <strong>4</strong>
              <span>Client Countries</span>
            </div>

            <div className="hero__stat">
              <strong>4</strong>
              <span>Featured Projects</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <img
            src={safaImage}
            alt="Safa Touil"
            width="444"
            height="561"
            className="hero__image"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;