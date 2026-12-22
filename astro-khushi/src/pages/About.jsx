import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, Sparkles, Sunrise } from 'lucide-react';
import { PageTitle, SectionHeading } from '../components/Layout';
import LotusMark from '../components/LotusMark';
import CTA from '../components/CTA';

export default function About() {
  return (
    <>
      <PageTitle eyebrow="MEET THE PERSON BEHIND THE PRACTICE" title={<>Hello, I'm <em>Khushi.</em></>} description="A little more about the intention behind Astro Khushi Soni, and the kind of space we're creating here."/>
      <section className="section about-main-section">
        <div className="container about-grid">
          <div className="about-art"><div className="portrait-frame"><div className="portrait-pattern"/><div className="portrait-lotus"><LotusMark size={185} decorative/></div><p>A space for stillness<br/>and self-discovery</p></div><span className="about-corner-mark">✦ &nbsp; MADE WITH INTENTION</span></div>
          <div className="about-copy">
            <span className="eyebrow"><span className="eyebrow-star">✦</span> MY APPROACH</span>
            <h2>For the questions <em>that matter.</em></h2>
            <p>Life brings moments of transition, curiosity, uncertainty, and change. Sometimes it helps to have a space where we can look at those moments from a different angle.</p>
            <p>Astro Khushi Soni is envisioned as a thoughtful, welcoming destination for exploring astrology and finding your own sense of perspective—not as a set of fixed answers, but as part of a personal journey.</p>
            <p>Because the most meaningful insight is the one that helps you reconnect with yourself.</p>
            <div className="about-signature">With warmth, <span>Khushi</span></div>
            <p className="content-disclaimer">This biography is suggested website copy. Replace it with Khushi’s own story, photo, background, and credentials before launch.</p>
          </div>
        </div>
      </section>
      <section className="section values-section">
        <div className="container"><SectionHeading eyebrow="WHAT MATTERS HERE" title={<>Rooted in <em>intention.</em></>} center/>
          <div className="values-grid">
            <div className="value-card"><Heart size={27}/><h3>Compassion first</h3><p>A respectful environment where every story deserves care and consideration.</p></div>
            <div className="value-card"><Sparkles size={27}/><h3>Curiosity over certainty</h3><p>Making room for exploration rather than offering absolute predictions.</p></div>
            <div className="value-card"><Sunrise size={27}/><h3>Trust your own path</h3><p>Supporting independent reflection and decisions that stay in your hands.</p></div>
          </div>
        </div>
      </section>
      <section className="section about-quote-section"><div className="container quote-container"><span>✧</span><blockquote>“You don't need to know every answer to take your next meaningful step.”</blockquote><p>— THE SPIRIT OF ASTRO KHUSHI SONI</p><Link to="/consultation" className="text-link">Explore consultations <ArrowUpRight size={18}/></Link></div></section>
      <CTA title="Let's begin with your story." description="Bring your curiosity, your questions, and an open mind. There's room for it all here."/>
    </>
  );
}
