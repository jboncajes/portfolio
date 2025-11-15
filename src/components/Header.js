import { useState } from 'react';

export default function Header() {
  const [showNav, setShowNav] = useState(false);

  return (
    <header className="fixed-header">
      <div className="portfolio-container">
        <div className="portfolio-row header-wrap">
          <div className="brand-name">
            <a href="#" className="logo">Ruru Boncajes</a>
          </div>
          <div className="hamburger" onClick={() => setShowNav(!showNav)}>
            <i className="fa-solid fa-bars"></i>
          </div>
          <div className={`portfolio-navbar ${showNav ? 'show' : ''}`}>
            <ul>
                <li><a href="#work">Work Experience</a></li>
                <li><a href="#skill">Skills</a></li>
                <li><a href="#training">Trainings</a></li>
                <li><a href="#education">Education</a></li>
                <li><a href="#contact">Contacts</a></li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}