
import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-content">
          <div className="footer-brand">
            <h2>Monika<span>.</span></h2>
            <p>Full Stack Developer</p>
          </div>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-social">
            <a
              href="https://github.com/monirajemdran"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            
          </div>
        </div>
        🌈 Turning ideas into reality, one line of code at a time!

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Monika R.
            All Rights Reserved.
          </p>

          <p>Designed & Developed with ❤️</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
