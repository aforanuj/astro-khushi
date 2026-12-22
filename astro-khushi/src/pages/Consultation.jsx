import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Check, ChevronDown, Clock3, Heart, Info, Video } from 'lucide-react';
import { PageTitle } from '../components/Layout';
import { services } from '../data/content';

const getToday = () => { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`; };
const initForm = {name: '', email: '', phone: '', date: '', time: '', format: 'Video call', message: '', consent: false};

export default function Consultation() {
  const [searchParams] = useSearchParams();
  const initial = services.some(s => s.id === searchParams.get('service')) ? searchParams.get('service') : services[0].id;
  const [selectedId, setSelectedId] = useState(initial);
  const [form, setForm] = useState(initForm);
  const [sent, setSent] = useState(false);
  const chosen = useMemo(() => services.find(s => s.id === selectedId) || services[0], [selectedId]);
  const update = (key, value) => setForm(prev => ({...prev, [key]: value}));
  const submit = event => { event.preventDefault(); if (!event.currentTarget.reportValidity()) return; setSent(true); window.scrollTo({top: 260, behavior: 'smooth'}); };

  return (
    <>
      <PageTitle eyebrow="A MOMENT FOR YOU" title={<>Let's make space for <em>clarity.</em></>} description="Choose the conversation you'd like to have, then share your preferred time and a few details." center/>
      <section className="section booking-section">
        <div className="container booking-container">
          <div className="booking-intro"><div><span className="step-indicator">01 <span/> 02</span><h2>Begin with an <em>intention.</em></h2><p>Select the kind of guidance you're interested in. These are sample offerings—final services, prices, and availability will be confirmed before bookings go live.</p></div><div className="booking-icon"><CalendarDays size={35}/></div></div>

          {!sent ? <>
            <div className="booking-card">
              <h3>01 — Choose your session</h3>
              <p className="form-intro">What would you like to explore?</p>
              <div className="booking-service-grid">
                {services.map(service => <button type="button" key={service.id} className={`booking-service-option ${selectedId === service.id ? 'selected' : ''}`} onClick={() => setSelectedId(service.id)} aria-pressed={selectedId === service.id}><span className="booking-radio">{selectedId === service.id && <Check size={14}/>}</span><span><strong>{service.name}</strong><small>{service.duration}</small></span></button>)}
              </div>
              <div className="booking-note"><Info size={17}/><span>Session times and durations are illustrative. This form does not check live availability.</span></div>
            </div>
            <form className="booking-card booking-form" onSubmit={submit}>
              <h3>02 — Tell us a little about you</h3>
              <p className="form-intro">A few details help us understand your preferred session.</p>
              <div className="form-grid">
                <label className="field"><span>Full name <b>*</b></span><input required maxLength={80} autoComplete="name" placeholder="Your full name" value={form.name} onChange={e => update('name', e.target.value)}/></label>
                <label className="field"><span>Email address <b>*</b></span><input required type="email" maxLength={120} autoComplete="email" placeholder="you@example.com" value={form.email} onChange={e => update('email', e.target.value)}/></label>
                <label className="field"><span>Phone number <small>(optional)</small></span><input type="tel" maxLength={25} autoComplete="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => update('phone', e.target.value)}/></label>
                <label className="field"><span>Preferred date <b>*</b></span><input type="date" required min={getToday()} value={form.date} onChange={e => update('date', e.target.value)}/></label>
                <label className="field"><span>Preferred time <b>*</b></span><span className="select-wrap"><select required value={form.time} onChange={e => update('time', e.target.value)}><option value="">Select a window</option><option>Morning (9 AM–12 PM)</option><option>Afternoon (12–5 PM)</option><option>Evening (5–9 PM)</option></select><ChevronDown size={17}/></span></label>
                <label className="field"><span>Session preference</span><span className="select-wrap"><select value={form.format} onChange={e => update('format', e.target.value)}><option>Video call</option><option>Phone call</option></select><ChevronDown size={17}/></span></label>
                <label className="field field-full"><span>What's on your mind? <small>(optional)</small></span><textarea rows={4} maxLength={1500} placeholder="Anything you'd like to share ahead of time..." value={form.message} onChange={e => update('message', e.target.value)}/></label>
              </div>
              <label className="check-field"><input type="checkbox" required checked={form.consent} onChange={e => update('consent', e.target.checked)}/><span>I understand this is a website demo; no booking will be placed or personal details sent. <b>*</b></span></label>
              <div className="form-footer"><span><Clock3 size={16}/> No live availability or payment connection yet</span><button type="submit" className="button button-primary">Preview my request <ArrowRight size={18}/></button></div>
            </form>
          </> : <div className="success-panel"><span className="success-icon"><Check size={34}/></span><span className="eyebrow"><span className="eyebrow-star">✦</span> REQUEST PREVIEW</span><h2>Your intention is <em>noted.</em></h2><p>This is a demonstration confirmation. <strong>No request was sent and no appointment was booked.</strong> When a booking service is connected, this step can send the request and confirm availability.</p><div className="summary-card"><span>Session</span><strong>{chosen.name}</strong><span>Preferred date</span><strong>{form.date}</strong><span>Time window</span><strong>{form.time}</strong><span>Format</span><strong>{form.format}</strong></div><button className="button button-outline" type="button" onClick={() => {setSent(false); setForm(initForm);}}><ArrowLeft size={18}/> Start over</button></div>}
          <div className="booking-aside"><div><Heart size={21}/><span>Gentle, considered guidance</span></div><div><Video size={21}/><span>Online session preferences</span></div><div><CalendarDays size={21}/><span>Scheduling integration ready</span></div></div>
        </div>
      </section>
    </>
  );
}
