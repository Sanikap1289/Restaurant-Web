// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.section-title, .about-content, .skill-category, .project-card, .contact-content');
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Initialize EmailJS
emailjs.init('7kvc1fNWdpXr7H1pd');

// Form handling with enhanced validation
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    const formInputs = contactForm.querySelectorAll('input, textarea');
    
    // Real-time validation
    formInputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearFieldError(input));
    });
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        let isValid = true;
        formInputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            showNotification('Please fix the errors in the form', 'error');
            return;
        }
        
        // Get form data
        const formData = new FormData(this);
        const params = {
            from_name: formData.get('name'),
            from_email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // Show loading state
        const submitBtn = document.getElementById('submitBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'flex';
        
        // Send the email via EmailJS
        emailjs.send('service_yhzdku8', 'template_zk49h0f', params)
            .then(function(response) {
                showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
                contactForm.reset();
                // Reset button state
                submitBtn.disabled = false;
                btnText.style.display = 'inline';
                btnLoading.style.display = 'none';
                // Clear all error messages
                formInputs.forEach(input => {
                    clearFieldError(input);
                });
            }, function(error) {
                showNotification('Failed to send message. Please try again later.', 'error');
                // Reset button state
                submitBtn.disabled = false;
                btnText.style.display = 'inline';
                btnLoading.style.display = 'none';
            });
    });
}

// Enhanced field validation
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    const errorElement = document.getElementById(fieldName + 'Error');
    
    // Clear previous error
    field.classList.remove('error');
    if (errorElement) errorElement.textContent = '';
    
    // Validation rules
    switch (fieldName) {
        case 'name':
            if (!value) {
                showFieldError(field, errorElement, 'Name is required');
                return false;
            }
            if (value.length < 2) {
                showFieldError(field, errorElement, 'Name must be at least 2 characters');
                return false;
            }
            break;
            
        case 'email':
            if (!value) {
                showFieldError(field, errorElement, 'Email is required');
                return false;
            }
            if (!isValidEmail(value)) {
                showFieldError(field, errorElement, 'Please enter a valid email address');
                return false;
            }
            break;
            
        case 'subject':
            if (!value) {
                showFieldError(field, errorElement, 'Subject is required');
                return false;
            }
            if (value.length < 5) {
                showFieldError(field, errorElement, 'Subject must be at least 5 characters');
                return false;
            }
            break;
            
        case 'message':
            if (!value) {
                showFieldError(field, errorElement, 'Message is required');
                return false;
            }
            if (value.length < 10) {
                showFieldError(field, errorElement, 'Message must be at least 10 characters');
                return false;
            }
            break;
    }
    
    return true;
}

function showFieldError(field, errorElement, message) {
    field.classList.add('error');
    if (errorElement) errorElement.textContent = message;
}

function clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = document.getElementById(field.name + 'Error');
    if (errorElement) errorElement.textContent = '';
}

// Resume download functionality
const downloadResumeBtn = document.getElementById('downloadResume');
if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Show loading state
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating PDF...';
        this.disabled = true;
        
        // Generate and download PDF
        generateResumePDF().then(() => {
            showNotification('Resume downloaded successfully!', 'success');
        }).catch((error) => {
            showNotification('Failed to download resume. Please try again.', 'error');
            console.error('PDF generation error:', error);
        }).finally(() => {
            // Reset button state
            this.innerHTML = originalText;
            this.disabled = false;
        });
    });
}

