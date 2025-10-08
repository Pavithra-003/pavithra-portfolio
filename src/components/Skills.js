import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaDatabase, FaMicrochip, FaTools, FaUsers } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <FaCode />,
      skills: [
        { name: "Python", level: 85 },
        { name: "Java", level: 80 },
        { name: "SQL", level: 90 },
        { name: "C", level: 75 }
      ]
    },
    {
      title: "Web Development",
      icon: <FaCode />,
      skills: [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "JavaScript", level: 80 },
        { name: "UI/UX Design", level: 75 }
      ]
    },
    {
      title: "Database Systems",
      icon: <FaDatabase />,
      skills: [
        { name: "MySQL", level: 85 },
        { name: "MongoDB", level: 80 }
      ]
    },
    {
      title: "IoT Development",
      icon: <FaMicrochip />,
      skills: [
        { name: "ESP32", level: 85 },
        { name: "Arduino", level: 80 },
        { name: "TinkerCAD", level: 75 }
      ]
    },
    {
      title: "Tools & Software",
      icon: <FaTools />,
      skills: [
        { name: "Git", level: 80 },
        { name: "Figma", level: 75 },
        { name: "Canva", level: 85 },
        { name: "N8N", level: 70 },
        { name: "AutoCAD", level: 70 }
      ]
    },
    {
      title: "Soft Skills",
      icon: <FaUsers />,
      skills: [
        { name: "Communication", level: 90 },
        { name: "Collaboration", level: 85 },
        { name: "Problem-solving", level: 90 },
        { name: "Perfectionism", level: 95 }
      ]
    }
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Skills & Expertise
        </motion.h2>

        <motion.p
          className="skills-intro"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          My technical skills span across multiple domains, from programming languages to IoT development. 
          Here's a comprehensive overview of my expertise:
        </motion.p>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="skill-category card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="category-header">
                <div className="category-icon">
                  {category.icon}
                </div>
                <h3 className="category-title gradient-text">{category.title}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                    viewport={{ once: true }}
                  >
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-summary"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="card summary-card">
            <h3 className="summary-title gradient-text">Technical Summary</h3>
            <div className="summary-content">
              <div className="summary-item">
                <span className="summary-number">4+</span>
                <span className="summary-label">Programming Languages</span>
              </div>
              <div className="summary-item">
                <span className="summary-number">2+</span>
                <span className="summary-label">Database Systems</span>
              </div>
              <div className="summary-item">
                <span className="summary-number">3+</span>
                <span className="summary-label">IoT Technologies</span>
              </div>
              <div className="summary-item">
                <span className="summary-number">5+</span>
                <span className="summary-label">Tools & Software</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
