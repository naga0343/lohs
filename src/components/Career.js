import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, DollarSign, MapPin, Clock, GraduationCap, Users, TrendingUp, Award, ExternalLink, X } from 'lucide-react';
import './Career.css';

const Career = ({ id }) => {
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplication, setShowApplication] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    resume: null,
    coverLetter: ''
  });

  const jobOpenings = [
    {
      id: 1,
      title: "Senior React Developer",
      department: "Engineering",
      type: "Full-time",
      location: "Remote",
      salary: "$90,000 - $120,000",
      experience: "5+ years",
      description: "Join our frontend team to build amazing user interfaces.",
      requirements: [
        "5+ years React experience",
        "TypeScript proficiency",
        "State management expertise",
        "Testing experience"
      ]
    },
    {
      id: 2,
      title: "DevOps Engineer",
      department: "Operations",
      type: "Full-time",
      location: "Hybrid",
      salary: "$100,000 - $130,000",
      experience: "4+ years",
      description: "Manage our cloud infrastructure and CI/CD pipelines.",
      requirements: [
        "AWS/Azure/GCP experience",
        "Docker & Kubernetes",
        "CI/CD tools",
        "Infrastructure as Code"
      ]
    },
    {
      id: 3,
      title: "UX/UI Designer",
      department: "Design",
      type: "Full-time",
      location: "Remote",
      salary: "$80,000 - $110,000",
      experience: "3+ years",
      description: "Create beautiful and functional user experiences.",
      requirements: [
        "Figma/Sketch proficiency",
        "User research experience",
        "Prototyping skills",
        "Design systems"
      ]
    },
    {
      id: 4,
      title: "Product Manager",
      department: "Product",
      type: "Full-time",
      location: "On-site",
      salary: "$110,000 - $140,000",
      experience: "6+ years",
      description: "Lead product strategy and development.",
      requirements: [
        "Product lifecycle management",
        "Agile methodology",
        "Market research",
        "Team leadership"
      ]
    }
  ];

  const benefits = [
    { icon: <DollarSign />, title: "Competitive Salary", desc: "Industry-leading compensation" },
    { icon: <Clock />, title: "Flexible Hours", desc: "Work when you're most productive" },
    { icon: <GraduationCap />, title: "Learning Budget", desc: "$2,000/year for courses" },
    { icon: <Users />, title: "Team Events", desc: "Regular team building activities" },
    { icon: <TrendingUp />, title: "Career Growth", desc: "Clear promotion pathways" },
    { icon: <Award />, title: "Recognition", desc: "Regular awards and bonuses" }
  ];

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowApplication(true);
    setFormData(prev => ({ ...prev, position: job.title }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    alert('Application submitted successfully!');
    setShowApplication(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      position: '',
      resume: null,
      coverLetter: ''
    });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, resume: e.target.files[0] });
  };

  return (
    <section id={id} className="career-section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Join Our Team</h2>
          <p className="section-subtitle">
            Build the future with us. We're looking for passionate innovators.
          </p>
        </motion.div>

        <div className="career-content">
          {/* Benefits Section */}
          <motion.div 
            className="benefits-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Why Work With Us?</h3>
            <div className="benefits-grid">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={benefit.title}
                  className="benefit-card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <div className="benefit-icon">
                    {benefit.icon}
                  </div>
                  <h4>{benefit.title}</h4>
                  <p>{benefit.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Job Openings */}
          <div className="jobs-section">
            <h3>Current Openings</h3>
            <div className="jobs-grid">
              {jobOpenings.map((job, index) => (
                <motion.div 
                  key={job.id}
                  className="job-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="job-header">
                    <h4>{job.title}</h4>
                    <span className="job-department">{job.department}</span>
                  </div>
                  
                  <div className="job-meta">
                    <div className="meta-item">
                      <Briefcase size={18} />
                      <span>{job.type}</span>
                    </div>
                    <div className="meta-item">
                      <MapPin size={18} />
                      <span>{job.location}</span>
                    </div>
                    <div className="meta-item">
                      <DollarSign size={18} />
                      <span>{job.salary}</span>
                    </div>
                    <div className="meta-item">
                      <Clock size={18} />
                      <span>{job.experience}</span>
                    </div>
                  </div>

                  <p className="job-description">{job.description}</p>

                  <div className="job-requirements">
                    <h5>Requirements:</h5>
                    <ul>
                      {job.requirements.slice(0, 3).map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>

                  <motion.button 
                    className="btn apply-btn"
                    onClick={() => handleApply(job)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Apply Now
                    <ExternalLink size={18} />
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {showApplication && selectedJob && (
          <motion.div 
            className="application-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowApplication(false)}
          >
            <motion.div 
              className="application-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h3>Apply for {selectedJob.title}</h3>
                <button 
                  className="close-btn"
                  onClick={() => setShowApplication(false)}
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="application-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="position">Position *</label>
                  <input
                    type="text"
                    id="position"
                    value={formData.position}
                    readOnly
                    className="read-only"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="resume">Resume/CV *</label>
                  <input
                    type="file"
                    id="resume"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="coverLetter">Cover Letter</label>
                  <textarea
                    id="coverLetter"
                    rows="4"
                    value={formData.coverLetter}
                    onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                    placeholder="Tell us why you're interested in this position..."
                  />
                </div>

                <motion.button 
                  type="submit"
                  className="btn submit-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Submit Application
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Career;