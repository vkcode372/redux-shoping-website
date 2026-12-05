import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container py-4">
        <div className="row align-items-center gy-3">
          <div className="col-md-7">
            <Link className="footer-brand" to="/">FreshFinds</Link>
            <p className="footer-description mb-0">
              Discover everyday finds and browse products by category, all in one place.
            </p>
          </div>
          <nav className="col-md-5 footer-links" aria-label="Footer navigation">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <a href="https://github.com/vkcode372" target="_blank" rel="noreferrer" aria-label="FreshFinds on GitHub">
              GitHub
            </a>
          </nav>
        </div>
      </div>
      <div className="footer-bottom text-center py-3">
        © {new Date().getFullYear()} FreshFinds · Designed by vishal vishwakarma
      </div>
    </footer>
  );
};

export default Footer;
