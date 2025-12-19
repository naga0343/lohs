import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Smartphone, Cloud, Database, Brain, Palette, Server, Home, Car, Zap, Cpu, Shield, Wifi, Lock, Battery, Thermometer, Calculator, CreditCard, Users, FileText } from 'lucide-react';
import './Services.css';

const Services = ({ id }) => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: <Code />,
      title: "Custom Software Development",
      description: "Tailored enterprise solutions that perfectly align with your unique business requirements",
      features: ["Web Applications", "Mobile Apps", "Desktop Software", "API Development", "ERP Systems", "CRM Solutions"],
      color: "#dc2626"
    },
    {
      icon: <Calculator />,
      title: "Payroll Management System", // NEW SERVICE
      description: "Complete payroll processing and employee payment solutions for businesses of all sizes",
      features: ["Salary Processing", "Tax Calculations", "PF/ESI Compliance", "Payslip Generation", "Reimbursements", "Attendance Integration"],
      color: "#f59e0b"
    },
    {
      icon: <Cloud />,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and seamless migration services for modern businesses",
      features: ["AWS/Azure/GCP", "Cloud Migration", "DevOps", "Serverless", "Containerization", "Cloud Security"],
      color: "#f59e0b"
    },
    {
      icon: <Brain />,
      title: "AI & Machine Learning",
      description: "Intelligent automation and predictive solutions powered by cutting-edge AI",
      features: ["Predictive Analytics", "Computer Vision", "Natural Language Processing", "AI Automation", "ML Models", "Chatbots"],
      color: "#dc2626"
    },
    {
      icon: <Car />,
      title: "NEXORYD Solutions",
      description: "Comprehensive software solutions for modern automotive and mobility services",
      features: ["Fleet Management", "Ride-hailing Platforms", "Vehicle Tracking", "Smart Mobility", "IoT Integration", "Payment Gateways"],
      color: "#f59e0b"
    },
    {
      icon: <Home />,
      title: "FLH (Fully Loaded House)",
      description: "Turn every purchase into a winning chance — shop and win amazing prizes! From lucky draws to surprise gifts, rewards await every shopper. Shop more, win bigger — your luck starts here!",
      features: ["Digital E-Commerce", "Schemes", "Lucky Draw", "Earn CashBack", "Amc& Mpl", "Grocessory Kit"],
      color: "#dc2626"
    },
    {
      icon: <Database />,
      title: "Data Analytics",
      description: "Transform raw data into actionable business intelligence and insights",
      features: ["Big Data Processing", "Business Intelligence", "Data Warehousing", "Visualization Dashboards", "Predictive Analytics", "Real-time Analytics"],
      color: "#f59e0b"
    },
    {
      icon: <Smartphone />,
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications for iOS and Android",
      features: ["iOS Applications", "Android Applications", "React Native", "Flutter", "PWA Development", "App Store Optimization"],
      color: "#dc2626"
    },
    {
      icon: <Cpu />,
      title: "IoT Solutions",
      description: "Internet of Things solutions connecting physical devices to digital ecosystems",
      features: ["Device Integration", "Sensor Networks", "Real-time Monitoring", "Data Collection", "Remote Control", "Predictive Maintenance"],
      color: "#f59e0b"
    }
  ];

  const techStacks = {
    0: ['React', 'Node.js', 'Python', 'Java', '.NET', 'PostgreSQL', 'MongoDB', 'Redis'],
    1: ['Node.js', 'Python', 'React', 'PostgreSQL', 'Redis', 'AWS Lambda', 'Stripe API', 'QuickBooks API'], // NEW Tech Stack for Payroll
    2: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'Ansible'],
    3: ['TensorFlow', 'PyTorch', 'OpenCV', 'NLTK', 'Scikit-learn', 'Keras', 'Pandas', 'NumPy'],
    4: ['React Native', 'Flutter', 'Node.js', 'MongoDB', 'WebSocket', 'Map APIs', 'Payment APIs', 'Firebase'],
    5: ['Flutter', 'Python', 'Django', 'FastAPI', 'PostgreSQL', 'Azure Cloud', 'IoT Hub', 'MQTT'],
    6: ['Power BI', 'Tableau', 'Apache Spark', 'Hadoop', 'Snowflake', 'Redshift', 'Python', 'R'],
    7: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'App Store', 'Play Store', 'Azure DevOps'],
    8: ['MQTT', 'Node.js', 'Python', 'Raspberry Pi', 'Arduino', 'AWS IoT', 'Azure IoT', 'Google IoT']
  };

  // Service-specific icons for Payroll
  const getServiceIcons = (serviceIndex) => {
    switch(serviceIndex) {
      case 1: // Payroll Management
        return {
          icons: [
            { icon: <Calculator size={20} />, label: 'Calculations' },
            { icon: <CreditCard size={20} />, label: 'Payments' },
            { icon: <FileText size={20} />, label: 'Compliance' },
            { icon: <Users size={20} />, label: 'Employee Mgmt' }
          ]
        };
      case 5: // FLH
        return {
          icons: [
            { icon: <Wifi size={20} />, label: 'WiFi Control' },
            { icon: <Lock size={20} />, label: 'Security' },
            { icon: <Battery size={20} />, label: 'Energy' },
            { icon: <Thermometer size={20} />, label: 'Climate' }
          ]
        };
      case 7: // Mobile Development
        return {
          icons: [
            { icon: '📱', label: 'iOS' },
            { icon: '🤖', label: 'Android' },
            { icon: '⚛️', label: 'React' },
            { icon: '🦋', label: 'Flutter' }
          ]
        };
      default:
        return null;
    }
  };

  const payrollModules = [
    {
      title: "Employee Management",
      description: "Centralized employee database with all payroll-related information",
      features: ["Employee Profiles", "Salary Structure", "Bank Details", "Tax Information"],
      icon: "👥"
    },
    {
      title: "Attendance Integration",
      description: "Seamless integration with attendance systems for accurate payroll calculation",
      features: ["Biometric Sync", "Leave Management", "Overtime Tracking", "Shift Allowances"],
      icon: "⏰"
    },
    {
      title: "Salary Processing",
      description: "Automated salary calculation with tax deductions and compliance",
      features: ["Net Pay Calculation", "Tax Deductions", "PF/ESI Processing", "Bonus & Advances"],
      icon: "💰"
    },
    {
      title: "Payslip & Reports",
      description: "Digital payslip generation and comprehensive payroll reports",
      features: ["e-Payslips", "Tax Reports", "Compliance Reports", "Analytics Dashboard"],
      icon: "📊"
    }
  ];

  const flhSolutions = [
    {
      title: "Smart Home Mobile App",
      description: "Cross-platform Flutter application for controlling all home devices",
      tech: ["Flutter", "Dart", "Firebase", "Bluetooth/WiFi"],
      icon: "📱"
    },
    {
      title: "Backend API",
      description: "Robust Python backend with FastAPI for device communication",
      tech: ["Python", "FastAPI", "PostgreSQL", "Azure Functions"],
      icon: "⚡"
    },
    {
      title: "Admin Dashboard",
      description: "Web-based dashboard for property management and analytics",
      tech: ["Django", "React", "Chart.js", "Azure App Service"],
      icon: "📊"
    },
    {
      title: "IoT Integration",
      description: "Connectivity with smart devices and sensors",
      tech: ["MQTT", "Azure IoT Hub", "Python Scripts", "REST APIs"],
      icon: "🔗"
    }
  ];

  const mobileDevPlatforms = [
    {
      platform: "Flutter Development",
      description: "Cross-platform apps with single codebase for iOS & Android",
      features: ["Fast Development", "Beautiful UI", "Native Performance", "Hot Reload"],
      icon: "🦋"
    },
    {
      platform: "React Native",
      description: "JavaScript framework for native mobile applications",
      features: ["Code Reusability", "Large Community", "Live Updates", "Third-party Plugins"],
      icon: "⚛️"
    },
    {
      platform: "Native iOS (Swift)",
      description: "High-performance apps specifically for Apple ecosystem",
      features: ["Best Performance", "Apple Integration", "Security", "App Store Optimization"],
      icon: "🍎"
    },
    {
      platform: "Native Android (Kotlin)",
      description: "Optimized applications for Android devices",
      features: ["Material Design", "Google Services", "Wide Reach", "Play Store"],
      icon: "🤖"
    }
  ];

  return (
    <section id={id} className="services-section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive software solutions that drive innovation and business growth
          </p>
        </motion.div>

        <div className="services-container">
          {/* Service Cards */}
          <div className="service-cards">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className={`service-card ${activeService === index ? 'active' : ''}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => setActiveService(index)}
                style={{ 
                  borderLeftColor: service.color,
                  background: activeService === index 
                    ? `linear-gradient(135deg, ${service.color}15, rgba(17, 24, 39, 0.8))`
                    : 'linear-gradient(135deg, rgba(17, 24, 39, 0.8), rgba(30, 41, 59, 0.8))'
                }}
              >
                <div 
                  className="service-card-icon" 
                  style={{ 
                    background: `linear-gradient(135deg, ${service.color}, ${service.color === '#dc2626' ? '#f59e0b' : '#dc2626'})`
                  }}
                >
                  {service.icon}
                </div>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
                <motion.div 
                  className="service-arrow"
                  animate={{ x: activeService === index ? 10 : 0 }}
                  style={{ color: service.color }}
                >
                  →
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Service Details */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeService}
              className="service-details"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="details-header">
                <div 
                  className="details-icon"
                  style={{ 
                    background: `linear-gradient(135deg, ${services[activeService].color}, ${
                      services[activeService].color === '#dc2626' ? '#f59e0b' : '#dc2626'
                    })`
                  }}
                >
                  {services[activeService].icon}
                </div>
                <div>
                  <h3>{services[activeService].title}</h3>
                  <p className="details-description">
                    {services[activeService].description}
                  </p>
                </div>
              </div>

              {/* Specialized Section for Payroll Management */}
              {activeService === 1 && (
                <div className="specialized-section">
                  <h4>Payroll Management Modules</h4>
                  <div className="modules-grid">
                    {payrollModules.map((module, index) => (
                      <motion.div 
                        key={index}
                        className="module-card"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                      >
                        <div className="module-icon">{module.icon}</div>
                        <h5>{module.title}</h5>
                        <p>{module.description}</p>
                        <div className="module-features">
                          {module.features.map((feature, i) => (
                            <span key={i} className="feature-tag">{feature}</span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Specialized Section for FLH */}
              {activeService === 5 && (
                <div className="specialized-section">
                  <h4>FLH Solution Architecture</h4>
                  <div className="solution-architecture">
                    {flhSolutions.map((solution, index) => (
                      <motion.div 
                        key={index}
                        className="solution-item"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="solution-icon">{solution.icon}</div>
                        <div className="solution-content">
                          <h5>{solution.title}</h5>
                          <p>{solution.description}</p>
                          <div className="solution-tech">
                            {solution.tech.map((tech, i) => (
                              <span key={i} className="tech-badge">{tech}</span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Specialized Section for Mobile Development */}
              {activeService === 7 && (
                <div className="specialized-section">
                  <h4>Mobile Development Platforms</h4>
                  <div className="platforms-grid">
                    {mobileDevPlatforms.map((platform, index) => (
                      <motion.div 
                        key={index}
                        className="platform-card"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                      >
                        <div className="platform-icon">{platform.icon}</div>
                        <h5>{platform.platform}</h5>
                        <p>{platform.description}</p>
                        <div className="platform-features">
                          {platform.features.map((feature, i) => (
                            <span key={i} className="feature-tag">{feature}</span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              <div className="features-section">
                <h4>Key Features</h4>
                <div className="features-grid">
                  {services[activeService].features.map((feature, index) => (
                    <motion.div 
                      key={index}
                      className="feature-item"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div 
                        className="feature-icon"
                        style={{ 
                          background: `linear-gradient(135deg, ${services[activeService].color}, ${
                            services[activeService].color === '#dc2626' ? '#f59e0b' : '#dc2626'
                          })`
                        }}
                      >
                        <Zap size={20} />
                      </div>
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Service-specific icons */}
              {getServiceIcons(activeService) && (
                <div className="service-icons-section">
                  <h4>Core Capabilities</h4>
                  <div className="service-icons-grid">
                    {getServiceIcons(activeService).icons.map((item, index) => (
                      <motion.div 
                        key={index}
                        className="service-icon-item"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <div className="service-icon-display">
                          {item.icon}
                        </div>
                        <span>{item.label}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              <div className="benefits-section">
                <h4>Benefits</h4>
                <div className="benefits-grid">
                  {getBenefits(activeService).map((benefit, index) => (
                    <motion.div 
                      key={index}
                      className="benefit-item"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <div className="benefit-check">✓</div>
                      <span>{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="tech-stack">
                <h4>Technologies We Use</h4>
                <div className="tech-tags">
                  {techStacks[activeService].map((tech, index) => (
                    <motion.span 
                      key={tech}
                      className="tech-tag"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      whileHover={{ scale: 1.1 }}
                      style={{ 
                        background: `linear-gradient(135deg, ${services[activeService].color}30, ${services[activeService].color}10)`,
                        border: `1px solid ${services[activeService].color}30`
                      }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              <motion.button 
                className="btn"
                style={{ 
                  background: `linear-gradient(135deg, ${services[activeService].color}, ${
                    services[activeService].color === '#dc2626' ? '#f59e0b' : '#dc2626'
                  })`
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Get This Service</span>
                <Zap size={18} />
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Service Highlights */}
        <motion.div 
          className="service-highlights"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3>Why Choose Our Services?</h3>
          <div className="highlights-grid">
            <div className="highlight-item">
              <div className="highlight-icon">🎯</div>
              <h4>Tailored Solutions</h4>
              <p>Customized approaches for your specific business needs</p>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">⚡</div>
              <h4>Rapid Development</h4>
              <p>Fast delivery without compromising on quality</p>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">🛡️</div>
              <h4>Enterprise Security</h4>
              <p>Top-tier security measures for all our solutions</p>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">🔄</div>
              <h4>Continuous Support</h4>
              <p>Ongoing maintenance and support services</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Helper function to get benefits for each service
const getBenefits = (index) => {
  const benefits = {
    0: [
      "Increase operational efficiency",
      "Streamline business processes",
      "Reduce manual work",
      "Improve customer experience",
      "Scale with your growth",
      "Competitive advantage"
    ],
    1: [ // NEW: Payroll Management Benefits
      "95% Reduction in payroll processing time",
      "100% Compliance with tax regulations",
      "Automated salary calculations",
      "Real-time payroll analytics",
      "Secure employee data management",
      "Seamless bank integration for payments"
    ],
    2: [
      "Reduce infrastructure costs",
      "Improve scalability",
      "Enhance security",
      "Increase reliability",
      "Flexible resource allocation",
      "Disaster recovery"
    ],
    3: [
      "Automate repetitive tasks",
      "Gain predictive insights",
      "Improve decision making",
      "Enhance customer experience",
      "Reduce operational costs",
      "Innovate faster"
    ],
    4: [
      "Optimize fleet operations",
      "Improve passenger safety",
      "Reduce operational costs",
      "Enhance user experience",
      "Real-time tracking",
      "Increase revenue streams"
    ],
    5: [
      "Fast & Easy Ordering",
      "Guaranteed Cashbacks & Rewards",
      "Multiple Wallets for Smart Savings",
      "Secure Online Payments",
      "Real-Time Order Tracking",
      "Dedicated Customer Support"
    ],
    6: [
      "Data-driven decisions",
      "Identify opportunities",
      "Improve efficiency",
      "Customer insights",
      "Predict trends",
      "Competitive analysis"
    ],
    7: [
      "Single codebase for iOS & Android (Flutter)",
      "Faster development cycle",
      "Native-like performance",
      "Easy maintenance and updates",
      "Cost-effective solution",
      "Quick deployment to app stores"
    ],
    8: [
      "Real-time monitoring",
      "Automated processes",
      "Energy efficiency",
      "Predictive maintenance",
      "Remote control",
      "Data collection"
    ]
  };
  
  return benefits[index] || benefits[0];
};

export default Services;