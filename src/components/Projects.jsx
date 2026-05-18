import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioConfig } from '../portfolioConfig';

const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Directly display all elite Full-Stack projects without category filters
  const displayedProjects = portfolioConfig.projects;

  return (
    <section id="projects" className="section-padding">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
        <div style={{ textAlign: 'right', width: '100%' }}>
          <span className="section-subtitle">أعمالي المميزة</span>
          <h2 className="section-title" style={{ marginBottom: 0 }}>مشاريعي الأخيرة</h2>
        </div>
      </div>

      {/* Grid of Projects */}
      <motion.div 
        layout
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', 
          gap: '30px' 
        }}
      >
        <AnimatePresence mode="popLayout">
          {displayedProjects.map((project, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={project.id}
              className="glass-card"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                background: 'rgba(15, 15, 15, 0.8)',
                border: '1px solid rgba(138, 43, 226, 0.15)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              whileHover={{ 
                y: -8,
                borderColor: 'var(--accent-primary)',
                boxShadow: '0 15px 40px var(--accent-glow)'
              }}
            >
              {/* Image Container */}
              <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                <motion.img 
                  animate={{ scale: hoveredIndex === index ? 1.06 : 1 }}
                  transition={{ duration: 0.4 }}
                  src={project.images[0] || project.image} 
                  alt={project.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  background: 'var(--accent-primary)',
                  color: '#fff',
                  padding: '5px 12px',
                  borderRadius: '10px',
                  fontSize: '0.8rem',
                  fontWeight: 600
                }}>
                  {project.category}
                </div>
              </div>

              {/* Text content */}
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1, textAlign: 'right' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '12px', fontWeight: 700 }}>{project.title}</h3>
                
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '24px', flexGrow: 1 }}>
                  {project.description}
                </p>

                {/* Tech Chips */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px', justifyContent: 'flex-start', flexDirection: 'row-reverse' }}>
                  {project.tech.map((t, idx) => (
                    <span key={idx} style={{ 
                      background: 'rgba(138, 43, 226, 0.08)', 
                      color: 'var(--accent-light)', 
                      padding: '5px 12px', 
                      borderRadius: '8px', 
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      border: '1px solid rgba(138, 43, 226, 0.15)'
                    }}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div style={{ display: 'flex', justifyContent: 'center', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '20px' }}>
                  <Link to={`/project/${project.id}`} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', fontWeight: 600, color: 'var(--accent-light)', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = 'var(--accent-light)'}>
                    التفاصيل والفيديو <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Projects;
