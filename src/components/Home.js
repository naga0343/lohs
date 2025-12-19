import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code2, Sparkles, ArrowRight, Cpu, Shield, Zap, Eye, Code, Brain, Rocket, Users, Server, Globe, Database, Cloud, Terminal, Wifi, Shield as ShieldIcon, Lock, Cpu as CpuIcon, Zap as ZapIcon } from 'lucide-react';
import './Home.css';

const Home = ({ id }) => {
  const [activeNodes, setActiveNodes] = useState([]);
  const [connections, setConnections] = useState([]);
  const [pulse, setPulse] = useState(false);

  // Generate connections between nodes
  useEffect(() => {
    const nodes = Array.from({ length: 15 }, (_, i) => i);
    const active = nodes.slice(0, Math.floor(Math.random() * 5) + 3);
    setActiveNodes(active);

    // Create connections
    const conns = [];
    active.forEach((node, i) => {
      if (i < active.length - 1) {
        conns.push({
          from: node,
          to: active[i + 1],
          delay: i * 0.2,
          color: getConnectionColor(i)
        });
      }
    });
    setConnections(conns);

    // Pulse animation every 3 seconds
    const interval = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 500);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getConnectionColor = (index) => {
    const colors = [
      '#667eea', // Blue
      '#f093fb', // Pink
      '#4facfe', // Light Blue
      '#43e97b', // Green
      '#f5576c', // Red
    ];
    return colors[index % colors.length];
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  const techNodes = [
    {
      id: 1,
      icon: <Cpu size={28} />,
      label: "AI Engine",
      position: { x: 20, y: 20 },
      color: "#667eea",
      pulseDelay: 0
    },
    {
      id: 2,
      icon: <Database size={28} />,
      label: "Database",
      position: { x: 80, y: 60 },
      color: "#f093fb",
      pulseDelay: 0.5
    },
    {
      id: 3,
      icon: <Server size={28} />,
      label: "Cloud Server",
      position: { x: 40, y: 120 },
      color: "#4facfe",
      pulseDelay: 1
    },
    {
      id: 4,
      icon: <Globe size={28} />,
      label: "Web Services",
      position: { x: 120, y: 40 },
      color: "#43e97b",
      pulseDelay: 1.5
    },
    {
      id: 5,
      icon: <Terminal size={28} />,
      label: "Backend",
      position: { x: 100, y: 100 },
      color: "#f5576c",
      pulseDelay: 2
    },
    {
      id: 6,
      icon: <Code2 size={28} />,
      label: "Frontend",
      position: { x: 160, y: 80 },
      color: "#ff6b6b",
      pulseDelay: 2.5
    },
    {
      id: 7,
      icon: <Shield size={28} />,
      label: "Security",
      position: { x: 60, y: 180 },
      color: "#845ec2",
      pulseDelay: 3
    },
    {
      id: 8,
      icon: <Zap size={28} />,
      label: "Performance",
      position: { x: 140, y: 160 },
      color: "#00c9a7",
      pulseDelay: 3.5
    }
  ];

  const dataFlows = [
    { path: "M20,20 Q50,30 80,60", delay: 0 },
    { path: "M80,60 Q70,90 40,120", delay: 0.3 },
    { path: "M40,120 Q80,140 120,40", delay: 0.6 },
    { path: "M120,40 Q140,70 100,100", delay: 0.9 },
    { path: "M100,100 Q130,120 160,80", delay: 1.2 },
    { path: "M20,20 Q90,100 140,160", delay: 1.5 },
    { path: "M60,180 Q100,170 140,160", delay: 1.8 }
  ];

  return (
    <section id={id} className="home-section">
      <div className="container">
        <div className="home-content">
          {/* Left Column - Text Content */}
          <motion.div 
            className="home-text"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="tag"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles size={20} />
              {/* <span>Innovating Since 2024</span> */}
            </motion.div>

            <motion.h1 variants={itemVariants} className="home-title">
              Transforming Ideas Into
              <span className="gradient-text"> Digital Excellence</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="home-description">
              LOHS Software Solutions delivers cutting-edge software development, 
              AI solutions, and digital transformation services that propel your 
              business into the future.
            </motion.p>

            <motion.div variants={itemVariants} className="home-buttons">
              <motion.button 
                className="btn primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Project
                <ArrowRight size={20} />
              </motion.button>
              <motion.button 
                className="btn secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Services
              </motion.button>
            </motion.div>

            <motion.div variants={itemVariants} className="stats">
              <div className="stat-item">
                <h3>100+</h3>
                <p>Projects Delivered</p>
              </div>
              <div className="stat-item">
                <h3>50+</h3>
                <p>Happy Clients</p>
              </div>
              <div className="stat-item">
                <h3>24/7</h3>
                <p>Support</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Animated Tech Visualization */}
          <motion.div 
            className="tech-visualization"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="tech-visualization-container">
              {/* Animated Background Grid */}
              <div className="animated-grid">
                {Array.from({ length: 16 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="grid-cell"
                    animate={{
                      backgroundColor: [
                        "rgba(255,255,255,0.02)",
                        "rgba(102, 126, 234, 0.1)",
                        "rgba(255,255,255,0.02)"
                      ]
                    }}
                    transition={{
                      duration: 2,
                      delay: i * 0.1,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  />
                ))}
              </div>

              {/* Data Flow Lines */}
              <svg className="data-flow-svg" width="100%" height="100%">
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#667eea" />
                    <stop offset="100%" stopColor="#764ba2" />
                  </linearGradient>
                  <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f093fb" />
                    <stop offset="100%" stopColor="#f5576c" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                
                {dataFlows.map((flow, index) => (
                  <motion.path
                    key={index}
                    d={flow.path}
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="2"
                    strokeDasharray="10,5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ 
                      pathLength: 1, 
                      opacity: 0.7,
                      strokeDashoffset: [0, 20]
                    }}
                    transition={{
                      pathLength: { 
                        duration: 2, 
                        delay: flow.delay, 
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "linear" 
                      },
                      strokeDashoffset: {
                        duration: 1,
                        delay: flow.delay,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "linear"
                      },
                      opacity: { duration: 0.5, delay: flow.delay }
                    }}
                  />
                ))}
              </svg>

              {/* Tech Nodes */}
              {techNodes.map((node, index) => (
                <motion.div
                  key={node.id}
                  className="tech-node"
                  style={{
                    left: `${node.position.x}px`,
                    top: `${node.position.y}px`,
                    background: `linear-gradient(135deg, ${node.color} 0%, ${node.color}40 100%)`,
                    borderColor: node.color
                  }}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ 
                    scale: 1, 
                    rotate: 0,
                    boxShadow: pulse ? 
                      `0 0 30px ${node.color}, 0 0 60px ${node.color}40` : 
                      `0 0 15px ${node.color}20`
                  }}
                  transition={{
                    scale: { duration: 0.5, delay: index * 0.1 },
                    rotate: { duration: 0.8, delay: index * 0.1 },
                    boxShadow: { duration: 0.3 }
                  }}
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 360,
                    boxShadow: `0 0 40px ${node.color}, 0 0 80px ${node.color}80`
                  }}
                >
                  <div className="node-icon">
                    {node.icon}
                  </div>
                  <div className="node-label">
                    {node.label}
                  </div>
                  <motion.div 
                    className="node-pulse"
                    style={{ borderColor: node.color }}
                    animate={{
                      scale: [1, 2],
                      opacity: [0.5, 0]
                    }}
                    transition={{
                      duration: 2,
                      delay: node.pulseDelay,
                      repeat: Infinity,
                      repeatType: "loop"
                    }}
                  />
                </motion.div>
              ))}

              {/* Central Hub */}
              <motion.div 
                className="central-hub"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 360],
                  boxShadow: [
                    "0 0 40px rgba(102, 126, 234, 0.5)",
                    "0 0 80px rgba(102, 126, 234, 0.8)",
                    "0 0 40px rgba(102, 126, 234, 0.5)"
                  ]
                }}
                transition={{
                  scale: { duration: 3, repeat: Infinity, repeatType: "reverse" },
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  boxShadow: { duration: 3, repeat: Infinity, repeatType: "reverse" }
                }}
                whileHover={{ scale: 1.2 }}
              >
                <div className="hub-inner">
                  <div className="hub-logo">
                    <Code2 size={40} />
                  </div>
                  <div className="hub-text">
                    LOHS
                    {/* <span>SOFTWARE Solutions</span> */}
                  </div>
                </div>
                <motion.div 
                  className="hub-ring ring1"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "loop"
                  }}
                />
                <motion.div 
                  className="hub-ring ring2"
                  animate={{
                    scale: [1, 1.8, 1],
                    opacity: [0.3, 0, 0.3]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatType: "loop",
                    delay: 0.5
                  }}
                />
              </motion.div>

              {/* Floating Data Points */}
              {Array.from({ length: 12 }).map((_, index) => (
                <motion.div
                  key={index}
                  className="data-point"
                  style={{
                    left: `${Math.random() * 200}px`,
                    top: `${Math.random() * 200}px`,
                    background: getConnectionColor(index)
                  }}
                  animate={{
                    x: [0, Math.random() * 40 - 20],
                    y: [0, Math.random() * 40 - 20],
                    scale: [0.5, 1, 0.5],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 3,
                    delay: index * 0.2,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut"
                  }}
                />
              ))}

              {/* Active Connections Indicator */}
              <motion.div 
                className="connections-indicator"
                animate={{
                  background: [
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                    "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                  ]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "loop"
                }}
              >
                <div className="indicator-content">
                  <div className="indicator-icon">
                    <Wifi size={24} />
                  </div>
                  <div className="indicator-text">
                    <span>Active</span>
                    <span>Connections</span>
                  </div>
                  <motion.div 
                    className="indicator-value"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    8
                  </motion.div>
                </div>
              </motion.div>

              {/* Security Shield */}
              <motion.div 
                className="security-shield"
                animate={{
                  rotateY: [0, 360],
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  rotateY: { duration: 8, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity, repeatType: "reverse" }
                }}
              >
                <ShieldIcon size={32} />
              </motion.div>

              {/* Performance Meter */}
              <div className="performance-meter">
                <div className="meter-label">
                  <ZapIcon size={16} />
                  <span>Performance</span>
                </div>
                <div className="meter-bar">
                  <motion.div 
                    className="meter-fill"
                    initial={{ width: 0 }}
                    animate={{ width: "92%" }}
                    transition={{ duration: 2, delay: 1 }}
                    style={{
                      background: "linear-gradient(90deg, #00c9a7, #92fe9d)"
                    }}
                  />
                </div>
                <motion.div 
                  className="meter-value"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                >
                  92%
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="bg-elements">
        <motion.div 
          className="bg-circle circle1"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div 
          className="bg-circle circle2"
          animate={{
            x: [0, -80, 0],
            y: [0, -60, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>
    </section>
  );
};

export default Home;