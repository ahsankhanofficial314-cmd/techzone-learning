import { createContext, useState } from 'react';

export const RegionContext = createContext();

const translations = {
  'English': {
    courses: 'Courses', students: 'Students', about: 'About', contact: 'Contact', login: 'Login', register: 'Register',
    hero_1: 'Global Standards.', hero_2: 'Local Excellence.',
    hero_desc: 'Oxford-standard curriculum designed for the international classroom. Techzone-Learning empowers students with learning paths that open doors to top universities globally.',
    browse_courses: 'BROWSE ALL COURSES', learn_more: 'LEARN MORE', Home_jsx: ''
  },
  'Español': {
    courses: 'Cursos', students: 'Estudiantes', about: 'Nosotros', contact: 'Contacto', login: 'Acceso', register: 'Registro',
    hero_1: 'Estándares Globales.', hero_2: 'Excelencia Local.',
    hero_desc: 'Plan de estudios a nivel de Oxford diseñado para el aula internacional. Techzone empodera a los estudiantes con rutas de aprendizaje.',
    browse_courses: 'VER TODOS LOS CURSOS', learn_more: 'SABER MÁS'
  },
  'Français': {
    courses: 'Cours', students: 'Étudiants', about: 'À propos', contact: 'Contact', login: 'Connexion', register: 'S\'inscrire',
    hero_1: 'Normes Mondiales.', hero_2: 'Excellence Locale.',
    hero_desc: 'Programme d\'études de niveau Oxford conçu pour la salle de classe internationale. Techzone offre des parcours d\'apprentissage mondiaux.',
    browse_courses: 'PARCOURIR LES COURS', learn_more: 'EN SAVOIR PLUS'
  },
  'Deutsch': {
    courses: 'Kurse', students: 'Studenten', about: 'Über uns', contact: 'Kontakt', login: 'Anmelden', register: 'Registrieren',
    hero_1: 'Globale Standards.', hero_2: 'Lokale Exzellenz.',
    hero_desc: 'Lehrplan auf Oxford-Niveau, entwickelt für das internationale Klassenzimmer. Techzone bietet weltweite Lernpfade.',
    browse_courses: 'ALLE KURSE ANSEHEN', learn_more: 'MEHR ERFAHREN'
  },
  'العربية': {
    courses: 'الدورات', students: 'الطلاب', about: 'حول', contact: 'اتصل بنا', login: 'تسجيل الدخول', register: 'تسجيل',
    hero_1: 'المعايير العالمية.', hero_2: 'التميز المحلي.',
    hero_desc: 'منهج بمستوى أكسفورد مصمم للفصول الدراسية الدولية. تقدم Techzone مسارات تعلم عالمية.',
    browse_courses: 'تصفح جميع الدورات', learn_more: 'تعلم المزيد'
  },
  '中文': {
    courses: '课程', students: '学生', about: '关于', contact: '联系', login: '登录', register: '注册',
    hero_1: '全球标准。', hero_2: '本地卓越。',
    hero_desc: '为国际课堂设计的牛津标准课程。Techzone为学生提供通向全球顶尖大学的学习路径。',
    browse_courses: '浏览所有课程', learn_more: '了解更多'
  },
  '日本語': {
    courses: 'コース', students: '学生', about: '概要', contact: '連絡先', login: 'ログイン', register: '登録',
    hero_1: 'グローバル基準。', hero_2: 'ローカルの卓越性。',
    hero_desc: '国際的な教室のために設計されたオックスフォード基準のカリキュラム。',
    browse_courses: 'すべてのコースを見る', learn_more: '詳細を見る'
  },
  '한국어': {
    courses: '과정', students: '학생', about: '소개', contact: '연락처', login: '로그인', register: '등록',
    hero_1: '글로벌 표준.', hero_2: '현지의 우수성.',
    hero_desc: '국제 교실을 위해 설계된 옥스포드 수준의 커리큘럼입니다.',
    browse_courses: '모든 과정 찾아보기', learn_more: '더 알아보기'
  }
};

export const RegionProvider = ({ children }) => {
  const [selectedRegion, setSelectedRegion] = useState({ country: 'United Kingdom', language: 'English (UK)' });

  // Helper to resolve generic English for the English variations
  const getBaseLanguage = (langStr) => {
    if (langStr.includes('English')) return 'English';
    return langStr;
  };

  const t = (key) => {
    const lang = getBaseLanguage(selectedRegion.language);
    const dict = translations[lang] || translations['English'];
    return dict[key] || translations['English'][key] || key;
  };

  return (
    <RegionContext.Provider value={{ selectedRegion, setSelectedRegion, t }}>
      {children}
    </RegionContext.Provider>
  );
};
