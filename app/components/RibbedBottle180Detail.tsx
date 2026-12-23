import Link from "next/link";

const related = [
  {href:"/products/183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/",image:"/assets/honey-gallery/183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/full.webp",meta:"PET · 183 mL",title:"183 mL PET Pointed-Nozzle Bottle",text:"A tapered clear PET bottle with a yellow directional dispensing cap."},
  {href:"/products/183ml-clear-pet-honey-squeeze-bottle-red-silicone-valve-flip-top-cap/",image:"/assets/honey-gallery/183ml-clear-pet-honey-squeeze-bottle-red-silicone-valve-flip-top-cap/full.webp",meta:"PET · 183 mL",title:"183 mL PET Red Valve-Cap Bottle",text:"A straight-sided squeeze bottle with a protected red silicone valve closure."},
  {href:"/products/225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/",image:"/assets/honey-gallery/225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/full.webp",meta:"PET · 225 mL",title:"225 mL PET Silicone-Valve Bottle",text:"A slim clear PET pack with a protected dual-colour valve closure."},
] as const;

const info = [
  ["Part Number","G-07"],["Water / Brimful Capacity","183 mL / 190 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","Clear PET / yellow PP with silicone valve"],
  ["Bottle / Cap Weight","21.8 g ± 1 g / 4.5 g ± 0.5 g"],["Bottle / Shoulder Height","123.2 mm / 106.6 mm"],["Assembled Height","Approximately 134 mm"],["Assembled Envelope","Approximately H134 × W77.4 × F34.5 mm; C31 finish reference"],
  ["Neck Finish","31-400"],["Neck Inner / Outer Diameter","31 / 33.4 mm"],["Closure","Yellow PP flip-top cap with silicone dispensing valve"],["Closure Envelope","Approximately H20 × Ø33.4 mm"],
  ["Liner","PET-backed foamed aluminium-foil liner – test with your product"],["Label Reference","Irregular panel; final usable area and die line require sample approval"],["Recommended Contents","Honey, sauces and compatible high-viscosity liquids"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack / Carton","420 bottles / 71 × 50 × 40 cm"],["Cap Case Pack / Carton","2,000 caps / 50 × 40 × 28 cm"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "183 mL water capacity with approximately 190 mL brimful capacity",
  "Compact oval body gives the bottle a broad front presentation and comfortable squeeze profile",
  "Clear PET presents honey colour and fill level",
  "Yellow silicone valve supports controlled dispensing and cleaner cut-off",
  "Hinged flip-top keeps the dispensing outlet covered between uses",
  "31-400 finish and matched closure are specified as one G-07 assembly",
  "Ask us about custom colours, labels, printing and shrink sleeves",
] as const;

export default function RibbedBottle180Detail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="g07-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="G-07 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="g07-specifications-heading">Product Specifications</h2><p>Model G-07 is a compact 183 mL clear PET honey squeeze bottle supplied with a yellow PP flip-top cap and silicone dispensing valve. Its oval profile, transparent body and covered valve suit honey, sauces and other compatible high-viscosity liquids where controlled, direct dispensing is important.</p><p>We measure capacity with water. This bottle holds 183 mL at the nominal fill level and about 190 mL to the brim. Use your own honey at your usual filling temperature to check the net weight and headspace.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Compact Oval Bottle and Label Area</h3><p>The assembled pack is approximately 134 mm high, 77.4 mm wide and 34.5 mm deep. The bottle itself is approximately 123.2 mm high, with the shoulder at about 106.6 mm. This low, broad format is easy to grip while giving the filled honey a generous front-facing presentation.</p><p>The label panel curves around the oval body. We can check the outline, seam allowance and placement with you before you print. Test adhesion on a sample using your chosen label material.</p></section>
      <section><h3>Yellow Silicone-Valve Flip-Top Cap</h3><p>We fit a yellow PP flip-top cap with a silicone valve and liner to the 31-400 neck. The cap measures about 20 mm high and 33.4 mm across. The neck measures 31 mm inside and 33.4 mm outside.</p><p>Test the thread fit, capping torque and hinge on a filled sample. Check how easily the valve opens, how cleanly the flow stops and whether the bottle leaks upside down. Do not use a pressure-sensitive liner as the primary seal for honey, other liquids or oil-rich condiments.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET bottle weighs approximately 21.8 g and the closure approximately 4.5 g. Keep machine filling below <strong>60°C / 140°F</strong>; the maximum bottle temperature is approximately <strong>67°C / 153°F</strong>. This pack is not intended for hot filling. Protect empty PET bottles from prolonged sunlight, temperatures above about 35°C / 95°F and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference bottle packing is 420 pieces per 71 × 50 × 40 cm carton. Reference cap packing is 2,000 pieces per 50 × 40 × 28 cm carton. Reconfirm carton counts, dimensions and gross / net weights with the final bottle-and-cap order before shipping documents are issued.</p><p>Ask us about custom colours, labels, screen printing, heat transfers and shrink sleeves. For a quote, send us your target fill weight, quantity, artwork, destination port and delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Request a G-07 sample to test the valve with your honey at the temperature you expect customers to use it.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Valve Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="g07-additional-heading"><h2 id="g07-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="g07-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="g07-related-heading">Related PET Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
