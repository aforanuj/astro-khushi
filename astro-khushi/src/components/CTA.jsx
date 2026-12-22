import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import LotusMark from './LotusMark';

export default function CTA({ title = 'Ready for a little more clarity?', description = 'Sometimes one thoughtful conversation is all it takes to see things differently.' }) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-panel">
          <div className="cta-mandala" aria-hidden="true"><LotusMark size={180} decorative/></div>
          <span className="eyebrow"><span className="eyebrow-star">✦</span> THE NEXT CHAPTER</span>
          <h2>{title}</h2>
          <p>{description}</p>
          <Link className="button button-primary" to="/consultation">Explore a consultation <ArrowUpRight size={18}/></Link>
        </div>
      </div>
    </section>
  );
}
