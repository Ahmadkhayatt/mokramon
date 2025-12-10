import { useLanguage } from '@/contexts/LanguageContext';
import { MessageCircle, Facebook, Send } from 'lucide-react';

const Footer = () => {
  const { t, language } = useLanguage();

  const socialLinks = [
    { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/', color: 'hover:bg-green-500' },
    { icon: Facebook, label: 'Facebook', href: 'https://facebook.com/', color: 'hover:bg-blue-600' },
    { icon: Send, label: 'Telegram', href: 'https://t.me/', color: 'hover:bg-sky-500' },
  ];

  return (
    <footer className="bg-purple-deep text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo & Slogan */}
          <div className="text-center md:text-start">
            <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
              <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                <span className="text-purple-deep font-amiri text-xl font-bold">م</span>
              </div>
              <span className="font-amiri text-2xl font-bold text-gold">{t('siteName')}</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              {t('slogan')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="font-bold text-lg mb-4 text-gold">
              {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <nav className="space-y-2">
              <a href="#home" className="block text-primary-foreground/70 hover:text-gold transition-colors">
                {t('home')}
              </a>
              <a href="#services" className="block text-primary-foreground/70 hover:text-gold transition-colors">
                {t('services')}
              </a>
              <a href="#about" className="block text-primary-foreground/70 hover:text-gold transition-colors">
                {t('aboutUs')}
              </a>
              <a href="#form" className="block text-primary-foreground/70 hover:text-gold transition-colors">
                {t('submitRequest')}
              </a>
            </nav>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-end">
            <h4 className="font-bold text-lg mb-4 text-gold">{t('contactUs')}</h4>
            <div className="flex items-center gap-4 justify-center md:justify-end">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center transition-all duration-300 ${social.color} hover:text-white`}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-primary-foreground/50 text-sm">
              amgh1429@gmail.com
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center">
          <p className="text-primary-foreground/50 text-sm">
            {language === 'ar' 
              ? '© 2024 مكرمون. جميع الحقوق محفوظة.'
              : '© 2024 Mukarramoon. All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
