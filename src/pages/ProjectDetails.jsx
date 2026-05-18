import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ExternalLink, Upload, ChevronLeft, ChevronRight, Check, Play } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { useEffect, useState, useRef } from 'react';
import { portfolioConfig } from '../portfolioConfig';

const ProjectDetails = () => {
  const { id } = useParams();
  const projectId = id || 'noir-essence';
  
  // Find project dynamically from portfolioConfig
  const initialProjectConfig = portfolioConfig.projects.find(p => p.id === projectId) || portfolioConfig.projects[0];

  const [project, setProject] = useState(initialProjectConfig);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [successUpload, setSuccessUpload] = useState(false);
  const [successVideoUpload, setSuccessVideoUpload] = useState(false);
  const [videoLinkInput, setVideoLinkInput] = useState('');
  
  const fileInputRef = useRef(null);
  const videoInputRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Find active project from config
    const activeConfigProj = portfolioConfig.projects.find(p => p.id === projectId) || portfolioConfig.projects[0];

    const storedImages = localStorage.getItem(`uploaded_images_${projectId}`);
    const storedVideo = localStorage.getItem(`uploaded_video_${projectId}`);
    
    let updatedImages = activeConfigProj.images;
    let updatedVideo = activeConfigProj.videoUrl;

    if (storedImages) {
      try {
        const parsed = JSON.parse(storedImages);
        if (parsed.length > 0) {
          updatedImages = [...activeConfigProj.images, ...parsed];
        }
      } catch (e) {
        console.error("Error loading images from local storage", e);
      }
    }

    if (storedVideo) {
      updatedVideo = storedVideo;
      setVideoLinkInput(storedVideo);
    } else {
      setVideoLinkInput(activeConfigProj.videoUrl || '');
    }

    setProject({
      ...activeConfigProj,
      images: updatedImages,
      videoUrl: updatedVideo
    });
    setCurrentSlide(0);
  }, [projectId]);

  const handleNextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % project.images.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + project.images.length) % project.images.length);
  };

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return '';
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
      return `https://www.youtube.com/embed/${match[2]}`;
    }
    return url;
  };

  const handleSaveVideoLink = () => {
    if (videoLinkInput) {
      localStorage.setItem(`uploaded_video_${projectId}`, videoLinkInput);
      setProject(prev => ({
        ...prev,
        videoUrl: videoLinkInput
      }));
      setSuccessVideoUpload(true);
      setTimeout(() => setSuccessVideoUpload(false), 3000);
    }
  };

  const handleLocalVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const blobUrl = URL.createObjectURL(file);
      
      setProject(prev => ({
        ...prev,
        videoUrl: blobUrl
      }));
      
      setVideoLinkInput('');
      setSuccessVideoUpload(true);
      setTimeout(() => setSuccessVideoUpload(false), 3000);

      if (file.size < 4 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onloadend = () => {
          try {
            localStorage.setItem(`uploaded_video_${projectId}`, reader.result);
          } catch (err) {
            console.warn("Could not save to localStorage: Quota exceeded", err);
          }
        };
        reader.readAsDataURL(file);
      } else {
        localStorage.removeItem(`uploaded_video_${projectId}`);
        alert("تم رفع الفيديو بنجاح للعرض في جلستك الحالية! لحفظ الفيديو بشكل دائم على موقعك، يرجى لصق رابط فيديو يوتيوب أو رابط فيديو مباشر في المربع البرمجي المخصص.");
      }
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        
        const storedImages = localStorage.getItem(`uploaded_images_${projectId}`);
        let updatedList = [];
        if (storedImages) {
          updatedList = JSON.parse(storedImages);
        }
        updatedList.push(base64String);
        localStorage.setItem(`uploaded_images_${projectId}`, JSON.stringify(updatedList));

        setProject(prev => ({
          ...prev,
          images: [...prev.images, base64String]
        }));
        
        setSuccessUpload(true);
        setCurrentSlide(project.images.length);
        setTimeout(() => setSuccessUpload(false), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const triggerVideoInput = () => {
    videoInputRef.current.click();
  };

  if (!project) return <div style={{ padding: '200px', textAlign: 'center' }}>Project not found</div>;

  const isYoutube = project.videoUrl && (project.videoUrl.includes('youtube.com') || project.videoUrl.includes('youtu.be'));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="section-padding" 
      style={{ paddingTop: '150px' }}
    >
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: 'var(--accent-light)', marginBottom: '30px', fontWeight: 600, fontSize: '1rem', transition: 'transform 0.2s ease', flexDirection: 'row-reverse' }} className="back-link">
        العودة إلى لوحة التحكم الرئيسية <ArrowLeft size={20} style={{ transform: 'rotate(180deg)' }} />
      </Link>
      
      <div className="glass-card" style={{ padding: '40px', marginBottom: '40px', background: 'rgba(15, 15, 15, 0.7)', border: '1px solid rgba(138, 43, 226, 0.2)' }}>
        
        {/* Dynamic Image Gallery Slider */}
        <div style={{ 
          position: 'relative',
          height: '500px', 
          backgroundColor: '#0a0a0a', 
          borderRadius: '24px', 
          marginBottom: '40px',
          overflow: 'hidden',
          border: '1px solid rgba(138, 43, 226, 0.3)',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.6)'
        }}>
          {/* Slides */}
          <AnimatePresence mode="wait">
            <motion.img 
              key={currentSlide}
              src={project.images[currentSlide]} 
              alt={`Screenshot ${currentSlide + 1}`}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover' 
              }}
            />
          </AnimatePresence>

          {/* Vignette Overlay */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.8) 100%)',
            pointerEvents: 'none'
          }} />

          {/* Left Arrow */}
          <button 
            onClick={handlePrevSlide}
            aria-label="Previous screenshot"
            style={{
              position: 'absolute',
              left: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(15, 15, 15, 0.7)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10,
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent-primary)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; }}
          >
            <ChevronLeft size={24} />
          </button>

          {/* Right Arrow */}
          <button 
            onClick={handleNextSlide}
            aria-label="Next screenshot"
            style={{
              position: 'absolute',
              right: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(15, 15, 15, 0.7)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10,
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent-primary)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; }}
          >
            <ChevronRight size={24} />
          </button>

          {/* Navigation Info */}
          <div style={{
            position: 'absolute',
            bottom: '25px',
            right: '30px',
            color: '#fff',
            zIndex: 10,
            fontFamily: 'var(--font-heading)',
            fontSize: '1.1rem',
            background: 'rgba(15,15,15,0.7)',
            padding: '8px 16px',
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.1)',
            direction: 'rtl'
          }}>
            لقطة الشاشة {currentSlide + 1} / {project.images.length}
          </div>
        </div>

        {/* Thumbnail Selector list */}
        <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', marginBottom: '40px', paddingBottom: '10px', flexDirection: 'row-reverse' }}>
          {project.images.map((img, idx) => (
            <div 
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              style={{
                width: '100px',
                height: '65px',
                borderRadius: '10px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: currentSlide === idx ? '2px solid var(--accent-light)' : '1px solid rgba(255, 255, 255, 0.1)',
                transition: 'all 0.3s ease',
                flexShrink: 0,
                opacity: currentSlide === idx ? 1 : 0.6
              }}
            >
              <img src={img} alt="Thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </div>
        
        {/* Layout details */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '40px', flexDirection: 'row-reverse' }}>
          
          {/* Left Text Block */}
          <div style={{ flex: '1 1 600px', textAlign: 'right' }}>
            <span style={{ color: 'var(--accent-light)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 600, fontSize: '0.9rem', display: 'block', marginBottom: '10px' }}>
              نظرة عامة على المشروع
            </span>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '20px', fontWeight: 700 }} className="text-neon">{project.title}</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '35px' }}>
              {project.description}
            </p>
            
            <h3 style={{ fontSize: '1.8rem', marginBottom: '20px', fontWeight: 600 }}>المميزات البرمجية الرئيسية</h3>
            <ul style={{ 
              color: 'var(--text-secondary)', 
              lineHeight: 2, 
              marginBottom: '40px', 
              paddingRight: '20px', 
              listStyleType: 'none',
              direction: 'rtl'
            }}>
              {project.features.map((feature, i) => (
                <li key={i} style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px', flexDirection: 'row-reverse' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-light)', display: 'inline-block', flexShrink: 0 }} />
                  <span style={{ fontSize: '1.05rem', textAlign: 'right' }}>{feature}</span>
                </li>
              ))}
            </ul>

            {/* Embedded Premium Video Player Section */}
            {project.videoUrl ? (
              <div style={{ marginTop: '40px', marginBottom: '40px' }}>
                <h3 style={{ fontSize: '1.8rem', marginBottom: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '12px', flexDirection: 'row-reverse' }} className="text-neon">
                  <Play size={26} style={{ color: 'var(--accent-light)' }} /> العرض الاستعراضي للمشروع بالفيديو
                </h3>
                <div style={{
                  position: 'relative',
                  width: '100%',
                  paddingTop: '56.25%', 
                  height: 0,
                  borderRadius: '24px',
                  overflow: 'hidden',
                  border: '1px solid rgba(138, 43, 226, 0.35)',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.7)',
                  backgroundColor: '#000'
                }}>
                  {isYoutube ? (
                    <iframe
                      src={getYouTubeEmbedUrl(project.videoUrl)}
                      title="Project Video Walkthrough"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        border: 'none'
                      }}
                    />
                  ) : (
                    <video
                      src={project.videoUrl}
                      controls
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain'
                      }}
                    />
                  )}
                </div>
              </div>
            ) : (
              <div style={{
                marginTop: '40px',
                padding: '40px',
                borderRadius: '24px',
                border: '1px dashed rgba(138, 43, 226, 0.25)',
                background: 'rgba(138, 43, 226, 0.02)',
                textAlign: 'center'
              }}>
                <h4 style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '10px' }}>🎬 لم يتم إرفاق عرض فيديو للمشروع بعد</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '400px', margin: '0 auto' }}>
                  استخدم لوحة الإدارة البرمجية الموجودة على الجانب الأيسر لإرفاق فيديو يوتيوب أو رفع فيديو مباشر للمشروع فوراً!
                </p>
              </div>
            )}
          </div>
          
          {/* Right Action/Admin Block */}
          <div style={{ 
            flex: '1 1 320px', 
            background: 'rgba(20, 20, 20, 0.8)', 
            padding: '35px', 
            borderRadius: '24px', 
            border: '1px solid rgba(138, 43, 226, 0.25)',
            boxShadow: 'inset 0 0 20px rgba(138, 43, 226, 0.05)',
            textAlign: 'right'
          }}>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '20px', fontWeight: 600 }}>التقنيات المستخدمة</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '40px', justifyContent: 'flex-start', flexDirection: 'row-reverse' }}>
              {project.tech.map((t, i) => (
                <span key={i} style={{ 
                  background: 'rgba(138, 43, 226, 0.1)', 
                  color: '#fff', 
                  padding: '8px 16px', 
                  borderRadius: '20px', 
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  border: '1px solid rgba(138, 43, 226, 0.2)'
                }}>
                  {t}
                </span>
              ))}
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <a 
                href={project.github && project.github !== '#' ? project.github : portfolioConfig.github} 
                target="_blank" 
                rel="noreferrer" 
                className="btn-primary" 
                style={{ justifyContent: 'center', padding: '14px 20px', fontSize: '0.95rem' }}
              >
                رؤية الكود على GitHub <FaGithub size={18} />
              </a>
            </div>
            

            
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetails;
