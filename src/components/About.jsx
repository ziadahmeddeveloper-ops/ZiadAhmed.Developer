import { motion } from 'framer-motion';
import { Code, Briefcase, Coffee, BookOpen, Download } from 'lucide-react';
import { portfolioConfig } from '../portfolioConfig';

const statIcons = [
  <Code size={30} />,
  <Briefcase size={30} />,
  <Coffee size={30} />,
  <BookOpen size={30} />
];

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="glass-card" style={{ 
        padding: '50px', 
        display: 'flex', 
        gap: '60px', 
        flexWrap: 'wrap',
        background: 'rgba(15, 15, 15, 0.7)',
        border: '1px solid rgba(138, 43, 226, 0.2)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.5)'
      }}>
        
        {/* Bio Text Column */}
        <div style={{ flex: '1 1 400px', textAlign: 'right' }}>
          <span className="section-subtitle">نبذة عني</span>
          <h2 className="section-title">من أنا؟</h2>
          
          <p style={{ 
            color: 'var(--text-secondary)', 
            lineHeight: 1.9, 
            marginBottom: '24px', 
            fontSize: '1.1rem',
            textAlign: 'justify' 
          }}>
            أنا مطور برمجيات متكامل <span className="text-neon" style={{ fontWeight: 600 }}>({portfolioConfig.title})</span> شغوف بتحويل الأفكار والحلول الإبداعية إلى منتجات رقمية حقيقية وفعالة. متخصص في بناء تطبيقات ويب متطورة، متكاملة، سريعة وقابلة للتوسع بتجربة مستخدم مثالية.
          </p>

          <p style={{ 
            color: 'var(--text-secondary)', 
            lineHeight: 1.9, 
            marginBottom: '35px', 
            fontSize: '1.1rem',
            textAlign: 'justify'
          }}>
            أعيش حالياً في <span style={{ color: '#fff', fontWeight: 500 }}>{portfolioConfig.location}</span> ومتاح للعمل الحر (Freelancing)، المشاريع البرمجية، أو الانضمام للشركات بشكل كامل. دعنا نعمل معاً لبناء حلول ويب مبتكرة وقوية!
          </p>
          
          <a 
            href={portfolioConfig.cvDownloadLink} 
            download="Ziad_Ahmed_Cv.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-outline" 
            style={{ 
              marginTop: '10px',
              padding: '14px 32px',
              fontWeight: 600,
              fontSize: '1rem',
              display: 'inline-flex' 
            }}
          >
            تحميل السيرة الذاتية <Download size={18} />
          </a>
        </div>

        {/* Stats Grid Column */}
        <div style={{ 
          flex: '1 1 400px', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
          gap: '24px' 
        }}>
          {portfolioConfig.stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -6, 
                borderColor: 'var(--accent-primary)',
                boxShadow: '0 8px 25px var(--accent-glow)' 
              }}
              className="glass-card"
              style={{ 
                padding: '30px 20px', 
                textAlign: 'center', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                gap: '16px',
                background: 'rgba(20, 20, 20, 0.8)',
                border: '1px solid rgba(138, 43, 226, 0.15)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              <div style={{ 
                color: 'var(--accent-light)',
                background: 'rgba(138, 43, 226, 0.08)',
                padding: '14px',
                borderRadius: '50%',
                border: '1px solid rgba(138, 43, 226, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {statIcons[index] || <Code size={30} />}
              </div>
              <div>
                <h3 style={{ 
                  fontSize: '2rem', 
                  marginBottom: '6px', 
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  color: '#fff'
                }}>
                  {stat.value}
                </h3>
                <p style={{ 
                  color: 'var(--text-secondary)', 
                  fontSize: '0.95rem',
                  fontWeight: 500 
                }}>
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default About;
