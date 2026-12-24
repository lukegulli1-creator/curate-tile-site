import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/lib/siteNav';
import { CONTACT } from '@/lib/contact';
import { MaskTitle, Eyebrow, EASE, GOLD } from '@/components/demo/kit';

const INTERESTS = [...PRODUCT_CATEGORIES.map((c) => c.menu), 'Private Viewing', 'General Inquiry'];

function Field({ label, as = 'input', value, onChange, required, type = 'text', rows }) {
  const [focus, setFocus] = useState(false);
  const up = focus || value;
  const El = as;
  return (
    <label className="relative block pt-6">
      <span
        className={`absolute left-0 font-body uppercase tracking-[0.18em] transition-all duration-300 pointer-events-none ${
          up ? 'top-0 text-[10px] text-muted-foreground' : 'top-9 text-[12px] text-foreground/50'
        }`}
      >
        {label}{required && ' *'}
      </span>
      <El
        type={type}
        rows={rows}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        className="w-full bg-transparent border-b border-foreground/20 py-3 font-heading text-2xl font-light focus:outline-none resize-none"
      />
      <span className={`absolute left-0 bottom-0 h-px w-full origin-left transition-transform duration-500 ${focus ? 'scale-x-100' : 'scale-x-0'}`} style={{ background: GOLD }} />
    </label>
  );
}

export default function DemoContact() {
  const [params] = useSearchParams();
  const product = params.get('product');
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '',
    interest: product ? 'General Inquiry' : 'Private Viewing',
    message: product ? `I'd like to learn more about ${product}.` : '',
  });
  const [status, setStatus] = useState('idle');
  const [mailto, setMailto] = useState('');
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!CONTACT.formEndpoint) {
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

  return (
    <div className="grid md:grid-cols-12 min-h-screen bg-background">
      {/* Photo side */}
      <div className="md:col-span-5 relative h-[60vh] md:h-screen md:sticky md:top-0 overflow-hidden">
        <motion.img
          src="/images/client/new/086-gem-glass-mosaic-focal-wall.jpg"
          alt="SICIS Gem Glass foyer wall"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: EASE }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
        <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 text-white space-y-6">
          <div>
            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-white/50 mb-2">Showroom</p>
            <p className="font-heading text-2xl font-light leading-snug">{CONTACT.addressLines.map((l, i) => <span key={i} className="block">{l}</span>)}</p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="font-body text-[10px] tracking-[0.25em] uppercase text-white/50 mb-2">Email</p>
              <a href={`mailto:${CONTACT.email}`} className="font-body text-sm hover:opacity-70 break-all">{CONTACT.email}</a>
            </div>
            <div>
              <p className="font-body text-[10px] tracking-[0.25em] uppercase text-white/50 mb-2">Phone</p>
              <p className="font-body text-sm">{CONTACT.phone}</p>
            </div>
          </div>
          <p className="font-body text-[12px] text-white/60 leading-relaxed border-t border-white/15 pt-6">
            By appointment · Private viewings available Monday through Saturday.
          </p>
        </div>
      </div>

      {/* Form side */}
      <div className="md:col-span-7 px-6 md:px-16 lg:px-24 pt-16 md:pt-44 pb-24">
        {status === 'mailto' ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-24">
            <Eyebrow>One last step</Eyebrow>
            <h2 className="font-heading font-light text-5xl md:text-6xl mt-6">Press send in <em className="italic">your email.</em></h2>
            <p className="font-body text-sm text-muted-foreground max-w-md mt-6 leading-relaxed">
              Your email app should have opened with your message ready. Didn't open? Email us at{' '}
              <a href={`mailto:${CONTACT.email}`} className="text-foreground underline underline-offset-4">{CONTACT.email}</a> or call {CONTACT.phone}.
            </p>
            <div className="flex items-center gap-6 mt-10">
              <a href={mailto} className="font-body text-[12px] tracking-[0.18em] uppercase bg-foreground text-background px-8 py-4 rounded-full hover:bg-[#2a2622] transition-colors">Open email again</a>
              <button onClick={() => setStatus('idle')} className="font-body text-[12px] tracking-[0.18em] uppercase text-muted-foreground hover:text-foreground">Back to form</button>
            </div>
          </motion.div>
        ) : status === 'sent' ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-24">
            <div className="w-14 h-14 rounded-full border border-foreground flex items-center justify-center mb-8"><Check size={22} /></div>
            <h2 className="font-heading font-light text-6xl">Thank you.</h2>
            <p className="font-body text-sm text-muted-foreground max-w-sm mt-5">
              We have received your inquiry and will be in touch shortly to arrange your experience.
            </p>
          </motion.div>
        ) : (
          <>
            <Eyebrow>Get in Touch</Eyebrow>
            <MaskTitle lines={["Let's talk", <>about your <em className="italic">space.</em></>]} className="font-heading font-light text-[3rem] md:text-[5.2rem] leading-[1] mt-6" />

            <form onSubmit={submit} className="mt-14 space-y-8">
              <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
                <Field label="Name" required value={form.name} onChange={set('name')} />
                <Field label="Email" type="email" required value={form.email} onChange={set('email')} />
                <Field label="Phone" type="tel" value={form.phone} onChange={set('phone')} />
                <Field label="Company" value={form.company} onChange={set('company')} />
              </div>

              <div>
                <p className="font-body text-[10px] tracking-[0.18em] uppercase text-muted-foreground mb-4">I'm interested in</p>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => set('interest')(i)}
                      className={`font-body text-[11px] tracking-[0.1em] px-4 py-2 rounded-full border transition-all duration-300 ${
                        form.interest === i ? 'bg-foreground text-background border-foreground' : 'border-foreground/20 hover:border-foreground'
                      }`}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </div>

              <Field label="Tell us about your project" as="textarea" rows={4} required value={form.message} onChange={set('message')} />

              {status === 'error' && (
                <p className="font-body text-sm text-red-700">Something went wrong sending your message. Please email us at {CONTACT.email}.</p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex items-center gap-4 font-body text-[12px] tracking-[0.18em] uppercase bg-foreground text-background pl-10 pr-3 py-3 rounded-full hover:bg-[#2a2622] transition-colors disabled:opacity-50"
              >
                {status === 'sending' ? 'Sending…' : 'Send Inquiry'}
                <span className="w-10 h-10 rounded-full bg-background text-foreground flex items-center justify-center transition-transform duration-500 group-hover:-rotate-45">
                  <ArrowRight size={16} />
                </span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
