import React, { useEffect, useState } from 'react';
import './App.css';
import Resume from './Resume';

function App() {
  const [route, setRoute] = useState(window.location.hash || '#/');

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash || '#/');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="profile">
          <img className="avatar" src="/me%20pic.jpg" alt="Nishanth avatar" />
          <h1 className="name">Nishanth</h1>
          <div className="socials">
            <a className="social-btn social-btn--img" href="https://instagram.com/nishxnth__" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img className="social-img" src="/instagram.jpeg" alt="Instagram" /></a>
            <a className="social-btn social-btn--img" href="https://www.linkedin.com/search/results/all/?keywords=Nishanth%20Nishanth" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img className="social-img" src="/linkdin.png" alt="LinkedIn" /></a>
          </div>
        </div>

        <nav className="nav">
          <a className={`nav-item ${route === '#/' ? 'active' : ''}`} href="#/"><i className="fa-solid fa-house"></i><span>Home</span></a>
          <a className="nav-item" href="#about"><i className="fa-regular fa-user"></i><span>About</span></a>
          <a className={`nav-item ${route === '#/resume' ? 'active' : ''}`} href="#/resume"><i className="fa-regular fa-file-lines"></i><span>Resume</span></a>
        </nav>
        <div className="credit">Designed by <a href="#">Nishanth</a></div>
      </aside>

      {route !== '#/resume' && (
        <>
          <main className="hero" id="home">
            <img className="hero-img" src="/me%20pic.jpg" alt="Hero" />
            <div className="hero-overlay"></div>
            <div className="hero-content">
              <h2 className="hero-title">Nishanth</h2>
              <p className="hero-sub">I'm a Developer</p>
              <div className="hero-underline"></div>
            </div>
          </main>

          <section id="about" className="about-section">
            <div className="about-inner">
              <h3 className="section-title">About</h3>
              <div className="about-layout">
                <div className="about-content">
                  <p className="about-text">
                    I am a passionate and dedicated web developer with a Diploma in Computer Science. I have hands-on
                    experience working with HTML, CSS, JavaScript, and React to build responsive and user-friendly websites.
                    I enjoy creating clean, efficient code and bringing ideas to life through the browser. I'm always eager to
                    learn new technologies and take on new challenges in the world of web development.
                  </p>

                  <div className="about-grid">
                    <div className="about-col">
                      <div className="about-item"><span className="label">Role:</span><span className="value">Web Developer</span></div>
                      <div className="about-item"><span className="label">Birthday:</span><span className="value">16-08-2005</span></div>
                      <div className="about-item"><span className="label">Phone:</span><span className="value">7348945729</span></div>
                    </div>
                    <div className="about-col">
                      <div className="about-item"><span className="label">City:</span><span className="value">Ujire</span></div>
                      <div className="about-item"><span className="label">Age:</span><span className="value">20</span></div>
                    </div>
                  </div>
                </div>
                <div className="about-figure">
                  <img src="/Screenshot 2025-10-03 002113.png" alt="Working at computer" />
                </div>
              </div>
            </div>
          </section>
        </>
      )}
      {route === '#/resume' ? (
        <Resume />
      ) : null}
    </div>
  );
}

export default App;
