import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { faqs } from '../data/content';

export default function FAQ({items = faqs}) {
  const [active, setActive] = useState(0);
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <div className={`faq-item ${active === index ? 'is-active' : ''}`} key={item.question}>
          <button type="button" onClick={() => setActive(active === index ? -1 : index)} aria-expanded={active === index} aria-controls={`faq-answer-${index}`}>
            <span>{item.question}</span>{active === index ? <Minus size={19}/> : <Plus size={19}/>}
          </button>
          {active === index && <div className="faq-answer" id={`faq-answer-${index}`}>{item.answer}</div>}
        </div>
      ))}
    </div>
  );
}
