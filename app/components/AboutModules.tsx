import Link from 'next/link';
import {Photo} from './Common';
import {categories} from '../data';
export function CompanyHistory(){
  const milestones = [
    ['2017', 'We launched Gracepack', 'We registered Cixi Yangen Plastic Industry Co., Ltd. in Ningbo and launched Gracepack as our brand for international customers.'],
    ['2018', 'We explored new materials', 'We expanded our research into biodegradable bottles made from polylactic acid (PLA) and launched our own website.'],
    ['2020+', 'We expanded overseas', 'In 2020, we began expanding our sales to international markets.'],
    ['2024', 'New designs and repeat orders', 'We designed 173 new bottles and exported 70 million bottles to 55 countries. That year, 70% of our customers placed repeat orders.'],
    ['2026', 'Our factory today', 'Our factory now has the capacity to produce 100 million units a year across our food packaging range.']
  ];
  return <section className="section soft about-history">
    <div className="wrap">
      <div className="section-heading">
        <div><p className="section-label">OUR STORY</p><h2>How Gracepack Grew</h2></div>
        <p>We started in Cixi, Ningbo, with a focus on food-grade plastic packaging. Since then, we’ve developed new bottle designs and expanded our international business.</p>
      </div>
      <ol className="about-timeline">{milestones.map(([year,title,text])=><li key={year}><span className="about-year">{year}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
    </div>
  </section>;
}
export function HoneySupplyRange(){
  const range = [
    ['plastic', 'Plastic honey bottles', 'We make bear-shaped, ribbed, oval and inverted bottles. We’ll help you choose a shape that’s easy to grip and has room for your label.', 'Browse plastic bottles'],
    ['glass', 'Glass honey jars', 'We work with our partners to supply mini jars for individual servings and hexagonal jars for retail shelves. We pair each jar with a metal lid and arrange protective packing for shipping.', 'Browse glass jars'],
    ['closures', 'Bottle caps & jar lids', 'We’ll help you choose a flip-top cap for squeezing, a nozzle for drizzling or a lid for a wide-mouth jar. We can also advise on liners and seals.', 'Browse caps and lids']
  ];
  return <section className="section"><div className="wrap">
    <div className="section-heading">
      <div><p className="section-label">WHAT WE SUPPLY</p><h2>Our Honey Bottles, Jars, Caps &amp; Lids</h2></div>
      <p>Tell us how much honey goes into each bottle or jar and how you fill it. We’ll recommend a size and a matching cap or lid, then prepare samples for you to try on your filling line.</p>
    </div>
    <div className="about-range-grid">{range.map(([id,title,text,label])=>{
      const category=categories.find(c=>c.id===id)!;
      const href=`/${category.slug}/`;
      return <article key={id}>
        <Link href={href}><Photo name={category.image} alt={category.imageAlt || title}/></Link>
        <div><h3>{title}</h3><p>{text}</p><Link className="text-link" href={href}>{label} ↗</Link></div>
      </article>;
    })}</div>
  </div></section>;
}
export function ProjectTeam(){return <section className="section soft"><div className="wrap">
<div className="section-heading"><div><p className="section-label">WHO YOU’LL WORK WITH</p><h2>Meet Our Honey Packaging Team</h2></div>
<p>When you ask us for a quote, our sales team works with our designers and factory staff to find a bottle or jar that fits your filling line. We stay in touch as you try samples, approve the design and plan your shipment.</p></div>
<div className="about-team-photos"><figure><img src="/assets/team/gracepack-us-exhibition-2026.webp" alt="Gracepack representatives and visitors at a US food exhibition in 2026" width={1536} height={1152} loading="lazy" decoding="async"/><figcaption><strong>Meeting customers in the U.S.</strong><span>We showed customers our bottles and caps at a U.S. food trade show in 2026.</span></figcaption></figure><figure><img src="/assets/team/gracepack-thaifex-2026.webp" alt="Gracepack representatives with a visitor at the THAIFEX exhibition booth in 2026" width={1152} height={1536} loading="lazy" decoding="async"/><figcaption><strong>Our booth at THAIFEX 2026</strong><span>In Thailand, we talked with visitors about which bottles and caps would work best for their products.</span></figcaption></figure></div>
<div className="about-team-grid">{[
  ['01','Quotes & samples','We respond to quote requests within 12 hours and reply to emails the same day. We dispatch samples within 3–7 days.'],
  ['02','Bottle design & samples','For a custom plastic bottle, we turn your sketch into a drawing, size the label panel and match the cap. We then arrange the mold and prepare samples for you to try.'],
  ['03','Quality & test reports','We arrange SGS testing for each batch. Before shipment, our quality team inspects a sample of the order using AQL 4.0.'],
  ['04','Production & reorders','We follow your approved sample and packing instructions. Lead times are about 7–10 days for standard models and 20–25 days for bulk orders.']
].map(([n,title,text])=><article key={n}><span className="about-team-number">{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
<div className="about-project-note"><strong>Have a bottle or jar in mind?</strong><p>Send us a photo, sketch or sample. If you’re still choosing, tell us how much honey you want to pack in each container and how you fill it. We’ll suggest sizes and matching caps or lids.</p><Link className="text-link" href="/contact/">Talk to our packaging team ↗</Link></div></div></section>}
