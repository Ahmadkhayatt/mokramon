import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Send, CheckCircle } from 'lucide-react';

const ApplicationForm = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    motherName: '',
    birthPlace: '',
    birthDate: '',
    phone: '',
    email: '',
    passport: '',
    certificates: '',
    skills: '',
    experience: '',
    currentJob: '',
    requestType: '',
    requestDetails: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ ...prev, requestType: value }));
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Replace these with your actual EmailJS service ID, template ID, and public key
      // You can also use environment variables like import.meta.env.VITE_EMAILJS_SERVICE_ID
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

      // Prepare the template parameters directly from formData
      // Ensure your EmailJS template uses variables matching these keys:
      // {{fullName}}, {{motherName}}, {{birthPlace}}, {{birthDate}}, {{phone}}, 
      // {{email}}, {{passport}}, {{certificates}}, {{skills}}, {{experience}}, 
      // {{currentJob}}, {{requestType}}, {{requestDetails}}
      const templateParams = {
        ...formData,
        // Add any extra parameters if needed, e.g., to_email: 
      };

      await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        publicKey
      );

      setIsSubmitted(true);
      toast({
        title: language === 'ar' ? 'تم الإرسال' : 'Submitted',
        description: t('successMessage'),
      });
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast({
        title: language === 'ar' ? 'خطأ في الإرسال' : 'Submission Error',
        description: language === 'ar' ? 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.' : 'An error occurred while sending the request. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const requestTypes = [
    { value: 'job', label: t('jobOpportunity') },
    { value: 'project', label: t('projectSupport') },
    { value: 'loan', label: t('financialLoan') },
    { value: 'consultation', label: t('consultation') },
  ];

  if (isSubmitted) {
    return (
      <section id="form" className="py-24 bg-gradient-to-br from-purple-light to-background">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-card rounded-3xl p-12 card-shadow text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              {language === 'ar' ? 'تم الإرسال بنجاح!' : 'Successfully Submitted!'}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {t('successMessage')}
            </p>
            <Button
              onClick={() => setIsSubmitted(false)}
              className="mt-8 gradient-bg hover:opacity-90"
            >
              {language === 'ar' ? 'تقديم طلب جديد' : 'Submit New Request'}
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="form" className="py-24 bg-gradient-to-br from-purple-light to-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">{t('submitRequest')}</h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-primary via-gold to-primary rounded-full" />
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-3xl p-8 md:p-12 card-shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">{t('fullName')} *</label>
              <Input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="border-border focus:border-primary"
              />
            </div>

            {/* Mother Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">{t('motherName')} *</label>
              <Input
                name="motherName"
                value={formData.motherName}
                onChange={handleChange}
                required
                className="border-border focus:border-primary"
              />
            </div>

            {/* Birth Place */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">{t('birthPlace')} *</label>
              <Input
                name="birthPlace"
                value={formData.birthPlace}
                onChange={handleChange}
                required
                className="border-border focus:border-primary"
              />
            </div>

            {/* Birth Date */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">{t('birthDate')} *</label>
              <Input
                name="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={handleChange}
                required
                className="border-border focus:border-primary"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">{t('phone')} *</label>
              <Input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                required
                className="border-border focus:border-primary"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">{t('email')} *</label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="border-border focus:border-primary"
              />
            </div>

            {/* Passport */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-foreground">{t('passport')}</label>
              <Input
                name="passport"
                value={formData.passport}
                onChange={handleChange}
                className="border-border focus:border-primary"
              />
            </div>

            {/* Certificates */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-foreground">{t('certificates')} *</label>
              <Textarea
                name="certificates"
                value={formData.certificates}
                onChange={handleChange}
                required
                rows={3}
                className="border-border focus:border-primary resize-none"
              />
            </div>

            {/* Skills */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-foreground">{t('skills')} *</label>
              <Textarea
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                required
                rows={3}
                className="border-border focus:border-primary resize-none"
              />
            </div>

            {/* Experience */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-foreground">{t('experience')} *</label>
              <Textarea
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
                rows={3}
                className="border-border focus:border-primary resize-none"
              />
            </div>

            {/* Current Job */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-foreground">{t('currentJob')}</label>
              <Input
                name="currentJob"
                value={formData.currentJob}
                onChange={handleChange}
                className="border-border focus:border-primary"
              />
            </div>

            {/* Request Type */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-foreground">{t('requestType')} *</label>
              <Select onValueChange={handleSelectChange} required>
                <SelectTrigger className="border-border focus:border-primary">
                  <SelectValue placeholder={t('selectOption')} />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {requestTypes.map(type => (
                    <SelectItem key={type.value} value={type.label}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Request Details */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-foreground">{t('requestDetails')} *</label>
              <Textarea
                name="requestDetails"
                value={formData.requestDetails}
                onChange={handleChange}
                required
                rows={5}
                className="border-border focus:border-primary resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8 flex justify-center">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="gradient-bg hover:opacity-90 text-primary-foreground px-12 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3"
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
              {t('submit')}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ApplicationForm;
