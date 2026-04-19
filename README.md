# Brixel - Construction Company Landing Page

A modern, responsive landing page for Brixel, a professional construction company. Built with React, Bootstrap, and custom CSS with a focus on excellent UX and mobile responsiveness.

## 🎯 Project Overview

Brixel is a single-page landing application featuring:
- **Responsive Navigation Bar** with mobile hamburger menu
- **Hero Section** with compelling headline, description, and call-to-action buttons
- **Social Proof** section displaying customer testimonials and 5-star ratings
- **Mobile-First Design** optimized for all device sizes
- **Modern Styling** with gradient text, geometric shapes, and smooth animations

## 📁 Project Structure

```
brixel/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar component
│   │   └── HeroSection.jsx      # Hero section component
│   ├── images/                  # Project images (background, man photo)
│   ├── App.js                   # Main app component
│   ├── App.css                  # Global styles and responsive design
│   └── index.js                 # React entry point
├── public/
│   ├── index.html               # HTML template
│   └── images/                  # Static image assets
├── package.json                 # Project dependencies and scripts
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to project directory:**
   ```bash
   cd brixel
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

The application will open automatically at `http://localhost:3000`

## 📱 Responsive Breakpoints

The application is optimized for all screen sizes:

- **Desktop (>768px)**: Full layout with hero image on the right
- **Tablet (576px - 768px)**: Adjusted layout with optimized spacing
- **Mobile (<576px)**: Simplified layout with hero image hidden, background-only display

## 🎨 Design Features

### Color Palette
- **Primary Orange**: #E87D2B (buttons and accents)
- **Teal**: #008B8B (decorative elements, desktop only)
- **Dark**: #1a1a1a (backgrounds)
- **Gold Gradient**: Text gradient for main headline

### Typography
- **Headings**: Playfair Display (serif)
- **Body Text**: Inter (sans-serif)

### Components

#### Navbar
- Sticky navigation bar with BRIXEL logo
- All navigation links (Home, About us, Services, Projects, Blog, Contact us)
- Search icon button
- "Get a Quote" CTA button
- Mobile-responsive hamburger menu

#### Hero Section
- Full-height background image with dark overlay
- Animated headline with gold gradient
- Company description and value proposition
- Two CTA buttons (Primary orange, Secondary white)
- Customer avatars and 5-star rating
- Decorative geometric shapes (desktop only)

## 🛠️ Available Scripts

### `npm start`
Runs the app in development mode at `http://localhost:3000`

### `npm build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner

## 📝 Code Structure

### App.js
Main component that renders the Navbar and HeroSection

### Navbar.jsx
Handles:
- Logo display with brick icon
- Navigation menu with link routing
- Mobile menu toggle functionality
- Search and CTA buttons

### HeroSection.jsx
Displays:
- Background image layer
- Decorative geometric shapes
- Hero headline and description
- Call-to-action buttons
- Social proof section (avatars and ratings)

### App.css
Organized into sections:
- CSS Variables (colors, fonts)
- Global Styles
- Navbar Styles
- Hero Section Styles
- Button Styles
- Responsive Breakpoints

## 🔄 Git Workflow

### Initial Setup
```bash
git init
git add .
git commit -m "Initial commit: Brixel landing page"
```

### Connect to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/brixel.git
git branch -M main
git push -u origin main
```

### Making Changes
```bash
git add .
git commit -m "Descriptive message about changes"
git push origin main
```

## 📦 Dependencies

- **react** (^18.2.0): UI library
- **react-dom** (^18.2.0): React DOM rendering
- **react-scripts** (5.0.1): Build scripts and configuration
- **bootstrap** (^5.3.0): CSS framework for responsive design
- **bootstrap-icons** (^1.11.0): Icon library

## 🎯 Features Implemented

- ✅ Responsive navbar with mobile menu
- ✅ Full-screen hero section
- ✅ Mobile-optimized layout (no hero image on mobile)
- ✅ Call-to-action buttons with hover effects
- ✅ Social proof with customer avatars
- ✅ Decorative geometric shapes (desktop)
- ✅ Smooth animations and transitions
- ✅ Accessibility features (aria labels, alt text)
- ✅ Clean, commented code structure

## 🔐 Environment

This project uses React's built-in environment variables. To add custom variables, create a `.env` file in the root directory.

## 📄 License

This project is private and confidential.

## 👥 Contributing

For team members, follow the standard Git workflow:
1. Create a feature branch
2. Make your changes
3. Commit with descriptive messages
4. Push to GitHub
5. Create a Pull Request

## 📞 Support

For issues or questions about the project, please contact the Brixel development team.

---

**Last Updated**: April 2026  
**Version**: 1.0.0
