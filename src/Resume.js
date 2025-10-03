import React from 'react';

function Resume() {
  return (
    <div className="layout">
      <main className="resume-section" id="resume">
        <div className="resume-inner">
          <h3 className="section-title">Resume</h3>
          <div className="resume-grid">
            <div className="resume-col">
              <div className="card">
                <h4>Career Objective</h4>
                <p>
                  To land a demanding job in a respectable company where I can use my knowledge and abilities in
                  Computer Science engineering to help the business expand and succeed.
                </p>
              </div>
              <div className="card">
                <h4>Language Known</h4>
                <ul>
                  <li>English</li>
                  <li>Kannada</li>
                  <li>Tulu</li>
                  <li>Hindi</li>
                </ul>
              </div>
              <div className="card">
                <h4>Hobbies</h4>
                <ul>
                  <li>Gaming</li>
                  <li>Riding</li>
                </ul>
              </div>
              <div className="card">
                <h4>Technical Skills</h4>
                <ul className="tags">
                  <li>HTML</li>
                  <li>CSS</li>
                  <li>JavaScript</li>
                  <li>React</li>
                  <li>DBMS</li>
                </ul>
              </div>
              <div className="card">
                <h4>Declaration</h4>
                <p>
                  I hereby attest that, to the best of my knowledge and belief, the information above is accurate.
                </p>
              </div>
            </div>
            <div className="resume-col">
              <div className="card">
                <h4>Certificates</h4>
                <ul>
                  <li>Full Stack Java Development — Aug 2025</li>
                  <li>Frontend Web Developer: Modern HTML, CSS, JavaScript — Aug 2025</li>
                </ul>
              </div>
              <div className="card">
                <h4>Education</h4>
                <ul className="edu">
                  <li>
                    <div className="degree">SDM Polytechnic, Ujire — Diploma in Mechanical Engineering</div>
                    <div className="meta">Passing year: 2023–2026 • Percentage: 74.0%</div>
                  </li>
                  <li>
                    <div className="degree">Govt PU College, Uppinangady — Commerce (HEBA)</div>
                    <div className="meta">March 2023 • Percentage: 84.5%</div>
                  </li>
                  <li>
                    <div className="degree">Govt Junior College, Uppinangady — SSLC</div>
                    <div className="meta">July 2021 • Percentage: 75.36%</div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Resume;




