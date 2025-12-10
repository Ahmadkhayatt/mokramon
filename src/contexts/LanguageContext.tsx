import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'rtl' | 'ltr';
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    siteName: 'مكرمون',
    verse: 'فِي جَنَّاتٍ مُّكْرَمُونَ',
    slogan: 'مساعدة الإنسان بكرامة لأن الله كرم بني آدم بقوله (ولقد كرمنا بني آدم)',
    jobOpportunity: 'المساعدة بإيجاد وظيفة شاغرة أو عمل مطلوب',
    projectSupport: 'دعم مشروع صغير يبحث عن عمال',
    financialLoan: 'توفير داعمين لفكرة مشروع قابلة للتطبيق',
    consultation: 'تقديم استشارة',
    aboutUs: 'من نحن',
    contactUs: 'تواصل معنا',
    submitRequest: 'تقديم طلب',
    fullName: 'الاسم الثلاثي',
    motherName: 'اسم الأم',
    birthPlace: 'منطقة التولد',
    birthDate: 'تاريخ التولد',
    phone: 'رقم الهاتف',
    email: 'البريد الإلكتروني',
    passport: 'رقم جواز السفر (إن وجد)',
    certificates: 'الشهادات',
    skills: 'المهارات',
    experience: 'الخبرات',
    currentJob: 'العمل الحالي',
    requestType: 'عنوان الطلب',
    requestDetails: 'تفاصيل الطلب',
    submit: 'إرسال الطلب',
    successMessage: 'تم الإرسال بنجاح، سيتم التواصل معك لاحقاً حين ترتيب معلومات طلبك مع إحدى الشركات أو المؤسسات التي تطلب موظفين.',
    aboutTitle: 'من نحن',
    aboutText: 'مكرمون هي منصة خيرية تهدف إلى مساعدة الإنسان بكرامة واحترام. نؤمن بأن كل إنسان يستحق الفرصة للعيش بعزة وكرامة، ونسعى لتوفير فرص العمل والدعم المالي والاستشارات للمحتاجين.',
    aboutMission: 'رسالتنا هي بناء جسور التواصل بين أصحاب الخبرات والمؤسسات التي تحتاج إلى كفاءات، مع الحفاظ على كرامة الإنسان في كل خطوة.',
    galleryTitle: 'من أعمالنا',
    selectOption: 'اختر نوع الطلب',
    required: 'مطلوب',
    home: 'الرئيسية',
    services: 'خدماتنا',
    gallery: 'معرض الصور',
  },
  en: {
    siteName: 'Mukarramoon',
    verse: 'In Gardens, Honored',
    slogan: 'Helping humans with dignity because Allah honored mankind by saying "And We have certainly honored the children of Adam"',
    jobOpportunity: 'Help finding a job vacancy or required work',
    projectSupport: 'Support a small project looking for workers',
    financialLoan: 'Provide supporters for an applicable project idea',
    consultation: 'Consultation',
    aboutUs: 'About Us',
    contactUs: 'Contact Us',
    submitRequest: 'Submit Request',
    fullName: 'Full Name',
    motherName: "Mother's Name",
    birthPlace: 'Birth Place',
    birthDate: 'Birth Date',
    phone: 'Phone Number',
    email: 'Email',
    passport: 'Passport Number (if available)',
    certificates: 'Certificates',
    skills: 'Skills',
    experience: 'Experience',
    currentJob: 'Current Job',
    requestType: 'Request Type',
    requestDetails: 'Request Details',
    submit: 'Submit Request',
    successMessage: 'Successfully sent! We will contact you later when your request information is arranged with one of the companies or institutions that need employees.',
    aboutTitle: 'About Us',
    aboutText: 'Mukarramoon is a charitable platform aimed at helping people with dignity and respect. We believe that every human being deserves the opportunity to live with honor and dignity, and we strive to provide job opportunities, financial support, and consultations to those in need.',
    aboutMission: 'Our mission is to build bridges of communication between experienced individuals and institutions that need competencies, while preserving human dignity at every step.',
    galleryTitle: 'Our Work',
    selectOption: 'Select request type',
    required: 'Required',
    home: 'Home',
    services: 'Services',
    gallery: 'Gallery',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
