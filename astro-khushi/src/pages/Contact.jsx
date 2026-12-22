import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Clock3, Mail, MapPin, MessageCircle, RotateCcw } from 'lucide-react';
import { PageTitle } from '../components/Layout';
import { site } from '../data/content';

const fresh = {name: '', email: '', subject: '', message: ''};
export default function Contact() {
  const [form, setForm] = useState(fresh);
  const [sent, setSent] = useState(false);
  const update = (key, value) => setForm(prev => ({...prev, [key]: value}));
  const submit = event => {event.preventDefault(); if (!event.currentTarget.reportValidity()) return; setSent(true); window.scrollTo({top: 180, behavior: 'smooth'});};
  return <>
    <PageTitle eyebrow="WE'D LOVE TO HEAR FROM YOU" title={<>Let's <em>connect.</em></>} description="Have a question, a thought, or a little curiosity? We're glad you're here. Reach out and say hello." center/>
    <section className="section contact-section"><div className="container contact-grid">
      <div className="contact-side"><span className="eyebrow"><span className="eyebrow-star">✦</span> SAY HELLO</span><h2>Every good conversation begins <em>somewhere.</em></h2><p>Whether you're curious about a reading, wondering what to expect, or simply want to get in touch, we'd love to know what's on your mind.</p>
        <div className="contact-details">
          <div className="contact-detail"><span className="contact-detail-icon"><Mail size={20}/></span><div><strong>Email us</strong>{site.contactEmail ? <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> : <small>Email address to be added</small>}</div></div>
          <div className="contact-detail"><span className="contact-detail-icon"><MessageCircle size={20}/></span><div><strong>WhatsApp</strong>{site.whatsappNumber ? <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={14}/></a> : <small>WhatsApp details to be added</small>}</div></div>
          <div className="contact-detail"><span className="contact-detail-icon"><Clock3 size={20}/></span><div><strong>Session hours</strong><small>Availability will be confirmed</small></div></div>
        </div>
        <div className="contact-quote">“There is no question too small to begin with.” <span>✧</span></div>
      </div>
      <div className="contact-card">{!sent ? <form onSubmit={submit}><span className="eyebrow"><span className="eyebrow-star">✦</span> WRITE TO US</span><h2>Send a message</h2><p className="form-intro">Share what's on your mind. We’ll connect this form to a live inbox before launch.</p>
          <label className="field"><span>Your name <b>*</b></span><input required maxLength={80} autoComplete="name" placeholder="Your name" value={form.name} onChange={e => update('name', e.target.value)}/></label>
          <label className="field"><span>Email address <b>*</b></span><input required type="email" maxLength={120} autoComplete="email" placeholder="you@example.com" value={form.email} onChange={e => update('email', e.target.value)}/></label>
          <label className="field"><span>What is this about?</span><span className="select-wrap"><select value={form.subject} onChange={e => update('subject', e.target.value)}><option value="">Select a topic (optional)</option><option>Consultation enquiry</option><option>General question</option><option>Collaboration</option><option>Other</option></select></span></label>
          <label className="field"><span>Your message <b>*</b></span><textarea required maxLength={2000} rows={5} placeholder="Tell us a little about your question..." value={form.message} onChange={e => update('message', e.target.value)}/></label>
          <div className="booking-note"><Mail size={16}/><span>Demo only. This form will not email your message until a backend is connected.</span></div>
          <button className="button button-primary full-button" type="submit">Preview message <ArrowRight size={17}/></button>
        </form> : <div className="feedback-success"><span className="success-icon"><Check size={34}/></span><h2>Message <em>previewed.</em></h2><p>Your message hasn't been sent. This is a demo confirmation, ready for a real contact integration.</p><button className="button button-outline" type="button" onClick={() => {setSent(false);setForm(fresh);}}><RotateCcw size={17}/> Write another</button></div>}</div>
    </div></section>
    <section className="section contact-bottom"><div className="container contact-bottom-panel"><div><span className="eyebrow"><span className="eyebrow-star">✦</span> PREFER TO START HERE?</span><h2>Find a session that <em>feels right.</em></h2></div><Link to="/consultation" className="button button-outline">Explore consultations <ArrowUpRight size={17}/></Link></div></section>
  </>;
}
