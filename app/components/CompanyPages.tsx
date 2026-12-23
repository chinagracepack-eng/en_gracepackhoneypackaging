import {CompanyHistory,HoneySupplyRange,ProjectTeam} from './AboutModules';
import PPWRReports from './PPWRReports';
import Link from 'next/link';
import {Photo,Breadcrumbs,CTA} from './Common';
import {DocumentProof,FactoryEvidence,OrderJourney,PackingSupport,ProofStrip} from './TrustSections';
const pages:Record<string,{label:string;title:string;text:string;image:string;alt:string;caption:string}>={
'custom-honey-packaging':{label:'CUSTOM HONEY PACKAGING',title:'Custom Honey Bottles and Jars for Your Brand',text:'We help you choose a bottle or jar for your filling line, match it with a cap or lid and customize the labels and export cartons. Need a new plastic bottle shape? Send us a sketch or sample, and we’ll work with you on the design, tooling and prototypes.',image:'mini-glass-scene',alt:'Small glass honey jars with gold lids displayed on wood',caption:'Container + closure + decoration + export packing'},
about:{label:'ABOUT GRACEPACK',title:'We Make Plastic Honey Bottles and Caps',text:'At our factory in Cixi, Ningbo, we make plastic bottles and caps for honey brands and contract packers. We also supply glass jars with matching lids through our partners. Our team helps you choose a size, prepares samples for filling trials and arranges custom labeling and export packing.',image:'/assets/honey/gracepack-factory-entrance.webp',alt:'Cixi Yangen Plastic Industry factory entrance and company sign in Ningbo, China',caption:'Our plastic packaging factory · Cixi, Ningbo, China'},
factory:{label:'OUR FACTORY IN CIXI, CHINA',title:'We Design and Make Plastic Honey Bottles and Caps',text:'Choose from our standard bottles or work with us on a custom design. Tell us how much honey you want to pack and how you fill each bottle. We’ll recommend a size, match it with a dispensing cap and prepare samples for your filling line.',image:'engineering',alt:'Bottle drawing and dispensing cap under review',caption:'We develop the shape, dimensions, neck finish and cap together'},
quality:{label:'QUALITY AT GRACEPACK',title:'How We Check Your Honey Packaging',text:'We help you check cap fit, sealing and honey flow before you place a bulk order. You can download our ISO 22000 certificate and SGS test reports below. Tell us which bottle, jar or cap you’re considering, and we’ll check which reports apply.',image:'/assets/honey/empty-honey-bear-bottle-cap-quality-check.webp',alt:'Empty PET honey bear bottle with a yellow flip-top cap and a caliper on an inspection bench',caption:'We measure the bottle neck to find a cap that fits.'}
};
function VisualHero({slug}:{slug:string}){const p=pages[slug];return <section className="company-hero" data-page={slug}><div className="wrap company-hero-grid"><div><Breadcrumbs items={[{name:p.label,url:`/${slug}/`}]}/><p className="section-label">{p.label}</p><h1>{p.title}</h1><p className="company-lead">{p.text}</p><div className="actions"><Link className="button" href={slug==='quality'?'#ppwr-reports':'/contact/'}>{slug==='quality'?'View SGS reports ↓':slug==='custom-honey-packaging'?'Request a quote ↗':slug==='factory'?'Discuss your bottle design ↗':'Talk to our team ↗'}</Link><a className="button outline" href="#explore">{slug==='custom-honey-packaging'?'Explore custom options':slug==='about'?'Get to know us':slug==='quality'?'See what we check':'See what we make'} ↓</a></div></div><figure>{slug==='quality' ? <img src={p.image} alt={p.alt} width={1254} height={1254} fetchPriority="high"
  srcSet={[480,960,1254].map(w=>(w===1254?p.image:p.image.replace('.webp','-'+w+'.webp'))+' '+w+'w').join(', ')}
  sizes="(max-width: 700px) 94vw, (max-width: 1300px) 48vw, 604px" /> : <Photo name={p.image} alt={p.alt} priority/>}<figcaption>{p.caption}</figcaption></figure></div></section>;}
