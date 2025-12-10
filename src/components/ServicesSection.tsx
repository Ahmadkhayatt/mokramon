import { useLanguage } from '@/contexts/LanguageContext';
import { Briefcase, Rocket, Wallet, MessageCircle } from 'lucide-react';

const ServicesSection = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Briefcase,
      title: t('jobOpportunity'),
      description: 'نساعدك في إيجاد فرصة عمل مناسبة لخبراتك ومهاراتك',
      descriptionEn: 'We help you find a suitable job opportunity for your skills',
      color: 'from-purple-medium to-primary',
    },
    {
      icon: Rocket,
      title: t('projectSupport'),
      description: 'دعم مشروعك الخاص وتوفير الموارد اللازمة للنجاح',
      descriptionEn: 'Support your project and provide resources for success',
      color: 'from-primary to-purple-dark',
    },
    {
      icon: Wallet,
      title: t('financialLoan'),
      description: 'قروض ميسرة بدون فوائد لمساعدتك على تحقيق أهدافك',
      descriptionEn: 'Interest-free loans to help achieve your goals',
      color: 'from-purple-dark to-purple-deep',
    },
    {
      icon: MessageCircle,
      title: t('consultation'),
      description: 'استشارات متخصصة من خبراء في مختلف المجالات',
      descriptionEn: 'Expert consultations in various fields',
      color: 'from-gold to-gold-light',
    },
  ];

  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">{t('services')}</h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-primary via-gold to-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-2xl p-8 card-shadow hover:shadow-xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
