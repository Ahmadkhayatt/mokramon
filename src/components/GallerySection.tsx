import { useLanguage } from '@/contexts/LanguageContext';

const GallerySection = () => {
  const { t } = useLanguage();

  const images = [
    {
      url: 'https://natureconservancy-h.assetsadobe.com/is/image/content/dam/tnc/nature/en/photos/v/o/Volunteer_With_Plants_Sandy_Bressnar.jpg?crop=0%2C225%2C3861%2C2123&wid=1300&hei=715&scl=2.97',
      title: 'مساعدة المحتاجين',
    },
    {
      url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXyEp3hYBUUJA_ICCBgAzF5kM1bgGu_9AgyA&s',
      title: 'العمل الخيري',
    },
    {
      url: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600&h=400&fit=crop',
      title: 'التعاون المجتمعي',
    },
    {
      url: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop',
      title: 'دعم المشاريع',
    },
    {
      url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&h=400&fit=crop',
      title: 'رعاية الأطفال',
    },
    {
      url: 'https://www.wellspan.org/_next/image?url=https%3A%2F%2Fwellspan.bynder.com%2Fm%2F36df501fcd2ba936%2Fwebimage-892779842.png%3Fv%3D73c815b333825e24e698f0513a16e22dd296b3d4&w=3840&q=75',
      title: 'بناء المستقبل',
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">{t('galleryTitle')}</h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-primary via-gold to-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl card-shadow aspect-[4/3]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-primary-foreground font-bold text-lg">{image.title}</h3>
              </div>

              {/* Corner decoration */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gold/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
