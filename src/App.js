/**
 * Main App Component
 * Root component for the Brixel landing page application
 * Renders the navigation bar and hero section
 */

import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';

/**
 * App - Main application component
 * @returns {JSX.Element} The main app layout with Navbar and HeroSection
 */
export default function App() {
  return (
    <div className="app-container">
      <Navbar />
      <HeroSection />
    </div>
  );
}
