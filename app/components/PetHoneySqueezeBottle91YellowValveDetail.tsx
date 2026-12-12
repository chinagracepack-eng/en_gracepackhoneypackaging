import Link from "next/link";

const related = [
  {href:"/products/183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/",image:"/assets/honey-gallery/183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/full.webp",meta:"PET · 183 mL",title:"183 mL PET Honey Squeeze Bottle",text:"A compact clear PET bottle with a yellow pointed-nozzle dispensing cap."},
  {href:"/products/183ml-clear-pet-honey-squeeze-bottle-red-silicone-valve-flip-top-cap/",image:"/assets/honey-gallery/183ml-clear-pet-honey-squeeze-bottle-red-silicone-valve-flip-top-cap/full.webp",meta:"PET · 183 mL",title:"183 mL PET Valve-Cap Bottle",text:"A straight-sided squeeze bottle with a protected silicone-valve flip-top cap."},
  {href:"/products/225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/",image:"/assets/honey-gallery/225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/full.webp",meta:"PET · 225 mL",title:"225 mL PET Silicone-Valve Bottle",text:"A slim clear PET pack with a protected dual-colour valve closure."},
] as const;

const info = [
  ["Part Number","F-003"],["Water / Brimful Capacity","91 mL / 97 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","Clear PET / PP with silicone valve"],
  ["Bottle / Cap Weight","12.5 g ± 1 g / 5.9 g ± 0.05 g"],["Bottle / Shoulder Height","148.21 mm / 130.85 mm"],["Assembled Height","Approximately 187 mm"],["Assembled Envelope","Approximately H187 × Ø32.2 mm; C31 finish reference"],
  ["Finish Reference","32 mm"],["Recorded Neck Inner / Outer Diameter","30 / 32 mm"],["Closure","Yellow-valve, clear PP protective flip-top cap"],["Closure Envelope","Approximately H35.7 × Ø32 mm"],
  ["Liner","None listed"],["Label Reference","Source records 11 × 9.5 cm; confirm orientation, usable panel and die line"],["Recommended Contents","Honey and compatible viscous foods"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack","660 bottles"],["Bottle Case Dimensions","60 × 43 × 32 cm"],["Cap Case Pack / Dimensions","1,200 caps / 50 × 40 × 28 cm"],
  ["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "91 mL water capacity with approximately 97 mL brimful capacity",
  "Slim 32.2 mm cylindrical profile supports controlled one-hand dispensing",
  "Clear PET body presents honey colour and fill level",
  "Protected yellow silicone valve helps keep the dispensing outlet covered between uses",
  "Hinged clear overcap gives visible open and closed states",
  "No separate liner is listed for the matched F-003 closure",
  "Bottle or cap colours, labels, silk screen, heat transfer and shrink decoration are listed options",
] as const;

export default function PetHoneySqueezeBottle91YellowValveDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="f003-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="F-003 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="f003-specifications-heading">Product Specifications</h2><p>Model F-003 is a slim 91 mL clear PET honey squeeze bottle supplied with a clear PP protective flip-top cap and yellow silicone dispensing valve. The narrow cylindrical body and covered valve suit measured honey dispensing, sampling, travel-size packs and portion-controlled food service.</p><p>The stated 91 mL capacity is measured with water and brimful capacity is approximately 97 mL. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Slim Bottle and Label Area</h3><p>The assembled pack is approximately 187 mm high and 32.2 mm in diameter. The bottle itself is approximately 148.21 mm high, with the shoulder at about 130.85 mm. This tall, narrow format keeps the pack compact in the hand while giving honey strong vertical shelf presence.</p><p>The source records a maximum label reference of 11 × 9.5 cm without a confirmed orientation. Verify the usable straight-wall panel, label direction, seam allowance, material, adhesion and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>Protected Yellow Silicone Valve Cap</h3><p>The matched closure is a clear PP flip-top protective cap with a yellow silicone dispensing valve, approximately 35.7 mm high and 32 mm in outside diameter. The source records a 32 mm finish reference and neck inner / outer diameter values of 30 / 32 mm. No separate liner is listed.</p><p>Confirm the complete thread fit, cap application torque, hinge cycling, valve opening force, flow rate, cut-off, inversion and leakage resistance with the intended honey viscosity and temperature before production.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET bottle weighs approximately 12.5 g and the closure approximately 5.9 g. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. This pack is not intended for hot filling. Protect empty PET bottles from prolonged sunlight, temperatures above about 35°C / 95°F and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference bottle packing is 660 pieces per 60 × 43 × 32 cm carton; closure packing is 1,200 pieces per 50 × 40 × 28 cm carton. Reconfirm the source carton-weight pairs and gross / net mapping before issuing shipping documents.</p><p>Listed customisation routes include bottle or cap colours, labels, silk-screen printing, heat-transfer printing and shrink decoration. For a quote, include the intended contents, target net weight, quantity, decoration, destination port and delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight and dispensing requirements so we can validate the complete F-003 bottle and valve-cap combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Valve Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="f003-additional-heading"><h2 id="f003-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="f003-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="f003-related-heading">Related PET Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
