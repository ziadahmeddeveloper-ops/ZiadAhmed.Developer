import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';
import { FaGithub, FaWhatsapp, FaLinkedin } from 'react-icons/fa';
import { portfolioConfig } from '../portfolioConfig';

const Contact = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="glass-card" style={{ 
        padding: '60px 40px', 
        maxWidth: '1100px',
        margin: '0 auto',
        background: 'rgba(15, 15, 15, 0.75)',
        border: '1px solid rgba(138, 43, 226, 0.2)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.6)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center'
      }}>
        
        {/* Title & Description centered */}
        <span className="section-subtitle">اتصل بي</span>
        <h2 className="section-title" style={{ marginBottom: '20px' }}>دعنا نتواصل</h2>
        
        <p style={{ 
          color: 'var(--text-secondary)', 
          marginBottom: '50px', 
          fontSize: '1.15rem', 
          lineHeight: 1.7,
          maxWidth: '650px'
        }}>
          أنا متاح حالياً للعمل الحر والمشاريع الجديدة. يمكنك التواصل معي مباشرة عبر أي من القنوات المفضلة لديك أدناه، وسأرد عليك فوراً!
        </p>
        
        {/* 5 glowing cards flowing beautifully in a highly modern layout */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '24px',
          width: '100%'
        }}>
          
          {/* WhatsApp Card */}
          <motion.a 
            whileHover={{ y: -6, borderColor: '#10b981', boxShadow: '0 10px 30px rgba(16, 185, 129, 0.15)' }}
            href={portfolioConfig.whatsappLink} 
            target="_blank" 
            rel="noreferrer"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '18px', 
              textDecoration: 'none', 
              flexDirection: 'row-reverse',
              padding: '24px',
              background: 'rgba(20, 20, 20, 0.8)',
              border: '1px solid rgba(138, 43, 226, 0.15)',
              borderRadius: '20px',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            <div style={{ 
              background: 'rgba(16, 185, 129, 0.1)', 
              padding: '12px', 
              borderRadius: '14px', 
              color: '#10b981',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaWhatsapp size={24} />
            </div>
            <div style={{ textAlign: 'right' }}>
              <h4 style={{ margin: 0, fontSize: '1.05rem', color: '#fff', fontWeight: 600 }}>محادثة واتساب</h4>
              <p style={{ color: '#10b981', margin: 0, fontSize: '0.9rem', fontWeight: 500 }}>{portfolioConfig.phone}</p>
            </div>
          </motion.a>

          {/* LinkedIn Card */}
          <motion.a 
            whileHover={{ y: -6, borderColor: '#0077b5', boxShadow: '0 10px 30px rgba(0, 119, 181, 0.15)' }}
            href={portfolioConfig.linkedin} 
            target="_blank" 
            rel="noreferrer"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '18px', 
              textDecoration: 'none', 
              flexDirection: 'row-reverse',
              padding: '24px',
              background: 'rgba(20, 20, 20, 0.8)',
              border: '1px solid rgba(138, 43, 226, 0.15)',
              borderRadius: '20px',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            <div style={{ 
              background: 'rgba(0, 119, 181, 0.1)', 
              padding: '12px', 
              borderRadius: '14px', 
              color: '#0077b5',
              border: '1px solid rgba(0, 119, 181, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaLinkedin size={24} />
            </div>
            <div style={{ textAlign: 'right' }}>
              <h4 style={{ margin: 0, fontSize: '1.05rem', color: '#fff', fontWeight: 600 }}>LinkedIn</h4>
              <p style={{ color: '#0077b5', margin: 0, fontSize: '0.9rem', fontWeight: 500 }}>عرض الملف الشخصي</p>
            </div>
          </motion.a>

          {/* Email Card */}
          <motion.a 
            whileHover={{ y: -6, borderColor: 'var(--accent-primary)', boxShadow: '0 10px 30px var(--accent-glow)' }}
            href={`mailto:${portfolioConfig.email}`}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '18px', 
              textDecoration: 'none', 
              flexDirection: 'row-reverse',
              padding: '24px',
              background: 'rgba(20, 20, 20, 0.8)',
              border: '1px solid rgba(138, 43, 226, 0.15)',
              borderRadius: '20px',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            <div style={{ 
              background: 'rgba(138,43,226,0.1)', 
              padding: '12px', 
              borderRadius: '14px', 
              color: 'var(--accent-light)',
              border: '1px solid rgba(138, 43, 226, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Mail size={24} />
            </div>
            <div style={{ textAlign: 'right' }}>
              <h4 style={{ margin: 0, fontSize: '1.05rem', color: '#fff', fontWeight: 600 }}>البريد الإلكتروني</h4>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>{portfolioConfig.email}</p>
            </div>
          </motion.a>
          
          {/* GitHub Card */}
          <motion.a 
            whileHover={{ y: -6, borderColor: 'var(--accent-primary)', boxShadow: '0 10px 30px var(--accent-glow)' }}
            href={portfolioConfig.github} 
            target="_blank" 
            rel="noreferrer"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '18px', 
              textDecoration: 'none', 
              flexDirection: 'row-reverse',
              padding: '24px',
              background: 'rgba(20, 20, 20, 0.8)',
              border: '1px solid rgba(138, 43, 226, 0.15)',
              borderRadius: '20px',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            <div style={{ 
              background: 'rgba(138,43,226,0.1)', 
              padding: '12px', 
              borderRadius: '14px', 
              color: 'var(--accent-light)',
              border: '1px solid rgba(138, 43, 226, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaGithub size={24} />
            </div>
            <div style={{ textAlign: 'right' }}>
              <h4 style={{ margin: 0, fontSize: '1.05rem', color: '#fff', fontWeight: 600 }}>GitHub</h4>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>{portfolioConfig.github.replace('https://', '')}</p>
            </div>
          </motion.a>

          {/* Location Card */}
          <motion.div 
            whileHover={{ y: -6, borderColor: 'var(--accent-primary)', boxShadow: '0 10px 30px var(--accent-glow)' }}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '18px', 
              flexDirection: 'row-reverse',
              padding: '24px',
              background: 'rgba(20, 20, 20, 0.8)',
              border: '1px solid rgba(138, 43, 226, 0.15)',
              borderRadius: '20px',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            <div style={{ 
              background: 'rgba(138,43,226,0.1)', 
              padding: '12px', 
              borderRadius: '14px', 
              color: 'var(--accent-light)',
              border: '1px solid rgba(138, 43, 226, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <MapPin size={24} />
            </div>
            <div style={{ textAlign: 'right' }}>
              <h4 style={{ margin: 0, fontSize: '1.05rem', color: '#fff', fontWeight: 600 }}>الموقع</h4>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>{portfolioConfig.location}</p>
            </div>
          </motion.div>

        </div>
        
      </div>
    </section>
  );
};

export default Contact;
