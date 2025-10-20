import React, { useState, useEffect } from 'react'
import { 
  Github, 
  Mail, 
  Linkedin, 
  Code, 
  Briefcase, 
  User, 
  Send,
  Menu,
  X,
  ExternalLink,
  ChevronDown
} from 'lucide-react'
import emailjs from 'emailjs-com'
import './App.css'

// EmailJS Configuration (GANTI DENGAN CREDENTIALS ANDA)
const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_8wdvxne',      // Contoh: 'service_abc123'
  TEMPLATE_ID: 'template_yh6sot9',    // Contoh: 'template_xyz789'
  PUBLIC_KEY: 'iNPpxbEKXDjAxdcDO'       // Contoh: 'uJk9xAbCdEfGhIjKl'
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('')

  // Smooth scroll handler
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('')

    try {
      // EmailJS Configuration
      // GANTI DENGAN CREDENTIALS ANDA:
      const SERVICE_ID = 'service_8wdvxne'      // Contoh: 'service_abc123'
      const TEMPLATE_ID = 'template_yh6sot9'    // Contoh: 'template_xyz789'
      const PUBLIC_KEY = 'iNPpxbEKXDjAxdcDO'      // Contoh: 'uJk9xAbCdEfGhIjKl'
      
      // Cek apakah sudah dikonfigurasi
      if (SERVICE_ID === 'service_8wdvxne' || !SERVICE_ID) {
        // Mode Demo - Simulasi pengiriman
        console.log('📧 EmailJS belum dikonfigurasi. Mode Demo aktif.')
        console.log('Form Data:', formData)
        await new Promise(resolve => setTimeout(resolve, 1500))
        setSubmitStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        // Kirim email menggunakan EmailJS
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            to_name: 'Arda Apriliansyah',
            reply_to: formData.email
          },
          PUBLIC_KEY
        )
        
        console.log('✅ Email sent successfully!')
        setSubmitStatus('success')
        setFormData({ name: '', email: '', message: '' })
      }
    } catch (error) {
      console.error('❌ Error sending message:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      // Auto-hide status message after 5 seconds
      setTimeout(() => setSubmitStatus(''), 5000)
    }
  }

  const skills = [
    { name: 'React', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'CSS/Tailwind', level: 88 },
    { name: 'Git', level: 85 },
    { name: 'MongoDB', level: 75 },
  ]

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration',
      tech: ['React', 'Node.js', 'MongoDB'],
      link: '#',
      github: '#'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task manager with real-time updates',
      tech: ['React', 'Firebase', 'Tailwind'],
      link: '#',
      github: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Beautiful weather app with location-based forecasts',
      tech: ['React', 'API Integration', 'CSS'],
      link: '#',
      github: '#'
    }
  ]

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <Code className="brand-icon" />
            <span className="brand-text">ARDA</span>
          </div>

          {/* Desktop Menu */}
          <ul className="nav-menu desktop-menu">
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <li key={item}>
                <button
                  className={`nav-link ${activeSection === item ? 'active' : ''}`}
                  onClick={() => scrollToSection(item)}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
            <button
              key={item}
              className={`mobile-nav-link ${activeSection === item ? 'active' : ''}`}
              onClick={() => scrollToSection(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Arda Apriliansyah</span>
            </h1>
            <p className="hero-subtitle">Full Stack Developer & UI/UX Enthusiast</p>
            <p className="hero-description">
              I create beautiful, functional web experiences that users love.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn btn-primary"
                onClick={() => scrollToSection('projects')}
              >
                View My Work
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => scrollToSection('contact')}
              >
                Get In Touch
              </button>
            </div>
            <div className="social-links">
              <a href="https://github.com/ardaapriliansyah" target="_blank" rel="noopener noreferrer">
                <Github />
              </a>
              <a href="mailto:ardaapriliansyah@gmail.com">
                <Mail />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <Linkedin />
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="floating-card card-1">
              <Code size={32} />
            </div>
            <div className="floating-card card-2">
              <Briefcase size={32} />
            </div>
            <div className="floating-card card-3">
              <User size={32} />
            </div>
          </div>
        </div>
        <button 
          className="scroll-indicator"
          onClick={() => scrollToSection('about')}
        >
          <ChevronDown />
        </button>
      </section>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p className="about-paragraph">
                I'm a passionate full-stack developer with a keen eye for design and user experience. 
                I love turning complex problems into simple, beautiful, and intuitive solutions.
              </p>
              <p className="about-paragraph">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
                projects, or sharing knowledge with the developer community.
              </p>
              <div className="about-stats">
                <div className="stat-item">
                  <div className="stat-number">3+</div>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Projects Completed</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">20+</div>
                  <div className="stat-label">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section skills-section">
        <div className="container">
          <h2 className="section-title">Skills & Expertise</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card">
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects-section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="project-links">
                  <a href={project.link} className="project-link">
                    <ExternalLink size={18} />
                    <span>Live Demo</span>
                  </a>
                  <a href={project.github} className="project-link">
                    <Github size={18} />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-description">
            Have a project in mind? Let's discuss how we can work together to bring your ideas to life.
          </p>
          
          <div className="contact-content">
            <div className="contact-info">
              <h3 className="contact-subtitle">Let's Create Something Amazing!</h3>
              <p className="contact-text">
                I'm always excited to take on new projects and collaborate with creative minds. 
                Whether you need a full-stack web application, a stunning landing page, or technical consultation, 
                I'm here to help turn your vision into reality.
              </p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon">
                    <Mail />
                  </div>
                  <div className="contact-item-content">
                    <h4>Email</h4>
                    <a href="mailto:ardaapriliansyah@gmail.com">ardaapriliansyah@gmail.com</a>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">
                    <Github />
                  </div>
                  <div className="contact-item-content">
                    <h4>GitHub</h4>
                    <a href="https://github.com/ardaapriliansyah" target="_blank" rel="noopener noreferrer">
                      @ardaapriliansyah
                    </a>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">
                    <Linkedin />
                  </div>
                  <div className="contact-item-content">
                    <h4>LinkedIn</h4>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      Connect with me
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-availability">
                <div className="status-indicator"></div>
                <span>Available for freelance projects</span>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Your Email *</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  placeholder="Tell me about your project or just say hi..."
                  rows="6"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
                <div className="char-count">
                  {formData.message.length} characters
                </div>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary btn-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>
              
              {submitStatus === 'success' && (
                <div className="submit-message success">
                  <strong>✓ Message sent successfully!</strong>
                  <p>Thank you for reaching out. I'll get back to you as soon as possible.</p>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="submit-message error">
                  <strong>✗ Oops! Something went wrong.</strong>
                  <p>Please try again or contact me directly via email.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Arda Apriliansyah. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App