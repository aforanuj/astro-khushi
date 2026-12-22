import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircleHeart, Quote, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { PageTitle, SectionHeading } from '../components/Layout';
import CTA from '../components/CTA';

export default function Reviews() {
  return (
    <>
      <PageTitle eyebrow="KIND WORDS & EXPERIENCES" title={<>Stories worth <em>sharing.</em></>} description="A place for genuine client experiences and thoughtful reflections from people who've connected with Astro Khushi Soni." center/>
      <section className="section reviews-section">
        <div className="container">
          <div className="reviews-feature"><div className="reviews-decor" aria-hidden="true"><Quote size={66} strokeWidth={1}/></div><div className="reviews-feature-icon"><MessageCircleHeart size={35}/></div><span className="eyebrow"><span className="eyebrow-star">✦</span> GENUINE WORDS ONLY</span><h2>Real experiences.<br/><em>Shared with care.</em></h2><p>Verified testimonials will appear here once clients choose to share their experiences publicly. We don't use fictional testimonials or invented star ratings.</p><Link to="/feedback" className="button button-primary">Share your experience <ArrowUpRight size={17}/></Link></div>
          <div className="review-principles">
            <div><ShieldCheck size={24}/><h3>Permission matters</h3><p>Feedback is shared only when the client has consented to public display.</p></div>
            <div><Star size={24}/><h3>Authentic voices</h3><p>Published reviews should reflect real experiences, without editing their meaning.</p></div>
            <div><Sparkles size={24}/><h3>Room for every story</h3><p>Thoughtful, respectful feedback helps shape a more supportive experience.</p></div>
          </div>
        </div>
      </section>
      <section className="section testimonial-next"><div className="container"><SectionHeading eyebrow="WANT TO CONTRIBUTE?" title={<>Your words may <em>light the way.</em></>} center description="If you’ve had a session, we'd love to hear what the experience was like for you."/><div className="center-actions"><Link to="/feedback" className="button button-outline">Leave client feedback <ArrowUpRight size={18}/></Link></div></div></section>
      <CTA/>
    </>
  );
}
