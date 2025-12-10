import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, Users, Target, Shield } from 'lucide-react';

const AboutSection = () => {
  const { t } = useLanguage();

  const features = [
    { icon: Heart, title: 'الإنسانية', titleEn: 'Humanity' },
    { icon: Users, title: 'التعاون', titleEn: 'Cooperation' },
    { icon: Target, title: 'الهدف', titleEn: 'Purpose' },
    { icon: Shield, title: 'الأمانة', titleEn: 'Trust' },
  ];

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">{t('aboutTitle')}</h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-primary via-gold to-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-lg text-foreground leading-relaxed">
              {t('aboutText')}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t('aboutMission')}
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <span className="font-medium text-foreground">{feature.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Central circle */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-gold/20 animate-pulse-glow" />
              
              {/* Inner content */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-purple-dark to-primary flex items-center justify-center">
                <div className="text-center text-primary-foreground">
                  <div className="font-amiri text-4xl mb-2">مكرمون</div>
                  <div className="text-sm opacity-80">كرامة الإنسان</div>
                </div>
              </div>

              {/* Orbiting elements */}
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="absolute w-12 h-12 rounded-full gradient-bg flex items-center justify-center animate-float"
                  style={{
                    top: `${50 + 45 * Math.sin((i * Math.PI) / 2)}%`,
                    left: `${50 + 45 * Math.cos((i * Math.PI) / 2)}%`,
                    transform: 'translate(-50%, -50%)',
                    animationDelay: `${i * 200}ms`,
                  }}
                >
                  {React.createElement(features[i].icon, { className: 'w-6 h-6 text-primary-foreground' })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
export default AboutSection;