function ImageBand({label,title,text,image,responsiveSquare,alt,items,reverse=false,href='/contact/',link='Discuss your requirements'}:{label:string;title:string;text:string;image:string;responsiveSquare?:boolean;alt:string;items:string[];reverse?:boolean;href?:string;link?:string}){return <section className={'section image-band '+(reverse?'band-reverse soft':'')}><div className="wrap split">{responsiveSquare ? <img className="container-options" width={1254} height={1254} src={`${image}.webp`} srcSet={`${image}-480.webp 480w, ${image}-960.webp 960w, ${image}.webp 1254w`} sizes="(max-width: 700px) 92vw, (max-width: 1300px) 46vw, 588px" loading="lazy" decoding="async" alt={alt}/> : <Photo name={image} alt={alt}/>}<div><p className="section-label">{label}</p><h2>{title}</h2><p>{text}</p><ul className="feature-checks">{items.map(x=><li key={x}>{x}</li>)}</ul><Link className="text-link" href={href}>{link} ↗</Link></div></div></section>;}
function RouteCards(){
 const routes=[
  ["/assets/honey/honey-bear-squeeze-bottles-glass-jar","Clear honey bear bottle, inverted squeeze bottle and hexagonal glass jar with matching caps and lid","Our standard range","Find a bottle or jar for your filling line","Tell us how much honey you pack per bottle or jar and how you fill it. We’ll recommend a bottle or jar and a matching cap or lid.","/products/","Browse bottles and jars"],
  ["/assets/honey/custom-honey-jar-labels-lids-carton","Honey jars with custom bee labels, gold and green lids and a matching kraft carton","Branding and packaging","Customize your labels, lids and cartons","Send us your artwork. We’ll check the label size on a sample, show you the available cap or lid colors and plan your export cartons.","/contact/","Discuss your branding"],
  ["/assets/honey/custom-honey-squeeze-bottle-design-sketch","Clear honey squeeze bottle with a yellow flip-top cap beside its custom design sketch and a caliper","Custom bottle design","Develop a new plastic bottle with us","Share a sketch or a sample bottle. We’ll refine the shape and capacity with you, give you a quote for the mold and prepare samples for your filling trials.","/contact/","Discuss a new bottle design"]
 ];
 return <section className="section" id="explore"><div className="wrap"><p className="section-label">CHOOSE YOUR STARTING POINT</p><h2>Three Ways to Customize Your Honey Packaging</h2><div className="visual-card-grid custom-routes">{routes.map(([im,alt,eyebrow,title,text,href,action],i)=><article key={title}><img className="packaging-photo" src={`${im}.webp`} srcSet={`${im}-480.webp 480w, ${im}-960.webp 960w, ${im}.webp 1536w`} sizes="(max-width: 1100px) 48vw, (max-width: 1300px) 31vw, 394px" width={1536} height={1024} alt={alt} loading="lazy" decoding="async"/><div><span className="section-label">0{i+1} / {eyebrow}</span><h3>{title}</h3><p>{text}</p><Link href={href} className="text-link">{action} ↗</Link></div></article>)}</div></div></section>;}
