import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useState, useEffect } from 'react';
import './Home.css';

const Home = () => {
  const { currentUser } = useAuth();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Stats data
  const stats = [
    { number: '50K+', label: 'Active Learners' },
    { number: '500+', label: 'Expert Instructors' },
    { number: '10K+', label: 'Career Transitions' },
    { number: '98%', label: 'Satisfaction Rate' }
  ];

  // Features data
  const features = [
    {
      icon: '🚀',
      title: 'Project-Based Learning',
      description: 'Build real-world projects that showcase your skills to employers.'
    },
    {
      icon: '👨‍💼',
      title: 'Career Support',
      description: '1-on-1 career coaching, resume reviews, and interview preparation.'
    },
    {
      icon: '🤝',
      title: 'Community Driven',
      description: 'Join a global community of learners and industry professionals.'
    },
    {
      icon: '📱',
      title: 'Learn Anywhere',
      description: 'Mobile-friendly platform that adapts to your learning style.'
    }
  ];

  return (
    <div className="home-container">
      {/* ANIMATED BACKGROUND ELEMENTS */}
      <div className="animated-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>

      {/* HERO SECTION */}
      <section className={`hero-section ${isVisible ? 'visible' : ''}`}>
        <div className="hero-background">
          <div className="hero-glow"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-badge">
            <span>🚀 #1 Rated Learning Platform 2024</span>
          </div>
          <h1 className="hero-title">
            <span className="title-gradient">Learn Without</span>
            <span className="title-accent"> Limits</span>
          </h1>
          <p className="hero-subtitle">
            Start, switch, or advance your career with courses, certificates, and degrees 
            from world-class universities and companies.
          </p>
          
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="hero-actions">
            {currentUser ? (
              <Link to="/dashboard" className="cta-button primary">
                <span>Continue Learning</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            ) : (
              <div className="button-group">
                <Link to="/register" className="cta-button primary">
                  <span>Start Learning Free</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
                <Link to="/courses" className="cta-button secondary">
                  Browse Courses
                </Link>
              </div>
            )}
          </div>

          <div className="trust-badges">
            <div className="trust-label">Trusted by teams at</div>
            <div className="company-logos">
              <div className="company-logo">Google</div>
              <div className="company-logo">Microsoft</div>
              <div className="company-logo">Apple</div>
              <div className="company-logo">Amazon</div>
              <div className="company-logo">Meta</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card main-card">
            <div className="card-header">
              <div className="card-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <div className="card-content">
              <div className="code-line"></div>
              <div className="code-line short"></div>
              <div className="code-line medium"></div>
            </div>
          </div>
          
          <div className="floating-elements">
            <div className="floating-element element-1">
              <div className="tech-icon">⚡</div>
              <span>Fast Learning</span>
            </div>
            <div className="floating-element element-2">
              <div className="tech-icon">🎯</div>
              <span>Job Ready</span>
            </div>
            <div className="floating-element element-3">
              <div className="tech-icon">💼</div>
              <span>Career Growth</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Learn With Us?</h2>
            <p>Experience the future of education with cutting-edge features designed for your success</p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="feature-hover"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR COURSES SECTION */}
      <section className="courses-section">
        <div className="container">
          <div className="section-header">
            <h2>Most Popular Courses</h2>
            <p>Hands-on courses taught by industry experts from top tech companies</p>
          </div>
          
          <div className="courses-grid">
            <div className="course-card">
              <div className="course-badge">BESTSELLER</div>
              <div className="course-image">
                <img 
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80" 
                  alt="Full-Stack Development"
                />
                <div className="course-overlay">
                  <div className="course-level">BEGINNER TO ADVANCED</div>
                  <div className="course-duration">6 Months • 40 Projects</div>
                </div>
              </div>
              <div className="course-content">
                <h3>Full-Stack Web Development</h3>
                <p>Master React, Node.js, and modern full-stack development with real-world projects</p>
                <div className="course-meta">
                  <div className="course-rating">
                    <span className="stars">★★★★★</span>
                    <span>4.9 (2,450 reviews)</span>
                  </div>
                  <div className="course-price">
                    <span className="current-price">$89.99</span>
                    <span className="original-price">$199.99</span>
                  </div>
                </div>
                <div className="course-tags">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>MongoDB</span>
                </div>
              </div>
            </div>

            <div className="course-card">
              <div className="course-badge hot">HOT</div>
              <div className="course-image">
                <img 
                  src="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=600&q=80" 
                  alt="Data Science"
                />
                <div className="course-overlay">
                  <div className="course-level">INTERMEDIATE</div>
                  <div className="course-duration">4 Months • 25 Projects</div>
                </div>
              </div>
              <div className="course-content">
                <h3>Data Science & Machine Learning</h3>
                <p>Python, TensorFlow, and data analysis for AI and machine learning careers</p>
                <div className="course-meta">
                  <div className="course-rating">
                    <span className="stars">★★★★★</span>
                    <span>4.8 (1,890 reviews)</span>
                  </div>
                  <div className="course-price">
                    <span className="current-price">$94.99</span>
                    <span className="original-price">$219.99</span>
                  </div>
                </div>
                <div className="course-tags">
                  <span>Python</span>
                  <span>AI/ML</span>
                  <span>TensorFlow</span>
                </div>
              </div>
            </div>

            <div className="course-card">
              <div className="course-badge new">NEW</div>
              <div className="course-image">
                <img 
                  src="https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=600&q=80" 
                  alt="UI/UX Design"
                />
                <div className="course-overlay">
                  <div className="course-level">BEGINNER FRIENDLY</div>
                  <div className="course-duration">3 Months • 15 Projects</div>
                </div>
              </div>
              <div className="course-content">
                <h3>UI/UX Design Masterclass</h3>
                <p>Design beautiful, user-friendly interfaces with Figma and modern design principles</p>
                <div className="course-meta">
                  <div className="course-rating">
                    <span className="stars">★★★★☆</span>
                    <span>4.7 (1,230 reviews)</span>
                  </div>
                  <div className="course-price">
                    <span className="current-price">$79.99</span>
                    <span className="original-price">$179.99</span>
                  </div>
                </div>
                <div className="course-tags">
                  <span>Figma</span>
                  <span>Design</span>
                  <span>Prototyping</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="section-cta">
            <Link to="/courses" className="cta-button outline">
              View All Courses
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>Success Stories</h2>
            <p>Join thousands of learners who transformed their careers</p>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="quote-icon">"</div>
                <p>This platform completely changed my career trajectory. I went from retail to a $95k tech job in 6 months!</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=100&q=80" alt="Sarah" />
                </div>
                <div className="author-info">
                  <h4>Sarah Johnson</h4>
                  <p>Software Engineer @ Google</p>
                  <div className="author-course">Full-Stack Development</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="quote-icon">"</div>
                <p>The hands-on projects and career support gave me the confidence to ace my interviews and land multiple offers.</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80" alt="James" />
                </div>
                <div className="author-info">
                  <h4>James Rodriguez</h4>
                  <p>Data Scientist @ Microsoft</p>
                  <div className="author-course">Data Science & AI</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="quote-icon">"</div>
                <p>As a complete beginner, I was nervous about coding. The community and mentors made learning accessible and fun!</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80" alt="Anita" />
                </div>
                <div className="author-info">
                  <h4>Anita Lee</h4>
                  <p>UX Designer @ Spotify</p>
                  <div className="author-course">UI/UX Design</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="final-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Start Your Journey Today</h2>
            <p>Join over 50,000 learners who have transformed their careers with our platform</p>
            <div className="cta-features">
              <div className="cta-feature">
                <span>✅</span>
                <span>7-day free trial</span>
              </div>
              <div className="cta-feature">
                <span>✅</span>
                <span>Cancel anytime</span>
              </div>
              <div className="cta-feature">
                <span>✅</span>
                <span>Certificate included</span>
              </div>
            </div>
            <div className="cta-actions">
              <Link to="/register" className="cta-button primary large">
                Start Learning Free
              </Link>
              <Link to="/courses" className="cta-button secondary large">
                Browse Courses
              </Link>
            </div>
            <div className="cta-note">
              No credit card required • Free for 7 days
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;