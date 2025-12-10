import { useLanguage } from '@/contexts/LanguageContext';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-30"
          poster="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920"
        >
          <source
            src="https://videos.pexels.com/video-files/2547390/2547390-uhd_2732_1440_30fps.mp4"
            type="video/mp4"
          />
        </video>
        {/* Video Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-deep/90 via-purple-dark/85 to-primary/80" />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden z-[1]">
        <div className="absolute top-20 left-10 w-64 h-64 bg-purple-medium/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float animation-delay-400" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Logo */}
        <div className="mb-6 animate-fade-in-up">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold/20 border-2 border-gold/40 backdrop-blur-sm">
            <span className="font-amiri text-3xl font-bold text-gold">م</span>
          </div>
        </div>
        {/* Quranic Verse */}
        <div className="mb-8 animate-fade-in-up">
          <div className="inline-block px-6 py-2 rounded-full bg-gold/20 border border-gold/30 mb-6">
            <span className="text-gold-light text-sm font-medium">بسم الله الرحمن الرحيم</span>
          </div>
          <h1 className="verse-text text-gold-light mb-4">
            {t('verse')}
          </h1>
          <div className="w-32 h-1 mx-auto bg-gradient-to-r from-transparent via-gold to-transparent rounded-full" />
        </div>

        {/* Site Name */}
        <div className="mb-8 animate-fade-in-up animation-delay-200">
          <h2 className="text-4xl md:text-6xl font-bold text-primary-foreground font-cairo mb-4">
            {t('siteName')}
          </h2>
        </div>

        {/* Slogan */}
        <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-400">
          {t('slogan')}
        </p>


      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
