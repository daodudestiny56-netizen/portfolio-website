# Daodu Destiny - Portfolio Website

A modern, responsive portfolio website showcasing frontend development skills and projects. Built with vanilla HTML, CSS, and JavaScript featuring a clean design with dark/light mode toggle and smooth animations.

![Portfolio Preview](https://img.shields.io/badge/Status-Production%20Ready-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [Customization](#customization)
- [Browser Support](#browser-support)
- [Performance](#performance)
- [License](#license)

---

## Features

### Core Features

- **Fully Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Dark/Light Mode Toggle** - Theme preference saved in localStorage
- **Smooth Scroll Animations** - Intersection Observer API for reveal effects
- **Typewriter Effect** - Animated text on the hero section
- **Floating Profile Image** - CSS keyframe animation
- **Back-to-Top Button** - Appears after scrolling 300px
- **Glassmorphism Design** - Modern frosted glass effect on cards
- **SEO Optimized** - Proper meta tags and semantic HTML

### Sections

1. **Navigation** - Centered, scrollable navbar with theme toggle
2. **Profile/Hero** - Introduction with profile image and CTA buttons
3. **About** - Experience and education highlights
4. **Experience** - Skills showcase with frontend and tools
5. **Projects** - Portfolio projects with live demo links
6. **Contact** - Email and LinkedIn contact information
7. **Footer** - Copyright and navigation links

---

## Technologies Used

### Frontend

- **HTML5** - Semantic markup
- **CSS3** - Custom properties (CSS variables), Flexbox, Grid, Animations
- **JavaScript (ES6+)** - DOM manipulation, Event listeners, LocalStorage API

### Fonts

- **Google Fonts**
  - [Outfit](https://fonts.google.com/specimen/Outfit) - Headings
  - [Inter](https://fonts.google.com/specimen/Inter) - Body text

### APIs & Features

- **Intersection Observer API** - Scroll-triggered animations
- **LocalStorage API** - Theme persistence
- **CSS Custom Properties** - Dynamic theming

---

## Project Structure

```
Projects/
│
├── index.html              # Main HTML file
├── style.css               # All CSS styles
├── script.js               # JavaScript functionality
├── README.md               # Project documentation
│
├── assets/                 # Images and resources
│   ├── profile-pic.png
│   ├── experience.png
│   ├── education.png
│   ├── checkmark.png
│   ├── project-1.png
│   ├── project-2.png
│   ├── project-3.png
│   ├── email.png
│   ├── linkedin-logo.svg
│   ├── github-logo.svg
│   ├── Professional CV.pdf
│   └── [social media icons]
│
└── [test files]            # Debug/test files (optional)
    ├── debug-hamburger.html
    └── test-mobile.html
```

---

## Installation

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code, Sublime Text, etc.) - optional

### Steps

1. **Clone or Download the Repository**

   ```bash
   git clone <repository-url>
   cd Projects
   ```

2. **Open the Project**

   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):

     ```bash
     # Using Python
     python -m http.server 8000

     # Using Node.js (http-server)
     npx http-server

     # Using VS Code Live Server extension
     Right-click index.html → Open with Live Server
     ```

3. **View in Browser**
   - Navigate to `http://localhost:8000` (if using local server)
   - Or directly open `index.html` file

---

## Usage

### Viewing the Portfolio

1. **Desktop View** (>1200px)

   - Full navigation bar with all links visible
   - Side-by-side profile layout
   - Optimal viewing experience

2. **Tablet View** (768px - 1200px)

   - Stacked profile layout
   - Responsive navigation
   - Touch-optimized buttons

3. **Mobile View** (<600px)
   - Vertical navigation layout
   - Stacked content sections
   - Full-width buttons
   - Hidden footer navigation

### Interactive Features

- **Theme Toggle**: Click the switch in the navigation to toggle between dark and light modes
- **Smooth Scrolling**: Click navigation links to smoothly scroll to sections
- **Back to Top**: Scroll down 300px to reveal the back-to-top button
- **Hover Effects**: Hover over cards, buttons, and links for interactive feedback

---

## Customization

### Changing Colors

Edit the CSS variables in `style.css`:

```css
:root {
  --bg-color: #0a192f; /* Background color */
  --text-color: #8892b0; /* Body text */
  --heading-color: #ccd6f6; /* Headings */
  --accent-color: #64ffda; /* Primary accent */
  --card-bg: #112240; /* Card backgrounds */
  --hover-bg: #233554; /* Hover states */
}
```

### Updating Content

1. **Personal Information** (`index.html`)

   - Update name, title, and bio in the Profile section
   - Modify experience and education details
   - Update project information and links

2. **Images** (`assets/` folder)

   - Replace `profile-pic.png` with your photo
   - Update project screenshots
   - Add your own icons

3. **Resume/CV**

   - Replace `assets/Professional CV.pdf` with your resume

4. **Contact Links**
   - Update LinkedIn URL in the Contact section
   - Update GitHub URL in the Profile section
   - Change email address

### Adding New Sections

```html
<section id="new-section">
  <p class="section__text__p1">Section Subtitle</p>
  <h1 class="title">Section Title</h1>
  <div class="section-content">
    <!-- Your content here -->
  </div>
</section>
```

---

## Browser Support

| Browser | Version |
| ------- | ------- |
| Chrome  | 90+     |
| Firefox | 88+     |
| Safari  | 14+     |
| Edge    | 90+     |
| Opera   | 76+     |

### Features Requiring Modern Browsers

- CSS Custom Properties
- CSS Grid & Flexbox
- Intersection Observer API
- CSS Backdrop Filter (glassmorphism)
- ES6+ JavaScript

---

## Performance

### Optimization Techniques

1. **CSS**

   - CSS variables for efficient theming
   - Hardware-accelerated animations (transform, opacity)
   - Minimal repaints and reflows

2. **JavaScript**

   - Intersection Observer for efficient scroll detection
   - Event delegation where applicable
   - LocalStorage for theme persistence

3. **Images**

   - Optimized image sizes
   - Lazy loading via Intersection Observer
   - Error handling for missing images

4. **Loading**
   - Minimal external dependencies
   - Preconnect to Google Fonts
   - Inline critical CSS (if needed)

### Performance Metrics (Target)

- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.0s
- **Lighthouse Score**: 90+

---

## Responsive Breakpoints

```css
/* Large Screens */
@media (max-width: 1400px) {
}

/* Tablets & Small Laptops */
@media (max-width: 1200px) {
}

/* Tablets Portrait */
@media (max-width: 768px) {
}

/* Mobile Devices */
@media (max-width: 600px) {
}
```

---

## Key Components

### 1. Navigation Bar

- **Location**: Top of page
- **Type**: Scrollable (non-fixed)
- **Features**: Theme toggle, smooth scroll links
- **Mobile**: Stacks vertically, centered layout

### 2. Theme Toggle

- **Technology**: CSS variables + JavaScript
- **Storage**: LocalStorage
- **States**: Dark (default), Light
- **Sync**: Persists across page reloads

### 3. Scroll Animations

- **API**: Intersection Observer
- **Trigger**: 10% element visibility
- **Effect**: Fade in + slide up
- **Performance**: Unobserves after animation

### 4. Typewriter Effect

- **Target**: Hero subtitle
- **Speed**: 100ms per character
- **Implementation**: JavaScript setTimeout loop

---

## Troubleshooting

### Common Issues

**Issue**: Theme toggle not working

- **Solution**: Check browser console for JavaScript errors
- **Check**: Ensure `script.js` is properly linked

**Issue**: Images not loading

- **Solution**: Verify image paths in `assets/` folder
- **Check**: Image file names match HTML references

**Issue**: Fonts not loading

- **Solution**: Check internet connection (Google Fonts)
- **Fallback**: System fonts will be used

**Issue**: Animations not smooth

- **Solution**: Disable browser extensions
- **Check**: GPU acceleration enabled in browser

---

## File Descriptions

### `index.html`

Main HTML structure containing all sections and content.

### `style.css`

Complete stylesheet with:

- CSS variables for theming
- Responsive design rules
- Animations and transitions
- Component styles

### `script.js`

JavaScript functionality:

- Theme toggle logic
- Scroll reveal animations
- Typewriter effect
- Back-to-top button
- LocalStorage management

---

## Deployment

### GitHub Pages

1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select branch and folder
4. Save and wait for deployment

### Netlify

1. Drag and drop project folder to Netlify
2. Or connect GitHub repository
3. Deploy automatically

### Vercel

```bash
npm i -g vercel
vercel
```

---

## Best Practices Implemented

- Semantic HTML5 elements
- Accessible navigation with ARIA labels
- Mobile-first responsive design
- Performance-optimized animations
- Cross-browser compatibility
- SEO-friendly meta tags
- Clean, maintainable code structure
- CSS custom properties for theming
- Progressive enhancement

---

## Contributing

This is a personal portfolio project, but suggestions are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## Contact

**Daodu Destiny**

- Email: daodudestiny56@gmail.com
- LinkedIn: [Daodu Destiny](https://www.linkedin.com/in/daodu-destiny-a483a6298)
- GitHub: [Daodu Destiny](https://github.com/daodudestiny56-netizen)

---

## License

Copyright © 2025 Daodu Destiny. All Rights Reserved.

This project is for personal portfolio use. Feel free to use the code structure as inspiration for your own portfolio, but please don't copy the content directly.

---

## Acknowledgments

- **Fonts**: Google Fonts (Outfit, Inter)
- **Icons**: Custom icon assets
- **Inspiration**: Modern web design trends
- **Tools**: VS Code, Chrome DevTools

---

## Project Stats

- **Lines of Code**: ~1,500
- **Files**: 3 core files (HTML, CSS, JS)
- **Sections**: 7 main sections
- **Responsive Breakpoints**: 4
- **Animations**: 5+ unique effects
- **Theme Modes**: 2 (Dark/Light)

---

**Last Updated**: December 2025

**Version**: 1.0.0

---

Made by Daodu Destiny
