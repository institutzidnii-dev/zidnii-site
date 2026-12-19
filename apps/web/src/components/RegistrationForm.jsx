import React, { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup } from '@/components/ui/select.jsx';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group.jsx';
import { toast } from 'sonner';
import { submitForm } from '@/lib/submitForm.js';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext.jsx';

const RegistrationForm = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    level: '',
    course: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    
    if (!formData.level) {
      toast.error(t('registrationform_error_level'));
      return;
    }
    
    if (!formData.course) {
      toast.error(t('registrationform_error_course'));
      return;
    }

    setLoading(true);
    try {
      await submitForm('registration', formData);
      setSubmittedData(formData);
      setSubmitted(true);
      toast.success(t('registrationform_success_msg'));
      setFormData({
        name: '',
        email: '',
        phone: '',
        level: '',
        course: ''
      });
    } catch (error) {
      console.error('Error submitting registration:', error);
      toast.error(t('registrationform_error_msg'));
    } finally {
      setLoading(false);
    }
  };

  const courseLabels = {
    'Arabe_debutant': t('course_arabe_debutant'),
    'Arabe_avance': t('course_arabe_avance'),
    'Tajwid': t('course_tajwid'),
    'Memorisation_du_Coran': t('course_coran'),
    'Cours_enfants': t('course_enfants')
  };

  const levelLabels = {
    'Debutant': t('level_debutant'),
    'Intermediaire': t('level_intermediaire'),
    'Avance': t('level_avance')
  };

  if (submitted && submittedData) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-secondary rounded-2xl p-8 text-center">
        <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
        <h3 className="text-2xl font-semibold mb-4 text-secondary-foreground">{t('registrationform_confirm_title')}</h3>
        <div className="bg-card rounded-xl p-6 text-left space-y-3 mb-6 border border-border">
          <p className="text-card-foreground"><span className="font-semibold">{t('contactform_name_label').replace('*', '')}</span> {submittedData.name}</p>
          <p className="text-card-foreground"><span className="font-semibold">{t('contactform_email_label').replace('*', '')}</span> {submittedData.email}</p>
          <p className="text-card-foreground"><span className="font-semibold">{t('contactform_phone_label')} :</span> {submittedData.phone}</p>
          <p className="text-card-foreground"><span className="font-semibold">{t('registrationform_level_label').replace('*', '')}</span> {levelLabels[submittedData.level]}</p>
          <p className="text-card-foreground"><span className="font-semibold">{t('registrationform_course_label').replace('*', '')}</span> {courseLabels[submittedData.course]}</p>
        </div>
        <p className="text-secondary-foreground mb-6">{t('registrationform_confirm_desc')}</p>
        <Button onClick={() => setSubmitted(false)} variant="outline">
          {t('registrationform_new_btn')}
        </Button>
      </motion.div>
    );
  }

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
        <Input id="phone" name="phone" type="tel" required value={formData.phone} onChange={handleChange} className="mt-2 text-foreground" placeholder={t('contactform_phone_placeholder')} />
      </div>

      <div>
        <Label htmlFor="level">{t('registrationform_level_label')}</Label>
        <Select value={formData.level ? formData.level : undefined} onValueChange={(value) => handleSelectChange('level', value)}>
          <SelectTrigger className="mt-2 text-foreground">
            <SelectValue placeholder={t('registrationform_level_placeholder')} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="Debutant">{t('level_debutant')}</SelectItem>
              <SelectItem value="Intermediaire">{t('level_intermediaire')}</SelectItem>
              <SelectItem value="Avance">{t('level_avance')}</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="mb-3 block">{t('registrationform_course_label')}</Label>
        <RadioGroup value={formData.course ? formData.course : undefined} onValueChange={(value) => handleSelectChange('course', value)} className="space-y-3">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Arabe_debutant" id="arabe_debutant" />
            <Label htmlFor="arabe_debutant" className="font-normal cursor-pointer text-foreground">{t('course_arabe_debutant')}</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Arabe_avance" id="arabe_avance" />
            <Label htmlFor="arabe_avance" className="font-normal cursor-pointer text-foreground">{t('course_arabe_avance')}</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Tajwid" id="tajwid" />
            <Label htmlFor="tajwid" className="font-normal cursor-pointer text-foreground">{t('course_tajwid')}</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Memorisation_du_Coran" id="memorisation" />
            <Label htmlFor="memorisation" className="font-normal cursor-pointer text-foreground">{t('course_coran')}</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Cours_enfants" id="cours_enfants" />
            <Label htmlFor="cours_enfants" className="font-normal cursor-pointer text-foreground">{t('course_enfants')}</Label>
          </div>
        </RadioGroup>
      </div>

      <Button type="submit" disabled={loading} className="w-full transition-all duration-200 active:scale-98">
        {loading ? t('registrationform_loading_btn') : t('registrationform_submit_btn')}
      </Button>
    </form>
  );
};

export default RegistrationForm;