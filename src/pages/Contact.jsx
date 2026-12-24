import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, MapPin, Mail, Phone } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/lib/siteNav';
import { CONTACT } from '@/lib/contact';

const INTERESTS = [...PRODUCT_CATEGORIES.map((c) => c.menu), 'Private Viewing', 'General Inquiry'];
const INPUT = 'w-full bg-transparent border-b border-secondary/60 py-3 font-body text-sm focus:outline-none focus:border-foreground transition-colors';

export default function Contact() {
  const [params] = useSearchParams();
  const product = params.get('product');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    interest: 'General Inquiry',
    message: product ? `I'd like to learn more about ${product}.` : '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto | error
  const [mailto, setMailto] = useState('');

  const updateField = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!CONTACT.formEndpoint) {
      // No form service set up yet: open the visitor's email app with the inquiry filled in.
      const body = [
        `Name: ${form.name}`, `Email: ${form.email}`, form.phone && `Phone: ${form.phone}`,
        form.company && `Company: ${form.company}`, `Interest: ${form.interest}`, '', form.message,
      ].filter((l) => l !== false && l !== '').join('\n');
      const href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Website inquiry — ' + form.interest)}&body=${encodeURIComponent(body)}`;
      setMailto(href);
      window.location.href = href;
      setStatus('mailto');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(CONTACT.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'mailto') {
    return (
      <div className="pt-20 md:pt-24 min-h-screen flex items-center justify-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center px-6 max-w-md">
          <div className="w-12 h-12 rounded-full border border-foreground flex items-center justify-center mx-auto mb-6">
            <Mail size={20} />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-light tracking-[0.04em] mb-4">One last step</h2>
          <p className="font-body text-sm text-muted-foreground leading-relaxed">
            Your email app should have opened with your message ready. Press send there and we will be in touch shortly.
          </p>
          <p className="font-body text-sm text-muted-foreground leading-relaxed mt-4">
            Didn't open? Email us at{' '}
            <a href={`mailto:${CONTACT.email}`} className="text-foreground underline underline-offset-4">{CONTACT.email}</a>{' '}
            or call {CONTACT.phone}.
          </p>
          <div className="flex items-center justify-center gap-6 mt-8">
            <a href={mailto} className="font-body text-[12px] tracking-[0.15em] uppercase border border-foreground px-6 py-3 hover:bg-foreground hover:text-background transition-all duration-300">
              Open email again
            </a>
            <button onClick={() => setStatus('idle')} className="font-body text-[12px] tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground">
              Back to form
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (status === 'sent') {
    return (
      <div className="pt-20 md:pt-24 min-h-screen flex items-center justify-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center px-6">
          <div className="w-12 h-12 rounded-full border border-foreground flex items-center justify-center mx-auto mb-6">
            <Check size={20} />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-light tracking-[0.04em] mb-4">Thank You</h2>
          <p className="font-body text-sm text-muted-foreground max-w-sm mx-auto">
            We have received your inquiry and will be in touch shortly
            to arrange your experience.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 md:pt-24 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="py-12 md:py-16">
          <h1 className="font-heading text-4xl md:text-6xl font-normal tracking-[0.04em]">Get In Touch</h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 pb-16 md:pb-24">
          <div className="md:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="font-body text-[11px] tracking-[0.15em] uppercase text-muted-foreground block mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className={INPUT}
                  />
                </div>
                <div>
                  <label className="font-body text-[11px] tracking-[0.15em] uppercase text-muted-foreground block mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className={INPUT}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="font-body text-[11px] tracking-[0.15em] uppercase text-muted-foreground block mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className={INPUT}
                  />
                </div>
                <div>
                  <label className="font-body text-[11px] tracking-[0.15em] uppercase text-muted-foreground block mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    className={INPUT}
                  />
                </div>
              </div>

              <div>
                <label className="font-body text-[11px] tracking-[0.15em] uppercase text-muted-foreground block mb-2">Interest</label>
                <select value={form.interest} onChange={(e) => updateField('interest', e.target.value)} className={INPUT + ' appearance-none'}>
                  {INTERESTS.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>

              <div>
                <label className="font-body text-[11px] tracking-[0.15em] uppercase text-muted-foreground block mb-2">Message *</label>
                <textarea required rows={5} value={form.message} onChange={(e) => updateField('message', e.target.value)} className={INPUT + ' resize-none'} />
              </div>

              {status === 'error' && (
                <p className="font-body text-sm text-red-700">
                  Something went wrong sending your message. Please email us at {CONTACT.email}.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="font-body text-[12px] tracking-[0.15em] uppercase border border-foreground px-10 py-4 hover:bg-foreground hover:text-background transition-all duration-300 disabled:opacity-50"
              >
                {status === 'sending' ? 'Sending...' : 'Send Inquiry'}
              </button>
            </form>
          </div>

          <div className="md:col-span-5 md:pt-8">
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={14} className="text-muted-foreground" />
                  <span className="font-body text-[11px] tracking-[0.15em] uppercase text-muted-foreground">Showroom</span>
                </div>
                <p className="font-body text-sm font-medium leading-relaxed">
                  {CONTACT.addressLines.map((l, i) => <span key={i}>{l}<br /></span>)}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Mail size={14} className="text-muted-foreground" />
                  <span className="font-body text-[11px] tracking-[0.15em] uppercase text-muted-foreground">Email</span>
                </div>
                <a href={`mailto:${CONTACT.email}`} className="font-body text-sm font-medium hover:opacity-70">{CONTACT.email}</a>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Phone size={14} className="text-muted-foreground" />
                  <span className="font-body text-[11px] tracking-[0.15em] uppercase text-muted-foreground">Phone</span>
                </div>
                <p className="font-body text-sm font-medium">{CONTACT.phone}</p>
              </div>
              <div className="border-t border-secondary/60 pt-8 mt-8">
                <p className="font-heading text-xl font-light tracking-[0.03em] mb-2">By Appointment</p>
                <p className="font-body text-sm text-foreground/70 leading-relaxed">
                  Private viewings available Monday through Saturday.
                  Contact us to arrange your personal consultation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
