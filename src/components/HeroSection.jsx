/**
 * Hero Section Component
 * Main landing page section with background image, headline, CTA buttons,
 * and social proof (avatars and star ratings)
 */

import React from 'react';
import manImg from '../images/man.png';
import bgImg from '../images/bg.png';

/**
 * Avatar URLs for social proof section
 * Displays user portraits to show customer trust
 * @type {Array<string>}
 */
const avatars = [
  'https://randomuser.me/api/portraits/women/1.jpg',
  'https://randomuser.me/api/portraits/men/2.jpg',
  'https://randomuser.me/api/portraits/men/3.jpg',
  'https://randomuser.me/api/portraits/women/4.jpg',
  'https://randomuser.me/api/portraits/men/5.jpg',
];

/**
 * HeroSection - Main landing page section component
 * Displays headline, description, CTA buttons, and social proof elements
 * @returns {JSX.Element} Hero section with all promotional content
 */
export default function HeroSection() {
  return (
    <section className="hero-section" id="home">
      {/* Background image - Shows construction building backdrop */}
      <div
        className="hero-bg-image"
        style={{ backgroundImage: `url(${bgImg})` }}
        aria-hidden="true"
      ></div>

      {/* Decorative geometric shapes - Positioned overlay panel */}
      <div className="hero-teal-panel" aria-hidden="true">
        <div className="hero-shape shape-circle-teal-top"></div>
        <div className="hero-shape shape-circle-orange-top"></div>
        <div className="hero-shape shape-square-teal"></div>
        <div className="hero-shape shape-triangle-orange"></div>
        <div className="hero-shape shape-circle-orange-bottom"></div>
      </div>

      {/* Construction worker hero image - Shows on desktop, hidden on mobile */}
      <img
        src={manImg}
        alt="Construction worker holding blueprints"
        className="hero-img"
      />

      {/* Main content section - Contains headline, description, and CTAs */}
      <div className="container">
        <div className="row">
          <div className="col-lg-7 hero-content">
            {/* Main headline with gradient gold text */}
            <h1 className="hero-title gold-text">
              Building the Future,<br />
              One Project at a Time
            </h1>

            {/* Subheading - Brand tagline */}
            <p className="hero-subtitle">
              Building Excellence, Brick by Brick
            </p>

            {/* Company description and value proposition */}
            <p className="hero-desc">
              We combine innovation, precision, and craftsmanship to bring your vision to life.
              From residential to commercial projects, we're dedicated to creating spaces that
              inspire and stand the test of time.
            </p>

            {/* Call-to-action buttons */}
            <div className="d-flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary-orange">Our projects</a>
              <a href="#contact-us" className="btn-secondary-white">Get a Quote</a>
            </div>

            {/* Social proof section - Customer avatars and 5-star ratings */}
            <div className="hero-trust">
              {/* Customer avatars grid */}
              <div className="trust-avatars">
                {avatars.map((src, i) => (
                  <img key={i} src={src} alt={`Customer ${i + 1}`} />
                ))}
              </div>

              {/* Rating and testimonial text */}
              <div className="trust-text">
                {/* 5-star rating display */}
                <div className="stars">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>
                <p>Trusted by 1 million users</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

