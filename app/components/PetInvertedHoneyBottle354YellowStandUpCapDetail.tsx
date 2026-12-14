import Link from "next/link";

const related = [
  {href:"/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",image:"/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",meta:"PET · 320 mL",title:"320 mL PET Inverted Valve-Cap Bottle",text:"A cap-down clear PET bottle with a black stand-up silicone-valve closure."},
  {href:"/products/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/",image:"/assets/honey-gallery/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/full.webp",meta:"PET · 360 mL",title:"360 mL PET Inverted Honey Bottle",text:"A cap-down bottle with a yellow supporting closure for ready dispensing."},
  {href:"/products/355ml-pet-inverted-honey-bottle-tamper-evident-stand-up-cap/",image:"/assets/honey-gallery/355ml-pet-inverted-honey-bottle-tamper-evident-stand-up-cap/full.webp",meta:"PET · 355 mL",title:"355 mL PET Inverted Honey Bottle",text:"A compact inverted bottle with a yellow tamper-evident stand-up cap."},
] as const;

const info = [
  ["Part Number","G-32"],["Water / Brimful Capacity","354 mL / 364 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","Clear PET / yellow PP"],
  ["Bottle / Cap Weight","28.9 g ± 1 g / 10 g ± 1 g"],["Bottle / Shoulder Height","154.8 mm / 139.6 mm"],["Assembled Height","Approximately 160.4 mm"],["Assembled Envelope","Approximately H160.4 × W77.1 × F49.6 mm; C26 finish reference"],
  ["Finish Reference","26 mm"],["Recorded Neck Inner / Outer Diameter","73.47 / 76.1 mm"],["Closure","Yellow PP wide stand-up flip-top dispensing cap"],["Closure Envelope","Approximately H31.7 × D75.4 mm"],
  ["Liner","None listed"],["Label Reference","Irregular panel; final usable area and die line require sample approval"],["Recommended Contents","Honey, sauces and compatible high-viscosity liquids"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack / Carton","270 bottles / 79 × 47.5 × 45 cm"],["Cap Case Pack / Carton","550 caps / 50 × 40 × 28 cm"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "354 mL water capacity with approximately 364 mL brimful capacity",
  "Cap-down orientation keeps viscous honey close to the outlet",
  "Wide 75.4 mm supporting cap creates a stable inverted shelf footprint",
  "Clear PET body presents honey colour and fill level",
  "Curved waist gives the bottle a distinctive grip and retail silhouette",
  "Hinged flip-top protects the outlet between uses",
  "Bottle or cap colours, labels, silk screen, heat transfer and shrink decoration are listed options",
] as const;

export default function PetInvertedHoneyBottle354YellowStandUpCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="g32-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="G-32 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="g32-specifications-heading">Product Specifications</h2><p>Model G-32 is a 354 mL clear PET inverted honey squeeze bottle supplied with a wide yellow PP stand-up flip-top cap. The cap-down format keeps honey near the dispensing outlet, while the curved waist and transparent body provide a distinctive grip and strong shelf presentation.</p><p>The stated 354 mL capacity is measured with water and brimful capacity is approximately 364 mL. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Cap-Down Bottle and Label Area</h3><p>The assembled pack is approximately 160.4 mm high, 77.1 mm wide and 49.6 mm deep. The bottle itself is approximately 154.8 mm high, with the shoulder at about 139.6 mm. Its hourglass-inspired waist supports hand control while the wide cap provides the standing surface.</p><p>The source identifies the label area as irregular rather than supplying a rectangular maximum size. Confirm the usable panel, curvature, label orientation, seam allowance, material, adhesion and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>Wide Yellow Stand-Up Flip-Top Cap</h3><p>The matched yellow PP closure is approximately 31.7 mm high and 75.4 mm wide. The source records a 26 mm finish reference and neck inner / outer diameter values of 73.47 / 76.1 mm at the broad bottle opening. No liner is listed.</p><p>Confirm complete thread fit, cap application, hinge cycling, outlet geometry, flow rate, cut-off, standing stability and cap-down leakage with the intended honey viscosity and temperature before production. Store and transport filled samples cap-down for the agreed test period before approval.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET bottle weighs approximately 28.9 g and the closure approximately 10 g. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. This pack is not intended for hot filling. Protect empty PET bottles from prolonged sunlight, temperatures above about 35°C / 95°F and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference bottle packing is 270 pieces per 79 × 47.5 × 45 cm carton, recorded at approximately 7.8 kg net and 9.3 kg gross. Reference cap packing is 550 pieces per 50 × 40 × 28 cm carton, recorded at approximately 5.5 kg net and 7 kg gross.</p><p>Listed customisation routes include bottle or cap colours, labels, silk-screen printing, heat-transfer printing and shrink decoration. For a quote, include the intended contents, target net weight, quantity, decoration, destination port and delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight and dispensing requirements so we can validate the complete G-32 cap-down bottle and closure combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Leakage Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="g32-additional-heading"><h2 id="g32-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="g32-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g32-related-heading">Related Inverted Honey Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
