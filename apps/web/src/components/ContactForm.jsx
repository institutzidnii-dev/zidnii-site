import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { submitForm } from '@/lib/submitForm.js';
import { useLanguage } from '@/context/LanguageContext.jsx';

const ContactForm = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitForm('contact', formData);
      toast.success(t('contactform_success_msg'));
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error(t('contactform_error_msg'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="name">{t('contactform_name_label')}</Label>
        <Input id="name" name="name" type="text" required value={formData.name} onChange={handleChange} className="mt-2 text-foreground" placeholder={t('contactform_name_placeholder')} />
      </div>

      <div>
        <Label htmlFor="email">{t('contactform_email_label')}</Label>
        <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} className="mt-2 text-foreground" placeholder={t('contactform_email_placeholder')} />
      </div>

      <div>
        <Label htmlFor="phone">{t('contactform_phone_label')}</Label>
        <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} className="mt-2 text-foreground" placeholder={t('contactform_phone_placeholder')} />
      </div>

      <div>
        <Label htmlFor="message">{t('contactform_message_label')}</Label>
        <Textarea id="message" name="message" required value={formData.message} onChange={handleChange} className="mt-2 min-h-[150px] text-foreground" placeholder={t('contactform_message_placeholder')} />
      </div>

      <Button type="submit" disabled={loading} className="w-full transition-all duration-200 active:scale-98">
        {loading ? t('contactform_loading_btn') : t('contactform_submit_btn')}
      </Button>
    </form>
  );
};
export default ContactForm;