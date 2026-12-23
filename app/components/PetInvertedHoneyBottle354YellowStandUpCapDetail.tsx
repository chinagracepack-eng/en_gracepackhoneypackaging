import Link from "next/link";

const related = [
  {href:"/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",image:"/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",meta:"PET · 320 mL",title:"320 mL PET Inverted Valve-Cap Bottle",text:"A cap-down clear PET bottle with a black stand-up silicone-valve closure."},
  {href:"/products/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/",image:"/assets/honey-gallery/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/full.webp",meta:"PET · 360 mL",title:"360 mL PET Inverted Honey Bottle",text:"A cap-down bottle with a yellow supporting closure for ready dispensing."},
  {href:"/products/355ml-pet-inverted-honey-bottle-tamper-evident-stand-up-cap/",image:"/assets/honey-gallery/355ml-pet-inverted-honey-bottle-tamper-evident-stand-up-cap/full.webp",meta:"PET · 355 mL",title:"355 mL PET Inverted Honey Bottle",text:"A compact inverted bottle with a yellow tamper-evident stand-up cap."},
] as const;

const info = [
  ["Part Number","G-32"],["Water / Brimful Capacity","354 mL / 364 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","Clear PET / yellow PP"],
  ["Bottle / Cap Weight","28.9 g ± 1 g / 10 g ± 1 g"],["Bottle / Shoulder Height","154.8 mm / 139.6 mm"],["Assembled Height","Approximately 160.4 mm"],["Assembled Envelope","Approximately H160.4 × W77.1 × F49.6 mm; C26 finish reference"],
  ["Finish Reference","26 mm"],["Opening Inner / Outer Diameter","73.47 / 76.1 mm"],["Closure","Yellow PP wide stand-up flip-top dispensing cap"],["Closure Envelope","Approximately H31.7 × D75.4 mm"],
  ["Liner","Ask us to confirm liner requirements"],["Label Reference","Irregular panel; final usable area and die line require sample approval"],["Recommended Contents","Honey, sauces and compatible high-viscosity liquids"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack / Carton","270 bottles / 79 × 47.5 × 45 cm"],["Cap Case Pack / Carton","550 caps / 50 × 40 × 28 cm"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "354 mL water capacity with approximately 364 mL brimful capacity",
  "Cap-down orientation keeps viscous honey close to the outlet",
  "Wide 75.4 mm supporting cap creates a stable inverted shelf footprint",
  "Clear PET body presents honey colour and fill level",
  "Curved waist gives the bottle a distinctive grip and retail silhouette",
  "Hinged flip-top protects the outlet between uses",
  "Custom bottle and cap colours, labels, silk screen, heat transfer and shrink decoration",
] as const;

export default function PetInvertedHoneyBottle354YellowStandUpCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="g32-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="G-32 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="g32-specifications-heading">Product Specifications</h2><p>Model G-32 holds 354 mL of water at the nominal fill level and about 364 mL when filled to the brim.</p><p>To check the net weight of honey, weigh an empty sample and then weigh it again after filling. Use your normal filling temperature and leave enough space under the cap. The difference is the weight of the honey.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Cap-Down Bottle and Label Area</h3><p>With the cap fitted, the bottle is approximately 160.4 mm high, 77.1 mm wide and 49.6 mm deep. The bottle itself is approximately 154.8 mm high, with the shoulder at about 139.6 mm. Its hourglass-inspired waist supports hand control while the wide cap provides the standing surface.</p><p>The label panel follows the curves of the narrow waist. Send us your artwork and we’ll check the outline on a sample before you print.</p></section>
      <section><h3>Wide Yellow Stand-Up Flip-Top Cap</h3><p>The yellow PP cap is approximately 31.7 mm high and 75.4 mm wide. We’ll check the 26 mm finish and the wider opening dimensions against the drawing and a sample. Please confirm the fit with us before ordering a separate cap or liner.</p><p>Fill a sample with your honey and stand it on the cap. Check for leaks, test the flow and make sure the bottle stands securely after you close it.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET bottle weighs approximately 28.9 g and the closure approximately 10 g. This bottle is not suitable for hot filling. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 270 bottles per carton at about 7.8 kg net and 9.3 kg gross. A separate carton of 550 caps weighs about 5.5 kg net and 7 kg gross.</p><p>Ask us about custom colours, labels, screen printing and heat transfers. We can also discuss shrink sleeves.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number G-32, your target honey weight, order quantity and destination. Tell us how you plan to fill and store the bottles.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Leakage Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="g32-additional-heading"><h2 id="g32-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="g32-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g32-related-heading">Related Inverted Honey Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
