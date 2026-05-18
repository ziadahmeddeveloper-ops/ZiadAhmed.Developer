import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { portfolioConfig } from '../portfolioConfig';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const handleNavClick = (e, sectionId) => {
    if (location.pathname !== '/') {
      e.preventDefault();
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const initials = getInitials(portfolioConfig.name);

  return (
    <motion.nav 
      initial={{ y: -100, x: '-50%' }}
      animate={{ y: 0, x: '-50%' }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
      style={{
        position: 'fixed',
        top: '24px',
        left: '50%',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 40px',
        width: '90%',
        maxWidth: '1200px',
        background: 'rgba(10, 10, 10, 0.75)',
        border: '1px solid rgba(138, 43, 226, 0.25)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.6)'
      }}
      className="glass-card"
    >
      {/* Brand Initials Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
        <motion.span 
          whileHover={{ scale: 1.05 }}
          style={{ 
            fontSize: '1.6rem', 
            fontWeight: 800, 
            color: 'var(--accent-light)', 
            fontFamily: 'var(--font-heading)',
            letterSpacing: '1px',
            textShadow: '0 0 10px rgba(138, 43, 226, 0.4)' 
          }}
        >
          {initials}
        </motion.span>
      </Link>
      
      {/* Menu Links in Arabic */}
      <ul style={{ display: 'flex', gap: '35px', margin: 0, padding: 0, alignItems: 'center' }}>
        <li>
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, 'home')}
            style={{ fontWeight: 600, fontSize: '0.95rem', transition: 'color 0.3s', color: 'rgba(255, 255, 255, 0.75)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.75)'}
          >
            الرئيسية
          </a>
        </li>
        <li>
          <a 
            href="#about" 
            onClick={(e) => handleNavClick(e, 'about')}
            style={{ fontWeight: 600, fontSize: '0.95rem', transition: 'color 0.3s', color: 'rgba(255, 255, 255, 0.75)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.75)'}
          >
            من أنا
          </a>
        </li>
        <li>
          <a 
            href="#projects" 
            onClick={(e) => handleNavClick(e, 'projects')}
            style={{ fontWeight: 600, fontSize: '0.95rem', transition: 'color 0.3s', color: 'rgba(255, 255, 255, 0.75)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.75)'}
          >
            مشاريعي
          </a>
        </li>
        <li>
          <a 
            href="#skills" 
            onClick={(e) => handleNavClick(e, 'skills')}
            style={{ fontWeight: 600, fontSize: '0.95rem', transition: 'color 0.3s', color: 'rgba(255, 255, 255, 0.75)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.75)'}
          >
            مهاراتي
          </a>
        </li>
        <li>
          <a 
            href="#contact" 
            onClick={(e) => handleNavClick(e, 'contact')}
            style={{ fontWeight: 600, fontSize: '0.95rem', transition: 'color 0.3s', color: 'rgba(255, 255, 255, 0.75)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.75)'}
          >
            اتصل بي
          </a>
        </li>
      </ul>

      {/* Let's Talk CTA */}
      <a 
        href="#contact" 
        onClick={(e) => handleNavClick(e, 'contact')}
        className="btn-outline" 
        style={{ 
          padding: '10px 24px', 
          fontSize: '0.9rem',
          fontWeight: 600,
          background: 'rgba(138, 43, 226, 0.05)'
        }}
      >
        تواصل معي
      </a>
    </motion.nav>
  );
};

export default Navbar;