// Function to generate PDF resume
function generateResumePDF() {
    return new Promise((resolve, reject) => {
        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            let yPos = 20;
            
            // Header - matching resume.html structure
            doc.setFontSize(24);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(99, 102, 241);
            doc.text('Sanika Patil', 105, yPos, { align: 'center' });
            
            yPos += 10;
            doc.setFontSize(14);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(100, 100, 100);
            doc.text('Full Stack Developer', 105, yPos, { align: 'center' });
            
            // Contact Info - matching resume.html layout
            yPos += 15;
            doc.setFontSize(10);
            doc.setTextColor(80, 80, 80);
            const contactInfo = [
                'psanika1289@gmail.com | +91 9284366202',
                'Shirpur-Dhule, Maharashtra, India',
                'github.com/Sanika1289 | linkedin.com/in/sanika-patil-6459672b8'
            ];
            contactInfo.forEach(info => {
                doc.text(info, 105, yPos, { align: 'center' });
                yPos += 5;
            });
            
            // About Me section - matching resume.html
            yPos += 15;
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(99, 102, 241);
            doc.text('About Me', 20, yPos);
            
            yPos += 8;
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(60, 60, 60);
            const aboutText = "I'm a passionate Full Stack Developer with a love for creating innovative web applications. With expertise in both frontend and backend technologies, I bring ideas to life through clean, efficient code and intuitive user experiences. My journey in web development started with curiosity and has evolved into a passion for building scalable, maintainable applications. I believe in continuous learning and staying updated with the latest technologies and best practices.";
            const aboutLines = doc.splitTextToSize(aboutText, 170);
            doc.text(aboutLines, 20, yPos);
            yPos += aboutLines.length * 5 + 15;
            
            // Education section - matching resume.html structure
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(99, 102, 241);
            doc.text('Education', 20, yPos);
            
            yPos += 8;
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            
            const education = [
                { degree: 'Bachelor of Computer Application', institution: 'Institute of Management Research and Technology, Shirpur' },
                { degree: 'HSC (12th Grade)', institution: 'HRP Higher Secondary School, Shirpur - Grade: 85.33%' },
                { degree: 'SSC (10th Grade)', institution: 'HRP Secondary School, Shirpur - Grade: 92.50%' }
            ];
            
            education.forEach(edu => {
                doc.setFont('helvetica', 'bold');
                doc.setTextColor(60, 60, 60);
                doc.text(edu.degree, 20, yPos);
                yPos += 5;
                doc.setFont('helvetica', 'normal');
                doc.setTextColor(100, 100, 100);
                doc.text(edu.institution, 20, yPos);
                yPos += 8;
            });
            
            // Skills & Technologies section - matching resume.html layout
            yPos += 10;
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(99, 102, 241);
            doc.text('Skills & Technologies', 20, yPos);
            
            yPos += 8;
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            
            const skills = {
                'Frontend': 'HTML5, CSS3, JavaScript, React, Responsive Design',
                'Backend': 'Python, SQL, Node.js',
                'Tools & Others': 'VS Code, Git, Cursor AI, LocalStorage'
            };
            
            Object.entries(skills).forEach(([category, skillList]) => {
                doc.setFont('helvetica', 'bold');
                doc.setTextColor(60, 60, 60);
                doc.text(category + ':', 20, yPos);
                yPos += 5;
                doc.setFont('helvetica', 'normal');
                doc.setTextColor(100, 100, 100);
                doc.text(skillList, 20, yPos);
                yPos += 8;
            });
            
            // Projects section - matching resume.html structure
            yPos += 10;
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(99, 102, 241);
            doc.text('Projects', 20, yPos);
            
            yPos += 8;
            const projects = [
                {
                    title: 'Calculator App',
                    description: 'A simple and elegant calculator built with HTML, CSS, and JavaScript. Features basic arithmetic operations with a clean, responsive design.',
                    tech: 'HTML, CSS, JavaScript'
                },
                {
                    title: 'To-Do List App',
                    description: 'A functional to-do list application where users can add, edit, delete, and mark tasks as complete. Data persists in local storage.',
                    tech: 'HTML, CSS, JavaScript, LocalStorage'
                },
                {
                    title: 'Tic-Tac-Toe Game',
                    description: 'A simple tic-tac-toe game built with HTML, CSS and JavaScript.',
                    tech: 'HTML, CSS, JavaScript'
                }
            ];
            
            projects.forEach(project => {
                doc.setFontSize(11);
                doc.setFont('helvetica', 'bold');
                doc.setTextColor(60, 60, 60);
                doc.text(project.title, 20, yPos);
                
                yPos += 5;
                doc.setFontSize(9);
                doc.setFont('helvetica', 'normal');
                doc.setTextColor(100, 100, 100);
                const descLines = doc.splitTextToSize(project.description, 170);
                doc.text(descLines, 20, yPos);
                yPos += descLines.length * 4;
                
                doc.setTextColor(99, 102, 241);
                doc.text('Tech: ' + project.tech, 20, yPos);
                yPos += 8;
            });
            
            // Key Achievements section - matching resume.html
            yPos += 10;
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(99, 102, 241);
            doc.text('Key Achievements', 20, yPos);
            
            yPos += 8;
            const achievements = [
                { number: '3+', label: 'Projects Built' },
                { number: '100%', label: 'Academic Excellence' },
                { number: '2+', label: 'Years Learning' }
            ];
            
            // Create a simple grid layout for achievements
            achievements.forEach((achievement, index) => {
                const xPos = 20 + (index * 60);
                doc.setFontSize(14);
                doc.setFont('helvetica', 'bold');
                doc.setTextColor(99, 102, 241);
                doc.text(achievement.number, xPos, yPos);
                
                yPos += 5;
                doc.setFontSize(9);
                doc.setFont('helvetica', 'normal');
                doc.setTextColor(100, 100, 100);
                doc.text(achievement.label, xPos, yPos);
                yPos -= 5;
            });
            
            // Download the PDF
            doc.save('Sanika_Patil_Resume.pdf');
            resolve();
        } catch (error) {
            reject(error);
        }
    });
}

// Enhanced email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
        font-weight: 500;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Dark mode toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;
if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        // Save preference
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
    // On load, set theme
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
    }
}

// Typewriter effect for hero title
function typeWriterEffect(element, text, speed = 80) {
    let i = 0;
    function type() {
        if (i <= text.length) {
            element.textContent = text.slice(0, i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

document.addEventListener('DOMContentLoaded', () => {
    const typewriter = document.getElementById('typewriter-text');
    if (typewriter) {
        typeWriterEffect(typewriter, "Hi, I'm Sanika", 80);
    }
    // Tooltips for social icons
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('mouseenter', function() {
            const title = this.querySelector('i').classList.contains('fa-github') ? 'GitHub' :
                this.querySelector('i').classList.contains('fa-linkedin') ? 'LinkedIn' :
                this.querySelector('i').classList.contains('fa-twitter') ? 'Twitter' :
                this.querySelector('i').classList.contains('fa-instagram') ? 'Instagram' : '';
            if (title) {
                this.setAttribute('title', title);
            }
        });
    });
    // Animate scroll indicator
    const scrollArrow = document.querySelector('.scroll-arrow');
    if (scrollArrow) {
        scrollArrow.style.animation = 'bounce 1.2s infinite';
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Skill items hover effect
document.querySelectorAll('.skill-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.05)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Project cards click effect
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
        setTimeout(() => {
            this.style.transform = 'translateY(-10px) scale(1)';
        }, 200);
    });
});

// Loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loading');
    setTimeout(() => {
        document.body.classList.remove('loading');
    }, 1000);
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active class styles
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #6366f1 !important;
    }
    
    .nav-link.active::after {
        width: 100% !important;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        margin-left: 1rem;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(style);
