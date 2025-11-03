import React from 'react'

const Footer = () => {
  return (
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-about">
            <h3>Fitness Club 💪</h3>
            <p>
              Your ultimate destination for health, strength, and confidence.
              Train smart, stay strong, and keep improving every day.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="#exercises">Exercises</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#">
                <img
                  src="https://www.svgrepo.com/show/521711/facebook.svg"
                  alt="Facebook"
                />
              </a>
              <a href="#">
                <img
                  src="https://www.svgrepo.com/show/521720/instagram.svg"
                  alt="Instagram"
                />
              </a>
              <a href="#">
                <img
                  src="https://www.svgrepo.com/show/521725/twitter.svg"
                  alt="Twitter"
                />
              </a>
              <a href="#">
                <img
                  src="https://www.svgrepo.com/show/521729/youtube.svg"
                  alt="YouTube"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Fitness Club. All Rights Reserved.</p>
        </div>
      </footer>
  )
}

export default Footer
