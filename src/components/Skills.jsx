import { motion } from 'framer-motion';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaServer 
} from 'react-icons/fa';
import { 
  SiTypescript, SiNextdotjs, SiExpress, SiMysql, SiTailwindcss, SiCplusplus 
} from 'react-icons/si';

const skills = [
  { name: 'HTML5', icon: <FaHtml5 />, color: '#E34F26' },
  { name: 'CSS3', icon: <FaCss3Alt />, color: '#1572B6' },
  { name: 'JavaScript', icon: <FaJs />, color: '#F7DF1E' },
  { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
  { name: 'React', icon: <FaReact />, color: '#61DAFB' },
  { name: 'Next.js', icon: <SiNextdotjs />, color: '#ffffff' },
  { name: 'Node.js', icon: <FaNodeJs />, color: '#339933' },
  { name: 'Express.js', icon: <SiExpress />, color: '#8a8a8a' },
  { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
  { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
  { name: 'Git', icon: <FaGitAlt />, color: '#F05032' },
  { name: 'GitHub', icon: <FaGithub />, color: '#ffffff' },
  { name: 'C++', icon: <SiCplusplus />, color: '#00599C' },
  { name: 'APIs', icon: <FaServer />, color: '#a855f7' },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding" style={{ overflow: 'hidden', position: 'relative' }}>
      
      {/* Background radial glow */}
      <div style={{
        position: 'absolute',
        bottom: '0',
        left: '20%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(138,43,226,0.08) 0%, transparent 60%)',
        filter: 'blur(30px)',
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <span className="section-subtitle">My Stack</span>
        <h2 className="section-title">Technologies I Use</h2>
        
        {/* Animated grid of skill icons with brand-colored glowing hovers */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', 
          gap: '20px', 
          marginTop: '40px',
          marginBottom: '60px'
        }}>
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              whileHover={{ 
                y: -6, 
                borderColor: skill.color,
                boxShadow: `0 10px 30px ${skill.color}30`
              }}
              className="glass-card"
              style={{ 
                padding: '24px 16px', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                gap: '16px',
                background: 'rgba(15, 15, 15, 0.75)',
                border: '1px solid rgba(138, 43, 226, 0.15)',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              <div style={{ 
                color: skill.color,
                fontSize: '38px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.3s ease'
              }} className="skill-icon-wrapper">
                {skill.icon}
              </div>
              <span style={{ 
                fontWeight: 600, 
                fontSize: '0.95rem',
                fontFamily: 'var(--font-heading)',
                color: 'rgba(255, 255, 255, 0.9)',
                letterSpacing: '0.5px'
              }}>
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Cinematic horizontal scrolling marquee ribbon */}
        <div style={{ 
          width: '100vw', 
          marginLeft: '-10%', 
          overflow: 'hidden', 
          background: 'linear-gradient(90deg, transparent, rgba(138, 43, 226, 0.05) 50%, transparent)',
          borderTop: '1px solid rgba(138, 43, 226, 0.1)',
          borderBottom: '1px solid rgba(138, 43, 226, 0.1)',
          padding: '20px 0',
          position: 'relative'
        }}>
          {/* We define CSS keyframes for marquee in standard inline style tag or external css, 
              but since we have index.css we can also just run standard CSS animations! */}
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
          `}</style>
          
          <div style={{ 
            display: 'flex', 
            width: '200%', 
            animation: 'marquee 25s linear infinite',
            whiteSpace: 'nowrap'
          }}>
            <div style={{ display: 'inline-flex', gap: '40px', fontSize: '1.2rem', fontFamily: 'var(--font-heading)', color: 'var(--accent-light)', textTransform: 'uppercase', letterSpacing: '4px', fontWeight: 700 }}>
              <span>✦ Full-Stack Development</span>
              <span>✦ Scalable Web Architectures</span>
              <span>✦ Clean Code Practices</span>
              <span>✦ Futuristic Cyberpunk Interfaces</span>
              <span>✦ Database Tuning & Performance</span>
              <span>✦ API Engineering & Design</span>
              <span>✦ Interactive UX Motion Styling</span>
            </div>
            {/* Duplicated for smooth endless looping */}
            <div style={{ display: 'inline-flex', gap: '40px', marginLeft: '40px', fontSize: '1.2rem', fontFamily: 'var(--font-heading)', color: 'var(--accent-light)', textTransform: 'uppercase', letterSpacing: '4px', fontWeight: 700 }}>
              <span>✦ Full-Stack Development</span>
              <span>✦ Scalable Web Architectures</span>
              <span>✦ Clean Code Practices</span>
              <span>✦ Futuristic Cyberpunk Interfaces</span>
              <span>✦ Database Tuning & Performance</span>
              <span>✦ API Engineering & Design</span>
              <span>✦ Interactive UX Motion Styling</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
