import profileImg from '../assets/image/Profile.jpg';

export default function Slider() {
  return (
    <section id="slide-carousel">
      <div className="slider">
        <div className="portfolio-container">
          <div className="slider-content">
            <div className="slider-general">
              <div className="welcome-text">
                <h1>Hi, I am</h1>
                <div className="text-wrap">
                  <h2 className="main-title">Ruru Boncajes</h2>
                  <h2 className="hover-title">Ruru Boncajes</h2>
                </div>
                <p>
                  Application Developer with hands-on experience in full-stack web development, 
                  UI/UX design, and backend integration. Skilled in building responsive web applications, 
                  modernizing legacy systems, and developing internal tools. Experienced in chatbot 
                  interface development and converting prototypes into production-ready applications. 
                  Focused on delivering maintainable solutions and collaborating across teams.
                </p>
                <div className="download-resume">
                  <a
                    href="/assets/pdf/Curriculum Vitae.pdf"
                    download="Curriculum Vitae.pdf"
                    title="Click to Download"
                  >
                    Download CV
                  </a>
                </div>
              </div>
            </div>
            <div className="slider-image">
              <div className="welcome-image">
                <img
                  src={profileImg}
                  alt="Ruru Boncajes"
                  title="Ruru Boncajes"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}