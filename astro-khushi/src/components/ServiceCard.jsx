import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Heart, Orbit, Sun } from 'lucide-react';

const iconMap = {orbit: Orbit, heart: Heart, compass: Compass, sun: Sun};

export default function ServiceCard({service}) {
  const Icon = iconMap[service.icon] || Orbit;
  return (
    <article className="service-card">
      <div className="service-top"><span className="service-icon"><Icon size={24} strokeWidth={1.5}/></span><span className="service-number">{service.numeral} / 04</span></div>
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      <span className="service-duration">{service.duration}</span>
      <Link to={`/consultation?service=${service.id}`} className="text-link">Explore session <ArrowUpRight size={17}/></Link>
    </article>
  );
}
