import { ArrowUp } from 'lucide-react';
import { portfolioConfig } from '../portfolioConfig';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const initials = getInitials(portfolioConfig.name);

  return (
    <footer style={{ 
      padding: '40px 5%', 
      borderTop: '1px solid var(--card-border)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '60px',
      background: 'rgba(5, 5, 5, 0.8)',
      position: 'relative',
      zIndex: 2,
      flexDirection: 'row-reverse'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexDirection: 'row-reverse' }}>
        <span style={{ 
          fontSize: '1.8rem', 
          fontWeight: 800, 
          color: 'var(--accent-light)', 
          fontFamily: 'var(--font-heading)',
          textShadow: '0 0 10px rgba(138, 43, 226, 0.3)'
        }}>
          {initials}
        </span>
        <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem', direction: 'rtl' }}>
          &copy; {new Date().getFullYear()} <span style={{ color: '#fff', fontWeight: 500 }}>{portfolioConfig.name}</span>. جميع الحقوق محفوظة.
        </p>
      </div>
      
      <button 
        onClick={scrollToTop}
        aria-label="Scroll to top"
        style={{ 
          background: 'rgba(138,43,226,0.08)', 
          border: '1px solid rgba(138, 43, 226, 0.3)',
          color: 'var(--accent-light)',
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          outline: 'none'
        }}
        onMouseOver={e => {
          e.currentTarget.style.background = 'var(--accent-primary)';
          e.currentTarget.style.color = 'white';
          e.currentTarget.style.boxShadow = '0 0 15px var(--accent-glow)';
        }}
        onMouseOut={e => {
          e.currentTarget.style.background = 'rgba(138,43,226,0.08)';
          e.currentTarget.style.color = 'var(--accent-light)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <ArrowUp size={24} />
      </button>
    </footer>
  );
};

export default Footer;
