import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode, FaDatabase, FaMicrochip, FaUsers, FaTools } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Event Finder Website",
      type: "Full Stack Project",
      category: "Web Development",
      image: "https://via.placeholder.com/400x250/ff6b6b/ffffff?text=Event+Finder",
      description: "A full-stack event registration platform that allows users to explore, register, and manage local events. The system offers a responsive and interactive interface while maintaining a robust backend for data management.",
      features: [
        "Event Registration: Users can browse events and register directly through the platform",
        "Responsive Design: Frontend built with HTML, CSS, and JavaScript for seamless user experience across devices",
        "Database Integration: MongoDB is used to store and manage event and user data efficiently",
        "Dynamic Content: Event listings are generated dynamically based on user queries and preferences"
      ],
      impact: [
        "Simplifies event discovery and registration for local communities",
        "Provides organizers with a digital platform to manage attendees and event details",
        "Enhances user engagement through an easy-to-use interface"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "MongoDB"],
      icons: [<FaCode />, <FaDatabase />],
      github: "#",
      live: "#"
    },
    {
      id: 2,
      title: "LifeLine Dialer",
      type: "IoT Project",
      category: "IoT Development",
      image: "https://via.placeholder.com/400x250/4ecdc4/ffffff?text=LifeLine+Dialer",
      description: "An emergency calling system developed using IoT technologies and hardware buttons. This project focuses on providing quick alerts to emergency contacts in critical situations.",
      features: [
        "Hardware Integration: NodeMCU ESP32 and Arduino with physical buttons for emergency triggering",
        "Automated Alerts: System sends instant notifications to designated contacts when the button is pressed",
        "Accessibility & Safety: Designed to improve response time in emergency situations, such as medical emergencies or safety hazards"
      ],
      impact: [
        "Enhances safety for users by ensuring timely communication with emergency contacts",
        "Reduces manual intervention in contacting emergency services",
        "Demonstrates practical implementation of IoT in safety-critical applications"
      ],
      technologies: ["Arduino", "NodeMCU ESP32", "IoT", "Hardware Integration"],
      icons: [<FaMicrochip />, <FaUsers />],
      github: "#",
      live: "#"
    },
    {
      id: 3,
      title: "Smart Drainage System",
      type: "MSME Project",
      category: "IoT Development",
      image: "https://via.placeholder.com/400x250/ff9ff3/ffffff?text=Smart+Drainage",
      description: "A concept for an innovative, self-cleaning drainage system aimed at improving urban sanitation and reducing manual maintenance. IoT sensors monitor water levels and debris to automate the cleaning process.",
      features: [
        "IoT Monitoring: Sensors track water flow and blockages in real-time",
        "Self-Cleaning Mechanism: Automated system reduces the need for manual cleaning and prevents waterlogging",
        "Data-Driven Management: System generates reports and alerts to help municipalities manage drainage effectively"
      ],
      impact: [
        "Minimizes manual labor and reduces maintenance costs",
        "Prevents flooding and improves urban hygiene",
        "Demonstrates innovative application of IoT for smart city solutions"
      ],
      technologies: ["IoT Sensors", "Automation", "Smart City", "Data Analysis"],
      icons: [<FaMicrochip />, <FaTools />],
      github: "#",
      live: "#"
    },
    {
      id: 4,
      title: "Student Attendance Report System",
      type: "Web Application",
      category: "Web Development",
      image: "https://via.placeholder.com/400x250/54a0ff/ffffff?text=Attendance+System",
      description: "An Attendance Management Application designed to streamline the way staff record and track student attendance. It simplifies daily attendance marking, reduces manual work, and ensures parents are promptly informed about their child's attendance status.",
      features: [
        "Daily Attendance Tracking: Staff can easily mark students as present or absent through a simple and user-friendly interface",
        "Automated Notifications: The system automatically sends email notifications to parents if their child is absent",
        "Enhanced Communication: Helps bridge the communication gap between school and parents",
        "Data Management: Attendance records are stored digitally, making it easy to generate reports and track attendance trends"
      ],
      impact: [
        "Reduces manual effort in maintaining attendance registers",
        "Improves parent-school communication",
        "Ensures timely intervention if students have frequent absences",
        "Provides a digital record of attendance for reporting and analysis"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Email Integration", "Database"],
      icons: [<FaCode />, <FaUsers />],
      github: "#",
      live: "#"
    },
    {
      id: 5,
      title: "Gesture Volume Control",
      type: "Computer Vision Project",
      category: "Python / CV",
      image: "https://via.placeholder.com/400x250/222222/ffffff?text=Gesture+Volume+Control",
      description: "A real-time computer vision project that lets users control the system volume with hand gestures using a webcam. It tracks hand landmarks and maps the distance between thumb and index finger to the system volume for smooth, touchless control.",
      features: [
        "Touchless Volume Control: Adjust system audio levels using hand gestures",
        "Real-Time Hand Tracking: Uses webcam feed for continuous landmark detection",
        "Visual Feedback: On-screen volume bar for accurate adjustments",
        "Cross-Platform: Works on Windows and can be adapted to other OS"
      ],
      impact: [
        "Hands-free volume adjustment for laptops and PCs",
        "Useful accessibility aid for users with physical limitations",
        "Foundation for advanced gesture-based control systems"
      ],
      technologies: ["Python", "OpenCV", "MediaPipe", "PyCaw", "NumPy", "Webcam"],
      icons: [<FaCode />, <FaTools />],
      github: "#",
      live: "#"
    }
  ];

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          My Projects
        </motion.h2>

        <motion.p
          className="projects-intro"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Here are some of my key projects that showcase my skills in full-stack development, 
          IoT applications, and innovative problem-solving:
        </motion.p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              onClick={() => openModal(project)}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-category">{project.category}</div>
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-type">{project.type}</span>
                </div>
                
                <p className="project-description">
                  {project.description.substring(0, 150)}...
                </p>
                
                <div className="project-technologies">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="tech-tag">+{project.technologies.length - 3} more</span>
                  )}
                </div>
                
                <div className="project-actions">
                  <button className="btn btn-primary" onClick={(e) => {
                    e.stopPropagation();
                    openModal(project);
                  }}>
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="project-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
            >
              <motion.div
                className="project-modal"
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 50 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button className="modal-close" onClick={closeModal}>
                  ×
                </button>
                
                <div className="modal-content">
                  <div className="modal-header">
                    <h2 className="modal-title">{selectedProject.title}</h2>
                    <span className="modal-type">{selectedProject.type}</span>
                  </div>
                  
                  <div className="modal-image">
                    <img src={selectedProject.image} alt={selectedProject.title} />
                  </div>
                  
                  <div className="modal-body">
                    <div className="modal-section">
                      <h3>Overview</h3>
                      <p>{selectedProject.description}</p>
                    </div>
                    
                    <div className="modal-section">
                      <h3>Key Features</h3>
                      <ul>
                        {selectedProject.features.map((feature, index) => (
                          <li key={index}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="modal-section">
                      <h3>Impact & Benefits</h3>
                      <ul>
                        {selectedProject.impact.map((impact, index) => (
                          <li key={index}>{impact}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="modal-section">
                      <h3>Technologies Used</h3>
                      <div className="modal-technologies">
                        {selectedProject.technologies.map((tech, index) => (
                          <span key={index} className="modal-tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="modal-actions">
                    <a href={selectedProject.github} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                      <FaGithub /> View Code
                    </a>
                    <a href={selectedProject.live} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;

