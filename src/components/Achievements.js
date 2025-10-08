import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaCertificate, FaGraduationCap } from 'react-icons/fa';
import './Achievements.css';

const Achievements = () => {
  const achievements = [
    {
      id: 1,
      title: "Idea Shortlisted by MSME",
      description: "Developed 'Smart Drainage System', selected for final Screening by MSME",
      type: "Innovation Award",
      year: "2024",
      icon: <FaTrophy />,
      color: "#ff6b6b"
    },
    {
      id: 2,
      title: "2nd Prize - Innovation Day",
      description: "Nandha Engineering College",
      type: "Competition",
      year: "2025",
      icon: <FaTrophy />,
      color: "#4ecdc4"
    },
    {
      id: 3,
      title: "IIT Madras Hackathon",
      description: "Participated in prestigious hackathon at IIT Madras",
      type: "Hackathon",
      year: "2024",
      icon: <FaTrophy />,
      color: "#ff9ff3"
    }
  ];

  const certifications = [
    {
      id: 1,
      title: "Python Basics Certification",
      issuer: "Digilabs",
      year: "2024",
      icon: <FaCertificate />,
      color: "#54a0ff"
    },
    {
      id: 2,
      title: "Artificial Intelligence Primer Certification",
      issuer: "Infosys Springboard",
      year: "2024",
      icon: <FaCertificate />,
      color: "#ff6b6b"
    },
    {
      id: 3,
      title: "Cloud Computing",
      issuer: "NPTEL",
      year: "2024",
      score: "75%",
      icon: <FaCertificate />,
      color: "#4ecdc4"
    }
  ];

  const workshops = [
    {
      id: 1,
      title: "Cyber Security Workshop",
      institution: "Vivekanandha College of Technology",
      year: "2024",
      icon: <FaGraduationCap />,
      color: "#ff6b6b"
    },
    {
      id: 2,
      title: "Ethical Hacking Workshop",
      institution: "Nandha Engineering College",
      year: "2024",
      icon: <FaGraduationCap />,
      color: "#4ecdc4"
    },
    {
      id: 3,
      title: "Residential Student Power BI Workshop",
      institution: "IIT Madras",
      year: "2024",
      icon: <FaGraduationCap />,
      color: "#ff9ff3"
    }
  ];

  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Achievements & Certifications
        </motion.h2>

        <motion.p
          className="achievements-intro"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Recognition for my dedication to learning and innovation in technology:
        </motion.p>

        <div className="achievements-content">
          {/* Awards & Recognition */}
          <motion.div
            className="achievements-category"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="category-title gradient-text">
              <FaTrophy className="category-icon" />
              Awards & Recognition
            </h3>
            
            <div className="achievements-grid">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  className="achievement-card card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="achievement-header">
                    <div 
                      className="achievement-icon"
                      style={{ background: achievement.color }}
                    >
                      {achievement.icon}
                    </div>
                    <div className="achievement-meta">
                      <span className="achievement-type">{achievement.type}</span>
                      <span className="achievement-year">{achievement.year}</span>
                    </div>
                  </div>
                  
                  <h4 className="achievement-title">{achievement.title}</h4>
                  <p className="achievement-description">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            className="achievements-category"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="category-title gradient-text">
              <FaCertificate className="category-icon" />
              Certifications
            </h3>
            
            <div className="certifications-grid">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  className="certification-card card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="certification-header">
                    <div 
                      className="certification-icon"
                      style={{ background: cert.color }}
                    >
                      {cert.icon}
                    </div>
                    <div className="certification-meta">
                      <span className="certification-issuer">{cert.issuer}</span>
                      <span className="certification-year">{cert.year}</span>
                    </div>
                  </div>
                  
                  <h4 className="certification-title">{cert.title}</h4>
                  {cert.score && (
                    <div className="certification-score">
                      <span className="score-label">Score:</span>
                      <span className="score-value">{cert.score}</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Workshops */}
          <motion.div
            className="achievements-category"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="category-title gradient-text">
              <FaGraduationCap className="category-icon" />
              Workshops & Training
            </h3>
            
            <div className="workshops-grid">
              {workshops.map((workshop, index) => (
                <motion.div
                  key={workshop.id}
                  className="workshop-card card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="workshop-header">
                    <div 
                      className="workshop-icon"
                      style={{ background: workshop.color }}
                    >
                      {workshop.icon}
                    </div>
                    <div className="workshop-meta">
                      <span className="workshop-institution">{workshop.institution}</span>
                      <span className="workshop-year">{workshop.year}</span>
                    </div>
                  </div>
                  
                  <h4 className="workshop-title">{workshop.title}</h4>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="achievements-summary"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="card summary-card">
            <h3 className="summary-title gradient-text">Achievement Highlights</h3>
            <div className="summary-stats">
              <div className="stat-item">
                <span className="stat-number">3</span>
                <span className="stat-label">Awards Won</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">3</span>
                <span className="stat-label">Certifications</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">3</span>
                <span className="stat-label">Workshops</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
