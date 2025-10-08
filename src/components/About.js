import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaUniversity, FaCalendarAlt, FaMapMarkerAlt, FaHeart, FaLightbulb, FaUsers, FaRocket } from 'react-icons/fa';
import './About.css';

const About = () => {
  const educationData = [
    {
      degree: "B.Tech in Artificial Intelligence & Data Science",
      institution: "Nandha Engineering College (Autonomous)",
      year: "2022 - 2026",
      score: "CGPA: 8.57",
      icon: <FaUniversity />
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Government Model High School",
      year: "2021 - 2022",
      score: "Percentage: 83.33%",
      icon: <FaGraduationCap />
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Government High School",
      year: "2019 - 2020",
      score: "Percentage: 92%",
      icon: <FaGraduationCap />
    }
  ];

  const qualities = [
    {
      icon: <FaLightbulb />,
      title: "Innovation",
      description: "Creative problem-solving with cutting-edge technology"
    },
    {
      icon: <FaUsers />,
      title: "Collaboration",
      description: "Strong team player with excellent communication skills"
    },
    {
      icon: <FaRocket />,
      title: "Adaptability",
      description: "Quick learner embracing new technologies and challenges"
    },
    {
      icon: <FaHeart />,
      title: "Passion",
      description: "Dedicated to creating impactful solutions"
    }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="card about-card">
              <h3 className="about-subtitle gradient-text">Who I Am</h3>
              <p className="about-description">
                I'm a motivated third-year B.Tech student in Artificial Intelligence and Data Science 
                with a strong foundation in programming, web development, and data analysis. 
                Passionate about problem-solving and innovation, I'm eager to apply my skills in 
                real-world projects and actively participate in technical competitions.
              </p>
              
              <p className="about-description">
                My journey in technology started with a curiosity for how things work, which evolved 
                into a passion for creating solutions that make a difference. I specialize in full-stack 
                development, IoT applications, and data analysis, always looking for opportunities to 
                grow and contribute to meaningful projects.
              </p>

              <div className="personal-info">
                <div className="info-item">
                  <FaCalendarAlt className="info-icon" />
                  <div>
                    <span className="info-label">Age:</span>
                    <span className="info-value">20 years</span>
                  </div>
                </div>
                <div className="info-item">
                  <FaMapMarkerAlt className="info-icon" />
                  <div>
                    <span className="info-label">Location:</span>
                    <span className="info-value">Tamil Nadu, India</span>
                  </div>
                </div>
                <div className="info-item">
                  <FaGraduationCap className="info-icon" />
                  <div>
                    <span className="info-label">Education:</span>
                    <span className="info-value">B.Tech AI & DS</span>
                  </div>
                </div>
                <div className="info-item">
                  <FaHeart className="info-icon" />
                  <div>
                    <span className="info-label">Interests:</span>
                    <span className="info-value">AI, IoT, Web Development</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-education"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="card education-card">
              <h3 className="about-subtitle gradient-text">Education Journey</h3>
              <div className="education-timeline">
                {educationData.map((edu, index) => (
                  <motion.div
                    key={index}
                    className="education-item"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="education-icon">
                      {edu.icon}
                    </div>
                    <div className="education-content">
                      <h4 className="education-degree">{edu.degree}</h4>
                      <p className="education-institution">{edu.institution}</p>
                      <p className="education-year">{edu.year}</p>
                      <p className="education-score">{edu.score}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="qualities-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="qualities-title gradient-text">What Drives Me</h3>
          <div className="qualities-grid">
            {qualities.map((quality, index) => (
              <motion.div
                key={index}
                className="quality-card card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="quality-icon">
                  {quality.icon}
                </div>
                <h4 className="quality-title">{quality.title}</h4>
                <p className="quality-description">{quality.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
