import Link from 'next/link';
import {Photo} from './Common';
import {categories} from '../data';
export function CompanyHistory(){
  const milestones = [
    ['2017', 'We launched Gracepack', 'We registered Cixi Yangen Plastic Industry Co., Ltd. in Ningbo and launched Gracepack as our brand for international customers.'],
    ['2018', 'We explored new materials', 'We expanded our research into biodegradable bottles made from polylactic acid (PLA) and launched our own website.'],
    ['2020+', 'We reached new markets', 'From 2020 onward, we began working with more food brands and packaging buyers outside China.'],
    ['2024', 'New bottle designs', 'Our team developed 173 new bottle designs in one year. We also shipped 70 million bottles to customers in 55 countries.'],
    ['2026', 'Our factory today', 'We now run seven automated production lines in Cixi, with the capacity to produce 100 million units a year.']
  ];
  return <section className="section soft about-history">
    <div className="wrap">
      <div className="section-heading">
        <div><p className="section-label">OUR STORY</p><h2>How Gracepack Grew</h2></div>
        <p>We launched Gracepack in 2017 to bring our food packaging to customers overseas. Today, we design and make plastic honey bottles and matching caps at our factory in Cixi, Ningbo.</p>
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
export function ProjectTeam(){return <section className="section soft"><div className="wrap"><div className="section-heading"><div><p className="section-label">THE PEOPLE YOU WORK WITH</p><h2>One Gracepack Team from Quote to Reorder</h2></div><p>Our sales, product and production colleagues keep the container, samples, order details, export packing and shipping plan connected throughout your project.</p></div><div className="about-team-photos"><figure><img src="/assets/team/gracepack-us-exhibition-2026.webp" alt="Gracepack representatives and visitors at a US food exhibition in 2026" width={1536} height={1152} loading="lazy" decoding="async"/><figcaption><strong>Meeting customers in person</strong><span>Our team speaking with packaging customers at a US food exhibition in 2026.</span></figcaption></figure><figure><img src="/assets/team/gracepack-thaifex-2026.webp" alt="Gracepack representatives with a visitor at the THAIFEX exhibition booth in 2026" width={1152} height={1536} loading="lazy" decoding="async"/><figcaption><strong>Talking packaging at THAIFEX</strong><span>We discussed bottles, closures and packing with visitors at our Thailand display in 2026.</span></figcaption></figure></div><div className="about-team-grid">{[['01','Quotation & export coordination','Tell us the quantity, destination and components you need. We will prepare the pricing, sample arrangement, production timing and shipment terms.'],['02','Product development','Our product team develops bottle drawings, label panels, neck finishes and cap combinations, then arranges tooling and samples for a new plastic shape.'],['03','Documents & order checks','We connect the available documents to your selected material and agree the appearance, closure-fit and packing checks with you.'],['04','Production & packing','We manufacture and pack to the approved product and carton details, then keep the model, artwork and closure references ready for repeat orders.']].map(([n,title,text])=><article key={n}><span className="about-team-number">{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="about-project-note"><strong>Start by telling us what you need.</strong><p>Share the target honey weight, preferred bottle or jar, closure style, order quantity and destination. Artwork, filling conditions and reference samples are also helpful when available.</p><Link className="text-link" href="/contact/">Talk to our team ↗</Link></div></div></section>}
