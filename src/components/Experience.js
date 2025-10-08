import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaCode, FaUsers, FaChartLine } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: "Full Stack Development Intern",
      company: "Accent Techno Soft",
      location: "Coimbatore",
      duration: "2024",
      type: "Internship",
      description: "Worked as a Full Stack Development intern, gaining hands-on experience in web application development and system optimization.",
      responsibilities: [
        "Developed web applications using modern technologies and best practices",
        "Conducted thorough testing and debugging to ensure application reliability",
        "Enhanced system efficiency through code optimization and performance improvements",
        "Collaborated with team members on various development projects"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Web Development", "Testing"],
      icon: <FaCode />
    }
  ];

  const achievements = [
    {
      title: "Idea Shortlisted by MSME",
      description: "Developed 'Smart Drainage System', selected for final Screening by MSME",
      icon: <FaChartLine />
    },
    {
      title: "2nd Prize - Innovation Day",
      description: "Nandha Engineering College",
      icon: <FaUsers />
    },
    {
      title: "IIT Madras Hackathon",
      description: "Participated in prestigious hackathon at IIT Madras",
      icon: <FaCode />
    }
  ];

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Experience & Achievements
        </motion.h2>

        <div className="experience-content">
          <motion.div
            className="experience-timeline"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="timeline-title gradient-text">Professional Experience</h3>
            
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                className="experience-item card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="experience-header">
                  <div className="experience-icon">
                    {exp.icon}
                  </div>
                  <div className="experience-info">
                    <h4 className="experience-title">{exp.title}</h4>
                    <p className="experience-company">{exp.company}</p>
                    <div className="experience-meta">
                      <span className="experience-location">
                        <FaMapMarkerAlt /> {exp.location}
                      </span>
                      <span className="experience-duration">
                        <FaCalendarAlt /> {exp.duration}
                      </span>
                      <span className="experience-type">{exp.type}</span>
                    </div>
                  </div>
                </div>

                <div className="experience-body">
                  <p className="experience-description">{exp.description}</p>
                  
                  <div className="experience-responsibilities">
                    <h5>Key Responsibilities:</h5>
                    <ul>
                      {exp.responsibilities.map((resp, respIndex) => (
                        <li key={respIndex}>{resp}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="experience-technologies">
                    <h5>Technologies Used:</h5>
                    <div className="tech-tags">
                      {exp.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="achievements-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="achievements-title gradient-text">Notable Achievements</h3>
            
            <div className="achievements-grid">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="achievement-card card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="achievement-icon">
                    {achievement.icon}
                  </div>
                  <h4 className="achievement-title">{achievement.title}</h4>
                  <p className="achievement-description">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="experience-summary"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="card summary-card">
            <h3 className="summary-title gradient-text">Career Highlights</h3>
            <div className="summary-stats">
              <div className="stat-item">
                <span className="stat-number">1+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">3+</span>
                <span className="stat-label">Awards Won</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">4+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Client Satisfaction</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