function CompanyLinks({current}:{current:string}){return <nav className="company-links wrap" aria-label="About Gracepack pages">{[['about','About Gracepack'],['quality','Quality'],['factory','Factory']].map(([slug,label])=><Link key={slug} href={`/${slug}/`} aria-current={slug===current?'page':undefined}>{label} <span>↗</span></Link>)}</nav>;}
function QualityChecks(){
  const checks = [
    ['01','Fill level & headspace','We use your target honey weight and filling temperature to help you choose a bottle or jar with enough room above the honey.'],
    ['02','Caps, lids & seals','We match the cap or lid to your bottle or jar and check whether it needs a liner. Together, we check how well it seals after you close it again.'],
    ['03','Honey flow','We help you test how easily your honey flows when you squeeze the bottle and whether it drips when you stop squeezing.'],
    ['04','Labels & shipping cartons','We check label placement and colors with you, then plan how to protect your bottles or jars inside each shipping carton.']
  ];
  return <section className="section" id="explore"><div className="wrap">
    <p className="section-label">HONEY BOTTLES &amp; JARS</p>
    <h2>What We Check Before Production</h2>
    <div className="quality-check-grid">{checks.map(([n,title,text])=>
      <article key={n}><b>{n}</b><h3>{title}</h3><p>{text}</p></article>
    )}</div>
  </div></section>;
}
function QualityLibrary(){
  const reports=[
    ['BPA testing on a PET bottle','SGS tested our clear PET bottle for bisphenol A (BPA). The result was below the detection limit of 0.1 mg/kg.','NGBEC26002025403','March 27, 2026','pet-bpa-test-2026.pdf','View the BPA report'],
    ['Overall migration testing on LDPE','SGS tested how much material migrated from our LDPE sample into three food simulants. The sample passed all three tests.','SHAEC25026173802','November 5, 2025','ldpe-migration-test-2025.pdf','View the migration report']
  ];
  return <section className="section" id="material-reports"><div className="wrap">
    <div className="section-heading">
      <div><p className="section-label">PET &amp; LDPE</p><h2>Our SGS Reports on BPA and Migration</h2></div>
      <p>We sent two samples to SGS for different tests. Each report describes the sample, how SGS tested it and what the lab found under those conditions.</p>
    </div>
    <div className="download-grid">{reports.map(([title,text,number,date,file,label])=>
      <article key={file}><span className="pdf-badge">PDF</span><div>
        <h3>{title}</h3><p>{text}</p><p>{number} · {date}</p>
        <a className="text-link" href={'/documents/'+file} target="_blank" rel="noopener">{label} ↗</a>
      </div></article>
    )}</div>
  </div></section>;
}
export default function CompanyPage({slug}:{slug:string}){return <><VisualHero slug={slug}/>{slug!=='custom-honey-packaging'&&<CompanyLinks current={slug}/>}
{slug==='custom-honey-packaging'&&<><RouteCards/><ImageBand label="CONTAINER DESIGN" title="Choosing a Bottle or Jar for Your Honey" text="Tell us how much honey you pack per bottle or jar and how your customers serve it. We’ll help you choose a squeeze bottle for drizzling or a wide-mouth jar for spooning. If you need a different shape, we can design a custom PET bottle for your brand." responsiveSquare image="/assets/honey/honey-squeeze-bottle-glass-and-plastic-jars" alt="Honey squeeze bottle with a yellow flip-top cap, a hexagonal glass jar filled with honey and a wide-mouth plastic jar" items={['We recommend a capacity based on your target net weight.','We check that the opening fits your filling nozzle.','We measure the space available for your label.']} href="/products/" link="Explore our honey bottles and jars"/><ImageBand reverse label="CLOSURES & DISPENSING" title="Caps and Lids for Your Honey Bottles and Jars" text="Tell us how thick your honey is and how you’d like it to flow. We’ll help you choose a flip-top cap for drizzling or a nozzle cap for a finer stream. For glass jars, we offer matching metal twist-off lids." responsiveSquare image="/assets/honey/honey-bottle-flip-top-cap-jar-lid-and-liner" alt="Honey squeeze bottle with an open yellow flip-top cap, a glass jar with a gold lid and a green screw cap with a white liner" items={['We check how the cap or lid fits your bottle or jar.','We explain which valves, liners or seals work with your packaging.','We use your filling trial results to fine-tune the flow and check how well the cap reseals.']} href="/honey-jar-lids-and-caps/" link="Explore our caps and lids"/><ImageBand label="BRANDING & SHIPPING" title="Custom Labels, Lid Colors and Export Cartons" text="Send us your artwork and tell us which honey bottle or jar you’ve chosen. We’ll help you choose a lid color that complements your label and work out how to pack your order for shipping." responsiveSquare image="/assets/honey/custom-honey-jar-labels-lid-colors-shipping-carton" alt="Two empty glass honey jars with custom honey labels, gold and green lids, color samples and a divided shipping carton" items={['We check the label size and placement on your sample.','We show you the cap or lid colors available for your container.','We confirm how many bottles or jars fit in each carton and use dividers to protect glass jars.']} link="Discuss your packaging with us"/><OrderJourney custom/><DocumentProof custom/><PackingSupport custom/></>}
{slug==='about'&&<><div id="explore"><ProofStrip/></div><ImageBand label="WHO WE ARE" title="How We Work with Honey Brands and Packers" text="We work with honey brands, contract packers, importers and packaging distributors in the United States, Australia and other markets. Tell us how you fill and serve your honey, and we’ll help you choose the right packaging." responsiveSquare image="/assets/honey/empty-honey-bear-squeeze-bottles-glass-jar" alt="Empty honey bear bottle and oval squeeze bottle with flip-top caps beside a hexagonal glass jar with a gold lid" items={['We match our plastic bottles with caps that suit your honey’s flow.','We source glass jars and matching metal lids through our partners.','We prepare samples for your filling line and plan how to pack your order for export.']} href="/products/" link="Browse our honey bottles and jars"/><CompanyHistory/><HoneySupplyRange/><section className="section soft"><div className="wrap"><p className="section-label">HOW WE WORK</p><h2>Our Factory and Export Team</h2>
<div className="entity-grid">
  <article>
    <span>MANUFACTURING IN CIXI</span>
    <h3>Cixi Yangen Plastic Industry Co., Ltd.</h3>
    <p>We make plastic honey bottles and caps at our factory in Cixi. Our ISO 22000 certification covers the food safety management system we use to produce them.</p>
    <Link className="text-link" href="/factory/">Explore our factory ↗</Link>
  </article>
  <article>
    <span>EXPORT ORDERS</span>
    <h3>Ningbo Egrace Packaging Co., Ltd.</h3>
    <p>Our Ningbo team coordinates your export order. You’ll also see Ningbo Egrace Packaging listed as the client on our SGS reports for BPA and extractives in PET.</p>
    <Link className="text-link" href="/quality/">View our certificates and test reports ↗</Link>
  </article>
</div></div></section><ImageBand
  label="PACKAGING SAMPLES"
  title="How We Help You Choose a Honey Bottle or Jar"
  text="Tell us how much honey goes into each container and how you fill it. We’ll recommend a bottle or jar, pair it with a cap or lid and send you samples to try on your filling line."
  responsiveSquare
  image="/assets/honey/empty-honey-squeeze-bottle-sample-and-design"
  alt="Empty honey squeeze bottle beside a matching design sketch and three flip-top cap colors"
  items={[
    'We help you check the fill level at your usual filling temperature.',
    'We use your artwork to check label fit and show you available cap colors.',
    'We base your quote on the quantity you need and where we’ll ship it.'
  ]}
  href="/custom-honey-packaging/"
  link="Explore custom honey packaging"
/><ProjectTeam/><DocumentProof about/><OrderJourney about title="How We Handle Your Honey Packaging Order"/></>}
{slug==='factory'&&<><div id="explore"><FactoryEvidence/></div><ImageBand
  label="FROM SKETCH TO SAMPLE"
  title="How We Design Your Custom Honey Bottle"
  text="Send us a sketch or a bottle you like. We’ll draw up a design for your filling line and show you where your label will fit. Once you approve the design, we’ll make the mold and prepare samples for you to try with your honey."
  responsiveSquare
  image="/assets/honey/custom-honey-bear-bottle-sample-and-sketch"
  alt="Empty honey bear bottle with a yellow flip-top cap beside a pencil sketch of the same design"
  items={[
    'We size the bottle for your target honey weight and fill level.',
    'We design the bottle neck to fit your chosen cap.',
    'We confirm the label dimensions, plastic type and color with you.',
    'Our quote covers mold costs, ownership and the sampling schedule.'
  ]}
  href="/custom-honey-packaging/"
  link="Explore custom honey packaging"
/><OrderJourney/><PackingSupport/></>}
{slug==='quality'&&<><QualityChecks/><PPWRReports/><DocumentProof includePPWR={false}/><QualityLibrary/><ImageBand
  label="SAMPLE TESTING"
  title="Try Our Bottles with Your Honey"
  text="We’ll send you a bottle and matching cap to try on your filling line. Once you approve the sample, artwork and specifications, we’ll use them to guide production."
  image="squeeze-g07-use"
  alt="A hand holding a ribbed honey squeeze bottle with a yellow cap upside down"
  items={[
    'Fill the bottle at your usual temperature and check the fill level.',
    'Try the cap with any liner or valve and check for drips after squeezing.',
    'Tell us how it performed so we can agree on quality checks and protective packing for shipping.'
  ]}
  href="/contact/?request=sample"
  link="Request a bottle and cap sample"
/></>}
<CTA title={slug==='custom-honey-packaging'?'Get a Quote for Custom Honey Packaging':slug==='about'?'Request a Quote for Honey Bottles or Jars':slug==='factory'?'Request a Quote for Honey Bottles and Caps':slug==='quality'?'Which Test Reports Do You Need?':undefined} description={slug==='custom-honey-packaging'?'How much honey goes into each bottle or jar? Tell us about your filling process, estimated order quantity and delivery destination. You can also upload a sketch or label design. We’ll recommend packaging options and help you arrange samples.':slug==='about'?'Tell us how much honey you’ll pack in each container, how many containers you need and where to ship them. If you have a bottle, jar or cap in mind, upload a photo or drawing. We’ll recommend suitable options and confirm pricing and sample availability.':slug==='factory'?'Tell us how much honey each bottle should hold, how many bottles you need and where to ship them. If you have a model number, photo or drawing, share it with us. We’ll recommend a bottle and cap and confirm pricing, sample availability and lead times.':slug==='quality'?'Send us a model number or photo of the bottle, jar or cap you’re considering. Tell us the material and color, along with your target market. We’ll check which reports apply and suggest what to test with your own samples.':undefined}/></>;}
