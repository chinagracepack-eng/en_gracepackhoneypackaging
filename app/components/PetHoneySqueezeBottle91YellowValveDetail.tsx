import Link from "next/link";

const related = [
  {href:"/products/183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/",image:"/assets/honey-gallery/183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/full.webp",meta:"PET · 183 mL",title:"183 mL PET Honey Squeeze Bottle",text:"A compact clear PET bottle with a yellow pointed-nozzle dispensing cap."},
  {href:"/products/183ml-clear-pet-honey-squeeze-bottle-red-silicone-valve-flip-top-cap/",image:"/assets/honey-gallery/183ml-clear-pet-honey-squeeze-bottle-red-silicone-valve-flip-top-cap/full.webp",meta:"PET · 183 mL",title:"183 mL PET Valve-Cap Bottle",text:"A straight-sided squeeze bottle with a protected silicone-valve flip-top cap."},
  {href:"/products/225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/",image:"/assets/honey-gallery/225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/full.webp",meta:"PET · 225 mL",title:"225 mL PET Silicone-Valve Bottle",text:"A slim clear PET pack with a protected dual-colour valve closure."},
] as const;

const info = [
  ["Part Number","F-003"],["Water / Brimful Capacity","91 mL / 97 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","Clear PET / PP with silicone valve"],
  ["Bottle / Cap Weight","12.5 g ± 1 g / 5.9 g ± 0.05 g"],["Bottle / Shoulder Height","148.21 mm / 130.85 mm"],["Assembled Height","Approximately 187 mm"],["Assembled Envelope","Approximately H187 × Ø32.2 mm; C31 finish reference"],
  ["Finish Reference","32 mm"],["Neck Inner / Outer Diameter","30 / 32 mm"],["Closure","Yellow-valve, clear PP protective flip-top cap"],["Closure Envelope","Approximately H35.7 × Ø32 mm"],
  ["Liner","Confirm with us before ordering"],["Label Reference","11 × 9.5 cm; confirm orientation, usable panel and die line"],["Recommended Contents","Honey and compatible viscous foods"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack","660 bottles"],["Bottle Case Dimensions","60 × 43 × 32 cm"],["Cap Case Pack / Dimensions","1,200 caps / 50 × 40 × 28 cm"],
  ["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "91 mL water capacity with approximately 97 mL brimful capacity",
  "Slim 32.2 mm cylindrical profile supports controlled one-hand dispensing",
  "Clear PET body presents honey colour and fill level",
  "Protected yellow silicone valve helps keep the dispensing outlet covered between uses",
  "Hinged clear overcap gives visible open and closed states",
  "Ask us about sealing the F-003 bottle",
  "Bottle or cap colours, labels, silk screen, heat transfer and shrink decoration",
] as const;

export default function PetHoneySqueezeBottle91YellowValveDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="f003-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="F-003 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="f003-specifications-heading">Product Specifications</h2><p>We measure the 91 mL capacity of F-003 with water. Filled to the brim, the bottle holds about 97 mL.</p><p>To check your net fill weight, weigh an empty sample and then weigh it again after filling it at your usual temperature. Leave the same amount of space under the cap as you would in production.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Slim Bottle and Label Area</h3><p>With the cap fitted, the bottle is approximately 187 mm high and 32.2 mm in diameter. The bottle itself is approximately 148.21 mm high, with the shoulder at about 130.85 mm. This tall, narrow format keeps the pack compact in the hand while giving honey strong vertical shelf presence.</p><p>Use 11 × 9.5 cm as a starting point for your label. We’ll check the orientation and usable area on a sample before you print.</p></section>
      <section><h3>Protected Yellow Silicone Valve Cap</h3><p>The matched closure is a clear PP flip-top protective cap with a yellow silicone dispensing valve, approximately 35.7 mm high and 32 mm in outside diameter. The cap fits a 32 mm neck. Ask us if you need a separate liner.</p><p>Try a filled sample to check the hinge, cap fit and valve. Check how cleanly the flow stops and whether the closed bottle leaks.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET bottle weighs approximately 12.5 g and the closure approximately 5.9 g. Do not hot-fill this bottle. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 660 bottles per carton and 1,200 caps per separate carton. We’ll confirm gross and net carton weights for your shipment.</p><p>Ask us about custom colours, labels, screen printing and heat transfers. We can also discuss shrink sleeves.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number F-003, your target fill weight, quantity and destination. Tell us how thick your product is so we can help you choose a dispensing option.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Valve Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="f003-additional-heading"><h2 id="f003-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="f003-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="f003-related-heading">Related PET Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
