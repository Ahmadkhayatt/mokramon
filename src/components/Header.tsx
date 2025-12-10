import { useLanguage } from '@/contexts/LanguageContext';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center shadow-lg">
              <span className="text-primary-foreground font-amiri text-xl font-bold">م</span>
            </div>
            <span className="font-amiri text-2xl font-bold gradient-text">{t('siteName')}</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              {t('home')}
            </a>
            <a href="#services" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              {t('services')}
            </a>
            <a href="#about" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              {t('aboutUs')}
            </a>
            <a href="#gallery" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              {t('gallery')}
            </a>
            <a href="#form" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              {t('submitRequest')}
            </a>
          </nav>

          {/* Language Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
            className="flex items-center gap-2 border-primary/30 hover:bg-primary/10"
          >
            <Globe className="w-4 h-4" />
            <span>{language === 'ar' ? 'EN' : 'عربي'}</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
