import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Heart, Leaf, MoveUpRight, Sparkles } from 'lucide-react';
import CosmicWorld from '../components/CosmicWorld';
import LotusMark from '../components/LotusMark';
import ServiceCard from '../components/ServiceCard';
import CTA from '../components/CTA';
import FAQ from '../components/FAQ';
import { SectionHeading } from '../components/Layout';
import { services } from '../data/content';

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-ambient" aria-hidden="true"/>
        <div className="container hero-layout">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow"><span className="eyebrow-star">✦</span> A QUIETER KIND OF MAGIC</span>
            <h1>A journey inward.<br/><em>A universe</em> of possibility.</h1>
            <p>Step away from the noise. Explore astrology as a gentle space for reflection, clarity, and a deeper connection with yourself.</p>
            <div className="hero-actions">
              <Link to="/consultation" className="button button-primary">Explore consultations <ArrowUpRight size={18}/></Link>
              <Link to="/about" className="button button-outline">Get to know Khushi <ArrowRight size={18}/></Link>
            </div>
            <div className="hero-small-note"><span className="mini-line"/> YOUR STORY. YOUR QUESTIONS. YOUR PATH.</div>
          </div>
          <div className="hero-art">
            <div className="cosmic-aura" aria-hidden="true"/>
            <CosmicWorld />
            <div className="hero-orbit-label hero-orbit-label--top"><span>✧</span> AS ABOVE, SO WITHIN</div>
            <div className="hero-orbit-label hero-orbit-label--bottom">FIND YOUR CENTER <span>✧</span></div>
          </div>
        </div>
        <div className="hero-bottom-fade" aria-hidden="true"/>
      </section>

      <section className="pillars-bar">
        <div className="container pillars-grid">
          <div><Sparkles size={19}/><span>Mindful guidance</span></div>
          <span className="pillars-divider"/>
          <div><Heart size={19}/><span>Thoughtful conversations</span></div>
          <span className="pillars-divider"/>
          <div><Leaf size={19}/><span>Space to reflect</span></div>
        </div>
      </section>

      <section className="section section-services">
        <div className="container">
          <div className="section-intro-row"><SectionHeading eyebrow="EXPLORE YOUR PATH" title={<>Guidance for every <em>season</em> of life.</>} description="Whether you're at a crossroads or simply curious, begin with what feels meaningful to you."/><Link to="/consultation" className="text-link section-intro-link">Explore all sessions <ArrowUpRight size={18}/></Link></div>
          <div className="service-grid">{services.map(service => <ServiceCard key={service.id} service={service}/>)}</div>
          <p className="content-disclaimer">These are suggested service categories and durations for the website demo. Confirm the final offerings with Khushi.</p>
        </div>
      </section>

      <section className="section philosophy-section">
        <div className="container philosophy-grid">
          <div className="philosophy-art">
            <div className="philosophy-ring philosophy-ring-1"/><div className="philosophy-ring philosophy-ring-2"/><div className="philosophy-ring philosophy-ring-3"/>
            <div className="philosophy-lotus"><LotusMark size={155} decorative/></div>
            <span className="philosophy-sparkle p-sparkle-1">✦</span><span className="philosophy-sparkle p-sparkle-2">✧</span><span className="philosophy-sparkle p-sparkle-3">✦</span>
            <span className="philosophy-caption">YOUR INNER UNIVERSE</span>
          </div>
          <div className="philosophy-copy">
            <SectionHeading eyebrow="THE HEART OF IT ALL" title={<>Not about predicting.<br/><em>About understanding.</em></>} />
            <p>Astrology doesn't have to be loud, mystical, or overwhelming. It can simply be an invitation to pause, tune in, and ask yourself what feels true.</p>
            <p>At Astro Khushi Soni, the vision is to create a warm, thoughtful experience—where your questions have room to breathe and your journey stays yours.</p>
            <Link to="/about" className="text-link">The story behind this space <ArrowUpRight size={18}/></Link>
          </div>
        </div>
      </section>

      <section className="section how-section">
        <div className="container">
          <SectionHeading eyebrow="SIMPLE & INTENTIONAL" title={<>Your path, <em>at your pace.</em></>} description="A thoughtful experience, from the first hello to the final reflection." center/>
          <div className="steps-grid">
            <div className="step-card"><span className="step-number">01</span><div className="step-icon"><Sparkles size={25}/></div><h3>Find your focus</h3><p>Explore the available session ideas and choose the area you'd like to reflect on.</p></div>
            <div className="step-card"><span className="step-number">02</span><div className="step-icon"><Heart size={25}/></div><h3>Share your questions</h3><p>Tell us what is on your mind and indicate your preferred session time.</p></div>
            <div className="step-card"><span className="step-number">03</span><div className="step-icon"><MoveUpRight size={25}/></div><h3>Begin with intention</h3><p>Once live scheduling is connected, you’ll receive confirmation and session details.</p></div>
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-grid">
          <div><SectionHeading eyebrow="A LITTLE CLARITY" title={<>Questions are <em>welcome</em> here.</>} description="A few things that may help as you explore your next step."/><Link to="/contact" className="text-link">Still have a question? <ArrowUpRight size={18}/></Link></div>
          <FAQ/>
        </div>
      </section>
      <CTA/>
    </>
  );
}
