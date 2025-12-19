import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Award, Globe, Rocket, Brain, Zap, Heart } from 'lucide-react';
import './About.css';

const About = ({ id }) => {
  const values = [
    { 
      icon: <Rocket />, 
      title: "Innovation First", 
      desc: "Pioneering next-gen solutions with cutting-edge technology and fresh perspectives" 
    },
    { 
      icon: <Users />, 
      title: "Collaborative Spirit", 
      desc: "Building stronger together with clients, partners, and our dynamic team" 
    },
    { 
      icon: <Award />, 
      title: "Excellence Always", 
      desc: "Delivering premium quality that exceeds expectations in every project" 
    },
    { 
      icon: <Globe />, 
      title: "Global Vision", 
      desc: "Creating solutions with worldwide impact and scalable potential" 
    },
    { 
      icon: <Brain />, 
      title: "AI-Driven", 
      desc: "Leveraging artificial intelligence to solve complex business challenges" 
    },
    { 
      icon: <Heart />, 
      title: "Client-Centric", 
      desc: "Putting our clients' success at the heart of everything we do" 
    }
  ];

  const milestones = [
    { 
      year: "2025", 
      title: "LOHS Born", 
      desc: "Founded with a vision to revolutionize software solutions" 
    },
    { 
      year: "Q1 2025", 
      title: "First Innovation Lab", 
      desc: "Established our AI research and development center" 
    },
    { 
      year: "Q2 2025", 
      title: "Breakthrough Projects", 
      desc: "Successfully delivered 25+ transformative projects" 
    },
    { 
      year: "2026", 
      title: "Global Expansion", 
      desc: "Expanding our reach to international markets" 
    },
    { 
      year: "Future", 
      title: "Industry Leadership", 
      desc: "Shaping the future of enterprise software solutions" 
    }
  ];

  return (
    <section id={id} className="about-section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About LOHS</h2>
          <p className="section-subtitle">
            We're not just building software - we're engineering the future of business transformation
          </p>
        </motion.div>

        <div className="about-content">
          {/* Story */}
          <motion.div 
            className="story-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="story-header">
              <h3>Our Visionary Beginning</h3>
              <div className="story-line"></div>
            </div>
            <p>
              Founded in 2025, LOHS Software Solutions emerged from a bold vision: 
              to redefine how businesses leverage technology in the AI-first era. 
              We recognized that traditional software approaches were no longer sufficient 
              for the dynamic challenges of modern enterprises.
            </p>
            <p>
              Our founding team, comprising industry veterans and fresh talent, 
              combined decades of enterprise experience with cutting-edge technical expertise. 
              This unique blend allows us to understand complex business problems while 
              implementing innovative, future-proof solutions.
            </p>
            <p>
              We're building more than just software - we're creating intelligent ecosystems 
              that adapt, learn, and grow with your business. Our mission is to democratize 
              advanced technology, making powerful AI and automation accessible to businesses 
              of all sizes.
            </p>
            
            <div className="story-stats">
              <div className="stat">
                <h4>2025</h4>
                <p>Year Founded</p>
              </div>
              <div className="stat">
                <h4>25+</h4>
                <p>Transformative Projects</p>
              </div>
              <div className="stat">
                <h4>50+</h4>
                <p>Industry Experts</p>
              </div>
              <div className="stat">
                <h4>100%</h4>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </motion.div>

          {/* Mission & Vision */}
          <div className="mission-vision-grid">
            <motion.div 
              className="mission-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="mission-icon">
                <Target />
              </div>
              <h3>Our Mission</h3>
              <p>
                To empower businesses with intelligent, scalable software solutions that 
                drive growth, enhance efficiency, and create sustainable competitive advantages 
                in the digital age.
              </p>
            </motion.div>

            <motion.div 
              className="vision-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="vision-icon">
                <Zap />
              </div>
              <h3>Our Vision</h3>
              <p>
                To become the leading catalyst for digital transformation globally, 
                recognized for our innovative approach, exceptional quality, and 
                transformative impact on businesses across industries.
              </p>
            </motion.div>
          </div>

          {/* Values */}
          <div className="values-section">
            <motion.h3 
              className="values-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Our Core Values
            </motion.h3>
            <div className="values-grid">
              {values.map((value, index) => (
                <motion.div 
                  key={value.title}
                  className="value-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <div className="value-icon">
                    {value.icon}
                  </div>
                  <h4>{value.title}</h4>
                  <p>{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Our Approach */}
          <motion.div 
            className="approach-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Our Unique Approach</h3>
            <div className="approach-content">
              <div className="approach-item">
                <div className="approach-number">01</div>
                <div className="approach-text">
                  <h4>Discovery & Strategy</h4>
                  <p>Deep dive into your business challenges and goals to craft a tailored digital strategy.</p>
                </div>
              </div>
              <div className="approach-item">
                <div className="approach-number">02</div>
                <div className="approach-text">
                  <h4>AI-Powered Solutions</h4>
                  <p>Leverage cutting-edge AI and machine learning to create intelligent, adaptive systems.</p>
                </div>
              </div>
              <div className="approach-item">
                <div className="approach-number">03</div>
                <div className="approach-text">
                  <h4>Agile Development</h4>
                  <p>Iterative development with continuous feedback and rapid deployment cycles.</p>
                </div>
              </div>
              <div className="approach-item">
                <div className="approach-number">04</div>
                <div className="approach-text">
                  <h4>Continuous Innovation</h4>
                  <p>Ongoing optimization and innovation to keep your solutions ahead of the curve.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Milestones Timeline */}
          <div className="timeline-section">
            <h3>Our Journey Ahead</h3>
            <div className="timeline">
              {milestones.map((milestone, index) => (
                <motion.div 
                  key={index}
                  className="timeline-item"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="timeline-year">{milestone.year}</div>
                  <div className="timeline-content">
                    <h4>{milestone.title}</h4>
                    <p>{milestone.desc}</p>
                  </div>
                  <div className="timeline-dot"></div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <motion.div 
            className="why-choose-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Why Choose LOHS?</h3>
            <div className="why-grid">
              <div className="why-item">
                <div className="why-icon">🚀</div>
                <h4>Future-First Thinking</h4>
                <p>We build solutions not just for today, but for the challenges and opportunities of tomorrow.</p>
              </div>
              <div className="why-item">
                <div className="why-icon">🎯</div>
                <h4>Tailored Solutions</h4>
                <p>No cookie-cutter approaches - every solution is customized to your unique business needs.</p>
              </div>
              <div className="why-item">
                <div className="why-icon">⚡</div>
                <h4>Rapid Deployment</h4>
                <p>Fast-track your digital transformation with our agile development methodology.</p>
              </div>
              <div className="why-item">
                <div className="why-icon">🛡️</div>
                <h4>Enterprise-Grade Security</h4>
                <p>State-of-the-art security measures protecting your data and intellectual property.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;