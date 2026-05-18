/**
 * ZIAD AHMED PORTFOLIO CONFIGURATION
 * 
 * قم بتعديل هذا الملف لتحديث بياناتك الشخصية، روابط الاتصال،
 * أرقام الواتساب، وحساباتك وصورتك الشخصية بسهولة في كل الموقع.
 */

export const portfolioConfig = {
  // General Info - معلومات عامة
  name: "ZIAD Ahmed",
  title: "Full-Stack Developer",
  tagline: "أهلاً بك، أنا",
  subtitle: "أقوم ببناء تطبيقات ويب حديثة، سريعة وقابلة للتوسع بأكواد برمجية نظيفة وتجربة مستخدم استثنائية.",
  location: "جمهورية مصر العربية",
  cvDownloadLink: "/Ziad_Ahmed_Cv.pdf", // رابط ملف الـ PDF الخاص بسيرتك الذاتية

  // Contact Information - معلومات الاتصال (يمكنك تعديلها من هنا بسهولة!)
  email: "ziadahmed.Developer@gmail.com",
  phone: "+201097188298",
  whatsappLink: "https://wa.me/201097188298", // رابط الواتساب المباشر الخاص بك
  linkedin: "https://www.linkedin.com/in/ziad-ahmed-b3b341347/",
  github: "https://github.com/ziadahmeddeveloper-ops",

  // Visual Assets - الصور
  portraitImage: "/Me.jpeg",

  // Stats Card Data - بطاقات الإحصائيات (عربي)
  stats: [
    { value: '2+', label: 'سنوات من الخبرة' },
    { value: '10+', label: 'مشاريع مكتملة' },
    { value: '1000+', label: 'ساعة من البرمجة' },
    { value: 'مستمر', label: 'في التعلم والتطور' }
  ],

  // Projects List - قائمة المشاريع وتفاصيلها وفيديوهاتها
  // يمكنك تغيير الفيديوهات والصور والنبذ التعريفية لكل مشروع من هنا مباشرة!
  projects: [
    {
      id: 'noir-essence',
      title: 'NOIR Essence',
      category: 'Full-Stack',
      description: 'منصة تجارة إلكترونية فاخرة مخصصة للعطور، مع واجهة مستخدم ناعمة وراقية، ونظام متكامل لتجربة التسوق الحديثة، وإجراءات مصادقة المستخدمين، ولوحة تحكم شاملة للمبيعات والمخزون، وتصميم متجاوب بالكامل مع كافة الأجهزة.',
      features: [
        'نظام كامل للمصادقة وتأمين حسابات المستخدمين باستخدام رموز JWT',
        'عربة تسوق تفاعلية وعملية دفع سهلة وسلسة',
        'لوحة تحكم إدارية متقدمة لإدارة وتتبع المخزون وحجم المبيعات اليومية',
        'واجهة مستخدم زجاجية متجاوبة (Glassmorphism UI) بتأثيرات بصرية مخصصة',
        'تتبع سجل الطلبات الكامل من خلال لوحة تحكم حساب المشتري'
      ],
      tech: ['React', 'Node.js', 'Express.js', 'MySQL'],
      live: '#',
      github: '#',
      images: [
        'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1200&q=80'
      ],
      videoUrl: 'https://www.youtube.com/watch?v=mdjBzbzGrT8'
    },
    {
      id: 'hero-gym',
      title: 'Hero Gym',
      category: 'Full-Stack',
      description: 'نظام متكامل لإدارة الصالات والمراكز الرياضية، يساعد في تتبع الاشتراكات، وجداول حصص التمارين الرياضية التفاعلية، وإدارة بيانات الأعضاء والمدربين، ونظام تسجيل الحضور، ومصمم لتسهيل المهام الإدارية للمشرفين.',
      features: [
        'تسجيل الأعضاء الجدد وتحديث الملفات الرياضية الشاملة بالتفصيل',
        'نظام حضور وغياب ذكي وتفاعلي متكامل مع رموز الاستجابة السريعة QR',
        'إدارة باقات وفئات الاشتراكات وتنبيهات التجديد التلقائي عبر البريد',
        'لوحة تحكم تحليلية ذكية لتقارير المبيعات والاشتراكات الشهرية والسنوية',
        'جدول زمني تفاعلي ومرن لتنظيم وتنسيق حصص التدريب الجماعية'
      ],
      tech: ['React', 'Node.js', 'MySQL', 'Tailwind'],
      live: '#',
      github: '#',
      images: [
        '/images/Hero.jpeg',
        '/images/Hero_2.jpeg',
        '/images/Hero_3.jpeg',
        '/images/Hero_4.jpeg',
        '/images/Hero_5.jpeg',
        '/images/Hero_6.jpeg'
      ],
      videoUrl: 'https://www.youtube.com/watch?v=zrG3xhp6liE'
    },
    {
      id: 'ai-cyber-defender',
      title: 'AI Cyber Defender',
      category: 'Full-Stack',
      description: 'نظام أمني متطور مدعوم بالذكاء الاصطناعي لرصد التهديدات السيبرانية وهجمات الشبكات في الوقت الفعلي، وتتبع اختراقات قواعد البيانات والمواقع، مع لوحة تحكم أمنية شاملة توضح تحليلات المخاطر والإنذارات المباشرة.',
      features: [
        'رصد الهجمات الإلكترونية وتحليل الثغرات الأمنية باستخدام خوارزميات الذكاء الاصطناعي',
        'لوحة تحكم إدارية تفاعلية مع نظام إنذارات صوتي ومرئي فوري عند حدوث اختراق أمني',
        'تأمين وحماية قواعد البيانات الحساسة وتتبع محاولات تسجيل الدخول والطلبات المشبوهة',
        'إنشاء وتصدير التقارير الأمنية والتحليلات الجنائية بصيغ متعددة وقابلة للتحميل',
        'تكامل كامل مع خوادم جدار الحماية (Firewall) لصد الهجمات وعمل حظر تلقائي للـ IP'
      ],
      tech: ['React', 'Node.js', 'Python', 'Flask', 'MySQL'],
      live: '#',
      github: '#',
      images: [
        'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1200&q=80'
      ],
      videoUrl: 'https://www.youtube.com/watch?v=MJXYHw_A6Wc'
    }
  ]
};
