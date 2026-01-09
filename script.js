// script.js
/* ============================================
   Premium Portfolio Website - JavaScript
   Featuring: Smooth Animations, Interactions, Particle Effects
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('Premium Portfolio Website Loaded');
  
  // Initialize all components
  initLoadingScreen();
  initParticles();
  initCustomCursor();
  initScrollAnimations();
  initNavigation();
  initThemeToggle();
  initSkillProgress();
  initProjectModal();
  initContactForm();
  initBackToTop();
  initCounterAnimations();
  initFloatingElements();
  
  // Add some console art for fun
  console.log(`
  ╔══════════════════════════════════════════════════╗
  ║                                                  ║
  ║      Fairuj_Creation Portfolio Website           ║
  ║           Premium Edition                        ║
  ║                                                  ║
  ║      Designed with ❤️ by Fairuj Mahmud           ║
  ║                                                  ║
  ╚══════════════════════════════════════════════════╝
  `);
});

// ==================== LOADING SCREEN ====================
function initLoadingScreen() {
  const loadingScreen = document.querySelector('.loading-screen');
  
  // Simulate loading with a timeout
  setTimeout(() => {
    loadingScreen.classList.add('fade-out');
    
    // Remove from DOM after animation completes
    setTimeout(() => {
      loadingScreen.style.display = 'none';
      
      // Trigger initial animations for page content
      animateOnScroll();
    }, 1000);
  }, 2500); // Adjust this time based on actual loading needs
}

// ==================== PARTICLE BACKGROUND ====================
function initParticles() {
  const particlesContainer = document.getElementById('particles');
  const particleCount = window.innerWidth < 768 ? 30 : 60;
  
  for (let i = 0; i < particleCount; i++) {
    createParticle(particlesContainer);
  }
  
  function createParticle(container) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Random size between 1px and 3px
    const size = Math.random() * 2 + 1;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Random position
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    
    // Random animation duration and delay
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    
    // Apply animation
    particle.style.animation = `floatParticle ${duration}s ease-in-out ${delay}s infinite`;
    
    // Add to container
    container.appendChild(particle);
  }
  
  // Add CSS for particle animation
  const style = document.createElement('style');
  style.textContent = `
    .particle {
      position: absolute;
      background-color: rgba(108, 99, 255, 0.5);
      border-radius: 50%;
      pointer-events: none;
      z-index: 1;
    }
    
    @keyframes floatParticle {
      0%, 100% {
        transform: translateY(0) translateX(0);
        opacity: 0.5;
      }
      25% {
        transform: translateY(-20px) translateX(10px);
        opacity: 0.8;
      }
      50% {
        transform: translateY(-10px) translateX(20px);
        opacity: 0.5;
      }
      75% {
        transform: translateY(-30px) translateX(-10px);
        opacity: 0.8;
      }
    }
  `;
  document.head.appendChild(style);
}

// ==================== CUSTOM CURSOR ====================
function initCustomCursor() {
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  
  // Only enable on non-touch devices
  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      
      setTimeout(() => {
        follower.style.left = e.clientX + 'px';
        follower.style.top = e.clientY + 'px';
      }, 100);
    });
    
    // Change cursor on hoverable elements
    const hoverables = document.querySelectorAll('a, button, .skill-card, .project-card, .timeline-content, .tool-item');
    
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.backgroundColor = 'rgba(108, 99, 255, 0.5)';
        
        follower.style.width = '60px';
        follower.style.height = '60px';
        follower.style.borderColor = 'rgba(108, 99, 255, 0.3)';
      });
      
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '8px';
        cursor.style.height = '8px';
        cursor.style.backgroundColor = 'var(--color-primary)';
        
        follower.style.width = '40px';
        follower.style.height = '40px';
      });
    });
  } else {
    // Hide custom cursor on touch devices
    cursor.style.display = 'none';
    follower.style.display = 'none';
  }
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
  // Add scroll event listener
  window.addEventListener('scroll', () => {
    animateOnScroll();
    updateHeaderOnScroll();
  });
  
  // Initial trigger
  animateOnScroll();
}

function animateOnScroll() {
  const animatedElements = document.querySelectorAll('.skill-card, .project-card, .timeline-item, .tool-item, .domain-card, .stat-item');
  
  animatedElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (elementTop < windowHeight * 0.85) {
      el.classList.add('animate-in');
    }
  });
  
  // Add CSS for animation
  const style = document.createElement('style');
  style.textContent = `
    .skill-card, .project-card, .timeline-item, .tool-item, .domain-card, .stat-item {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .skill-card.animate-in, 
    .project-card.animate-in, 
    .timeline-item.animate-in, 
    .tool-item.animate-in, 
    .domain-card.animate-in,
    .stat-item.animate-in {
      opacity: 1;
      transform: translateY(0);
    }
    
    /* Stagger animations for grid items */
    .skill-card:nth-child(2) { transition-delay: 0.1s; }
    .skill-card:nth-child(3) { transition-delay: 0.2s; }
    .skill-card:nth-child(4) { transition-delay: 0.3s; }
    .skill-card:nth-child(5) { transition-delay: 0.4s; }
    .skill-card:nth-child(6) { transition-delay: 0.5s; }
    
    .project-card:nth-child(2) { transition-delay: 0.2s; }
    .project-card:nth-child(3) { transition-delay: 0.4s; }
  `;
  document.head.appendChild(style);
}

function updateHeaderOnScroll() {
  const header = document.querySelector('.header');
  const scrollPosition = window.scrollY;
  
  if (scrollPosition > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

// ==================== NAVIGATION ====================
function initNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  const navList = document.querySelector('.nav-list');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Toggle mobile menu
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navList.classList.toggle('active');
    });
  }
  
  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navList.classList.remove('active');
      
      // Update active link
      navLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
    });
  });
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ==================== THEME TOGGLE ====================
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('i');
  
  // Check for saved theme preference
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme) {
    document.body.classList.add(savedTheme);
    updateThemeIcon(savedTheme);
  }
  
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    const currentTheme = document.body.classList.contains('light-theme') ? 'light-theme' : '';
    localStorage.setItem('portfolio-theme', currentTheme);
    
    updateThemeIcon(currentTheme);
  });
  
  function updateThemeIcon(theme) {
    if (theme === 'light-theme') {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    } else {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    }
  }
}

// ==================== SKILL PROGRESS BARS ====================
function initSkillProgress() {
  const progressBars = document.querySelectorAll('.progress-bar');
  
  // Animate progress bars when they come into view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const progressBar = entry.target;
        const width = progressBar.getAttribute('data-width');
        
        // Set the width with animation
        setTimeout(() => {
          progressBar.style.width = `${width}%`;
        }, 300);
        
        // Animate the counter
        const valueElement = progressBar.nextElementSibling;
        if (valueElement && valueElement.classList.contains('progress-value')) {
          animateCounter(valueElement, 0, parseInt(width), 1500);
        }
        
        // Stop observing after animation
        observer.unobserve(progressBar);
      }
    });
  }, { threshold: 0.5 });
  
  progressBars.forEach(bar => observer.observe(bar));
  
  // Skill category tabs
  const categoryTabs = document.querySelectorAll('.category-tab');
  const categoryPanes = document.querySelectorAll('.category-pane');
  
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.getAttribute('data-category');
      
      // Update active tab
      categoryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show corresponding pane
      categoryPanes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === category) {
          pane.classList.add('active');
        }
      });
    });
  });
}

// ==================== PROJECT MODAL ====================
function initProjectModal() {
  const projectButtons = document.querySelectorAll('.project-view');
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalProjectTitle');
  const modalTags = document.getElementById('modalProjectTags');
  const modalDescription = document.getElementById('modalProjectDescription');
  const modalLiveLink = document.getElementById('modalLiveLink');
  const modalCodeLink = document.getElementById('modalCodeLink');
  
  // Project data
  const projects = {
    1: {
      title: 'E-Commerce Growth Strategy',
      tags: ['SEO', 'PPC', 'Social Media', 'Content Marketing'],
      description: 'Developed and executed a comprehensive digital marketing strategy for an emerging e-commerce brand. Implemented SEO optimization, targeted PPC campaigns, and social media engagement strategies that increased online sales by 240% within 6 months. Also created a content marketing calendar that improved organic reach by 180%.',
      liveLink: '#',
      codeLink: '#'
    },
    2: {
      title: 'Corporate Website Redesign',
      tags: ['HTML/CSS', 'JavaScript', 'UI/UX', 'Responsive Design'],
      description: 'Complete overhaul of a corporate website focusing on performance, accessibility, and user experience. Implemented modern design principles, optimized images and code for faster loading, and created a mobile-first responsive design. Results included 50% faster load times, 35% increase in user engagement, and improved conversion rates.',
      liveLink: '#',
      codeLink: '#'
    },
    3: {
      title: 'Startup Brand Identity',
      tags: ['Branding', 'Web Design', 'Content Strategy', 'Visual Identity'],
      description: 'Created a complete brand identity for a tech startup including logo design, color palette, typography, website design, and marketing materials. Developed a cohesive brand narrative that resonated with the target audience and established a strong market presence from launch.',
      liveLink: '#',
      codeLink: '#'
    }
  };
  
  // Open modal when project button is clicked
  projectButtons.forEach(button => {
    button.addEventListener('click', () => {
      const projectId = button.getAttribute('data-project');
      const project = projects[projectId];
      
      if (project) {
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        
        // Update tags
        modalTags.innerHTML = '';
        project.tags.forEach(tag => {
          const tagElement = document.createElement('span');
          tagElement.textContent = tag;
          tagElement.className = 'project-tech-tag';
          modalTags.appendChild(tagElement);
        });
        
        // Update links
        modalLiveLink.href = project.liveLink;
        modalCodeLink.href = project.codeLink;
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });
  
  // Close modal
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
  
  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
  
  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
  
  // Add CSS for modal tags
  const style = document.createElement('style');
  style.textContent = `
    .project-tech-tag {
      display: inline-block;
      background-color: rgba(108, 99, 255, 0.1);
      color: var(--color-primary);
      padding: 5px 12px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      margin-right: 8px;
      margin-bottom: 8px;
    }
  `;
  document.head.appendChild(style);
}

// ==================== CONTACT FORM ====================
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
      };
      
      // In a real application, you would send this data to a server
      // For demo purposes, we'll just show a success message
      showFormMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
      
      // Reset form
      contactForm.reset();
      
      // Log to console
      console.log('Contact form submitted:', formData);
    });
  }
  
  function showFormMessage(text, type) {
    // Remove any existing message
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
      existingMessage.remove();
    }
    
    // Create new message element
    const message = document.createElement('div');
    message.className = `form-message ${type}`;
    message.textContent = text;
    
    // Style the message
    message.style.padding = '15px';
    message.style.marginTop = '20px';
    message.style.borderRadius = 'var(--border-radius-sm)';
    message.style.fontWeight = '600';
    message.style.textAlign = 'center';
    
    if (type === 'success') {
      message.style.backgroundColor = 'rgba(76, 175, 80, 0.2)';
      message.style.color = '#4CAF50';
      message.style.border = '1px solid #4CAF50';
    } else {
      message.style.backgroundColor = 'rgba(244, 67, 54, 0.2)';
      message.style.color = '#F44336';
      message.style.border = '1px solid #F44336';
    }
    
    // Add to form
    contactForm.appendChild(message);
    
    // Remove message after 5 seconds
    setTimeout(() => {
      message.style.opacity = '0';
      message.style.transition = 'opacity 0.5s ease';
      setTimeout(() => {
        if (message.parentNode) {
          message.parentNode.removeChild(message);
        }
      }, 500);
    }, 5000);
  }
}

// ==================== BACK TO TOP BUTTON ====================
function initBackToTop() {
  const backToTopButton = document.getElementById('backToTop');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopButton.classList.add('visible');
    } else {
      backToTopButton.classList.remove('visible');
    }
  });
  
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ==================== COUNTER ANIMATIONS ====================
function initCounterAnimations() {
  const counters = document.querySelectorAll('.stat-number');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute('data-count'));
        animateCounter(counter, 0, target, 2000);
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent = value + (element.getAttribute('data-suffix') || '');
    
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// ==================== FLOATING ELEMENTS ====================
function initFloatingElements() {
  // This function enhances the floating animation with random delays
  const floatElements = document.querySelectorAll('.float-element');
  
  floatElements.forEach((el, index) => {
    // Add random animation delay
    const delay = Math.random() * 2;
    el.style.animationDelay = `${delay}s`;
    
    // Make elements interactive
    el.addEventListener('mouseenter', () => {
      el.style.transform = 'scale(1.2)';
      el.style.transition = 'transform 0.3s ease';
    });
    
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'scale(1)';
    });
  });
}

// ==================== RIPPLE BUTTON EFFECT ====================
// Add ripple effect to buttons
document.addEventListener('click', function(e) {
  // Check if clicked element is a button with ripple-effect class
  if (e.target.closest('.ripple-effect')) {
    const button = e.target.closest('.ripple-effect');
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    // Remove existing ripples
    const existingRipples = button.querySelectorAll('.ripple');
    existingRipples.forEach(ripple => {
      ripple.remove();
    });
    
    button.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }
});

// Add CSS for ripple effect
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  .ripple {
    position: absolute;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.7);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(rippleStyle);