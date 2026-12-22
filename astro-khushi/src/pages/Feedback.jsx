import { useState } from 'react';
import { ArrowRight, Check, Heart, LockKeyhole, MessageSquareHeart, RotateCcw, Star } from 'lucide-react';
import { PageTitle } from '../components/Layout';

const fresh = {name: '', email: '', rating: 0, message: '', share: false};
export default function Feedback() {
  const [form, setForm] = useState(fresh);
  const [hover, setHover] = useState(0);
  const [sent, setSent] = useState(false);
  const update = (key, value) => setForm(prev => ({...prev, [key]: value}));
  const submit = event => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity() || !form.rating) return;
    setSent(true);
    window.scrollTo({top: 180, behavior: 'smooth'});
  };
  return <>
    <PageTitle eyebrow="YOUR EXPERIENCE MATTERS" title={<>Your words, <em>your story.</em></>} description="Feedback is a beautiful way to learn and grow. Tell us about your experience in your own words." center/>
    <section className="section feedback-section"><div className="container feedback-grid">
      <div className="feedback-side"><div className="feedback-art"><MessageSquareHeart size={78} strokeWidth={1}/><span>✧</span></div><h2>Every reflection <em>matters.</em></h2><p>Whether you have a kind word, a thoughtful suggestion, or something you'd like to see improved, your perspective helps shape what comes next.</p><div className="privacy-note"><LockKeyhole size={20}/><p>Your feedback should never be published publicly unless you choose to give permission.</p></div></div>
      <div className="feedback-card">
        {!sent ? <form onSubmit={submit}>
          <span className="eyebrow"><span className="eyebrow-star">✦</span> SHARE WITH US</span><h2>How was your experience?</h2><p className="form-intro">Take your time. There are no right or wrong answers.</p>
          <div className="field"><span>Your rating <b>*</b></span><div className="star-rating" role="group" aria-label="Rate your experience from 1 to 5 stars">{[1,2,3,4,5].map(value => <button key={value} type="button" aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`} aria-pressed={form.rating === value} onMouseEnter={() => setHover(value)} onMouseLeave={() => setHover(0)} onFocus={() => setHover(value)} onBlur={() => setHover(0)} onClick={() => update('rating', value)}><Star size={32} fill={value <= (hover || form.rating) ? 'currentColor' : 'none'}/></button>)}</div><small className="input-help">{form.rating ? `${form.rating} out of 5 selected` : 'Select a star rating to continue'}</small></div>
          <div className="field"><label htmlFor="feedback-name">Your name <b>*</b></label><input id="feedback-name" autoComplete="name" required maxLength={80} placeholder="Your name" value={form.name} onChange={e => update('name', e.target.value)}/></div>
          <div className="field"><label htmlFor="feedback-email">Email address <small>(optional)</small></label><input id="feedback-email" type="email" autoComplete="email" maxLength={120} placeholder="you@example.com" value={form.email} onChange={e => update('email', e.target.value)}/></div>
          <div className="field"><label htmlFor="feedback-message">Your feedback <b>*</b></label><textarea id="feedback-message" rows={5} required maxLength={1500} placeholder="What stood out to you? What could be better?" value={form.message} onChange={e => update('message', e.target.value)}/></div>
          <label className="check-field"><input type="checkbox" checked={form.share} onChange={e => update('share', e.target.checked)}/><span>I would be comfortable with this feedback appearing publicly after review. <strong>(Optional)</strong></span></label>
          <div className="booking-note"><LockKeyhole size={16}/><span>Demo only. Feedback is not transmitted or stored, and will not be published.</span></div>
          <button type="submit" className="button button-primary full-button">Preview feedback <ArrowRight size={18}/></button>
        </form> : <div className="feedback-success"><span className="success-icon"><Check size={34}/></span><h2>Thank you for <em>sharing.</em></h2><p>Your feedback preview is complete. <strong>Nothing has been submitted or stored.</strong> Connect a backend to accept real feedback.</p><p className="consent-preview">Public sharing preference: <strong>{form.share ? 'Permission given for review' : 'Private only'}</strong></p><button className="button button-outline" type="button" onClick={() => {setForm(fresh); setHover(0); setSent(false);}}><RotateCcw size={17}/> Write another</button></div>}
      </div>
    </div></section>
  </>;
}
