import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { portfolioConfig } from '../portfolioConfig';
import myPortrait from '../assets/Me.jpeg';

const Hero = () => {
  return (
    <section id="home" className="section-padding" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      position: 'relative',
      paddingTop: '140px',
      overflow: 'hidden'
    }}>
      {/* Background neon ambient blur lights */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(138, 43, 226, 0.15) 0%, transparent 60%)',
        filter: 'blur(40px)',
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      <div style={{ 
        display: 'flex', 
        width: '100%', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        flexWrap: 'wrap',
        gap: '50px',
        zIndex: 2 
      }}>
        
        {/* Left Info Column */}
        <div style={{ flex: '1 1 500px' }}>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ 
              fontSize: '1.2rem', 
              color: 'var(--text-secondary)', 
              marginBottom: '10px',
              fontFamily: 'var(--font-heading)',
              letterSpacing: '1px'
            }}
          >
            {portfolioConfig.tagline}
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ 
              fontSize: '5rem', 
              lineHeight: 1.1, 
              marginBottom: '15px',
              fontWeight: 700,
              letterSpacing: '-1.5px'
            }}
          >
            {portfolioConfig.name.split(' ')[0]} <span className="text-neon">{portfolioConfig.name.split(' ').slice(1).join(' ')}</span>
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ 
              fontSize: '2.4rem', 
              color: 'var(--text-secondary)', 
              marginBottom: '24px', 
              fontWeight: 500,
              fontFamily: 'var(--font-heading)'
            }}
          >
            {portfolioConfig.title}
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ 
              fontSize: '1.1rem', 
              color: 'var(--text-secondary)', 
              maxWidth: '550px', 
              marginBottom: '40px', 
              lineHeight: 1.7 
            }}
          >
            {portfolioConfig.subtitle}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}
          >
            <a href="#projects" className="btn-primary" style={{ padding: '14px 32px' }}>
              View Projects <ArrowRight size={20} />
            </a>
            <a href="#contact" className="btn-outline" style={{ padding: '14px 32px' }}>
              Contact Me <Mail size={20} />
            </a>
          </motion.div>
          
          {/* Animated mouse scroll icon */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            style={{ marginTop: '80px', display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}
          >
            <div style={{ 
              width: '24px', 
              height: '38px', 
              border: '2px solid rgba(255, 255, 255, 0.2)', 
              borderRadius: '14px', 
              position: 'relative',
              display: 'flex',
              justifyContent: 'center'
            }}>
              <motion.div 
                animate={{ y: [2, 12, 2] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                style={{ 
                  width: '4px', 
                  height: '8px', 
                  backgroundColor: 'var(--accent-light)', 
                  borderRadius: '2px', 
                  position: 'absolute', 
                  top: '6px' 
                }}
              />
            </div>
            <span style={{ fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase', fontWeight: 500 }}>Scroll Down</span>
          </motion.div>
        </div>
        
        {/* Right Portrait & Orbit Circle Column */}
        <div className="hero-portrait-col" style={{ 
          flex: '1 1 450px', 
          position: 'relative', 
          height: '550px', 
          display: 'flex', 
          flexDirection: 'column',
          justifyContent: 'center', 
          alignItems: 'center' 
        }}>
          
          {/* Math-Centered Circle Wrapper */}
          <div className="hero-circle-wrapper" style={{
            position: 'relative',
            width: '440px',
            height: '440px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            {/* Animated Glowing Orbit Ring behind the photo */}
            <motion.div 
              className="hero-orbit-ring"
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                width: '440px',
                height: '440px',
                borderRadius: '50%',
                border: '2px dashed rgba(138, 43, 226, 0.4)',
                boxShadow: '0 0 30px rgba(138, 43, 226, 0.1)',
                zIndex: 0,
                pointerEvents: 'none'
              }}
            />

            <motion.div 
              className="hero-neon-ring"
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                width: '380px',
                height: '380px',
                borderRadius: '50%',
                border: '3px solid var(--accent-primary)',
                boxShadow: '0 0 50px var(--accent-glow)',
                zIndex: 0,
                pointerEvents: 'none'
              }}
            />

            {/* Portrait Container - absolute for flawless centering */}
            <motion.div 
              className="hero-portrait-container"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              style={{ 
                width: '360px', 
                height: '360px', 
                borderRadius: '50%',
                position: 'absolute',
                overflow: 'hidden',
                border: '2px solid rgba(255, 255, 255, 0.15)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
                zIndex: 1
              }}
            >
              {/* Real Portrait Image dynamically loaded from config */}
              <img 
                src={myPortrait} 
                alt={portfolioConfig.name} 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              {/* Glowing neon overlay */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(to top, rgba(5,5,5,0.7) 10%, rgba(138,43,226,0.1) 100%)',
                pointerEvents: 'none'
              }} />
            </motion.div>
          </div>
          
          {/* Floating Social Sidebar - Exact Screenshot Replication (Without Discord) */}
          <div className="glass-card hero-social-sidebar" style={{ 
            position: 'absolute', 
            right: '-10px', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '24px', 
            padding: '24px 16px',
            borderRadius: '24px',
            background: 'rgba(15, 15, 15, 0.85)',
            border: '1px solid rgba(138, 43, 226, 0.25)',
            zIndex: 10
          }}>
            <a href={portfolioConfig.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
              <FaGithub size={22} />
            </a>
            <a href={portfolioConfig.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
              <FaLinkedin size={22} />
            </a>
            <a href={`mailto:${portfolioConfig.email}`} style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
              <Mail size={22} />
            </a>
            <a href={portfolioConfig.whatsappLink} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
              <FaWhatsapp size={22} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
