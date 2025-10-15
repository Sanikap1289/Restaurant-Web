# Sanika's Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. This portfolio showcases professional skills, projects, and provides a beautiful way to present your work to potential clients or employers.

## 🌟 Features

### Design & User Experience
- **Modern Design**: Clean, professional layout with modern typography and color scheme
- **Responsive Design**: Fully responsive across all devices (desktop, tablet, mobile)
- **Smooth Animations**: CSS animations and JavaScript interactions for enhanced UX
- **Gradient Background**: Beautiful gradient hero section with animated elements
- **Glass Morphism**: Modern backdrop-filter effects for navigation and profile cards

### Sections
1. **Hero Section**: Welcome message with animated typing effect and call-to-action buttons
2. **About Section**: Personal bio with animated statistics and professional summary
3. **Skills Section**: Organized skill categories with interactive hover effects
4. **Projects Section**: Featured projects with technology tags and links
5. **Contact Section**: Contact form with validation and social media links

### Interactive Features
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Smooth Scrolling**: Seamless navigation between sections
- **Form Validation**: Contact form with email validation and success notifications
- **Scroll Animations**: Elements fade in as you scroll down the page
- **Active Navigation**: Current section highlighting in navigation menu
- **Hover Effects**: Interactive elements with smooth transitions

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Basic knowledge of HTML, CSS, and JavaScript (for customization)

### Installation
1. Clone or download the portfolio files
2. Open `index.html` in your web browser
3. The website should load immediately with all features working

### File Structure
```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## 🎨 Customization

### Personal Information
Update the following in `index.html`:

1. **Name and Title**: Change "Sanika" to your name throughout the file
2. **Hero Section**: Update the welcome message and description
3. **About Section**: Modify the bio text and statistics
4. **Contact Information**: Update email, phone, and location
5. **Social Links**: Replace placeholder links with your actual social media profiles

### Colors and Styling
The color scheme can be customized in `styles.css`:

- **Primary Color**: `#6366f1` (indigo)
- **Secondary Color**: `#667eea` (blue)
- **Accent Color**: `#ffd700` (gold)
- **Background Gradients**: Modify the hero section gradient

### Projects
Add your own projects by duplicating the project card structure in the projects section:

```html
<div class="project-card">
    <div class="project-image">
        <i class="fas fa-[icon-name]"></i>
    </div>
    <div class="project-content">
        <h3>Your Project Name</h3>
        <p>Project description goes here...</p>
        <div class="project-tech">
            <span>Technology 1</span>
            <span>Technology 2</span>
        </div>
        <div class="project-links">
            <a href="#" class="btn btn-small">Live Demo</a>
            <a href="#" class="btn btn-small btn-outline">GitHub</a>
        </div>
    </div>
</div>
```

### Skills
Update the skills section by modifying the skill items in the HTML. Each skill should have:
- FontAwesome icon class
- Skill name
- Appropriate category (Frontend, Backend, Tools & Others)

## 📱 Responsive Design

The website is fully responsive and includes:

- **Mobile Navigation**: Hamburger menu for screens < 768px
- **Flexible Grids**: CSS Grid layouts that adapt to screen size
- **Typography Scaling**: Responsive font sizes
- **Touch-Friendly**: Optimized for touch devices

### Breakpoints
- **Desktop**: > 768px
- **Tablet**: 768px - 480px
- **Mobile**: < 480px

## 🔧 Technical Features

### CSS Features
- CSS Grid and Flexbox for layouts
- CSS Custom Properties (variables)
- Modern CSS animations and transitions
- Backdrop-filter effects (with Safari support)
- Responsive design with media queries

### JavaScript Features
- Intersection Observer API for scroll animations
- Form validation and handling
- Dynamic navigation highlighting
- Mobile menu functionality
- Typing animation effect
- Notification system

### Performance Optimizations
- Optimized CSS animations
- Efficient JavaScript event handling
- Minimal external dependencies
- Fast loading times

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio. If you make improvements, consider sharing them with the community!

## 📞 Support

If you have any questions or need help customizing the portfolio, feel free to reach out!

---

**Built with ❤️ and lots of ☕**

*This portfolio template is designed to help developers showcase their work professionally and effectively.* 