import Link from "next/link";

const related=[
  {href:"/products/290ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/",image:"/assets/honey-gallery/290ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/full.webp",meta:"PET · 290 mL",title:"290 mL PET Honey Squeeze Bottle",text:"A compact clear PET bottle with a yellow pointed-nozzle cap for controlled dispensing."},
  {href:"/products/357ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/",image:"/assets/honey-gallery/357ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/full.webp",meta:"PET · 357 mL",title:"357 mL PET Honey Squeeze Bottle",text:"A straight-sided clear PET bottle with a yellow pointed dispensing closure."},
  {href:"/products/300ml-pet-honey-squeeze-bottle-white-nozzle-cap/",image:"/assets/honey-gallery/300ml-pet-honey-squeeze-bottle-white-nozzle-cap/full.webp",meta:"PET · 300 mL",title:"300 mL PET Honey Squeeze Bottle",text:"A tall PET squeeze bottle with a covered white nozzle closure and 38-400 finish."},
  {href:"/products/346ml-semi-transparent-pe-honey-squeeze-bottle-yellow-flip-top-cap/",image:"/assets/honey-gallery/346ml-semi-transparent-pe-honey-squeeze-bottle-yellow-flip-top-cap/full.webp",meta:"PE · 346 mL",title:"346 mL PE Honey Squeeze Bottle",text:"A soft semi-transparent alternative with a yellow hinged flip-top dispensing cap."},
] as const;

const info=[
  ["Part Number","A51"],["Water / Brimful Capacity","368 mL / 387 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","Clear PET / orange PP"],
  ["Bottle / Cap Weight","33 g ± 1 g / 10 g ± 0.5 g"],["Bottle / Shoulder Height","166 mm / 146 mm"],["Assembled Height","Approximately 205 mm"],["Assembled Envelope","Approximately H205 × Ø83 mm; C41 neck reference"],
  ["Neck Finish","41-410"],["Neck Inner / Outer Diameter","50 / 52 mm"],["Closure","Orange PP pointed-nozzle dispensing cap"],["Closure Envelope","Approximately H60 × Ø52 mm"],
  ["Liner","Foam-backed foil liner"],["Label Reference","Maximum reference L69 × H100 mm; verify the usable panel"],["Recommended Contents","Honey, sauces and compatible viscous foods"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack","240 bottles"],["Bottle Case Dimensions","83 × 35 × 55.5 cm"],["Bottle Carton Weight","We’ll confirm gross and net weights before shipment"],
  ["Cap Case Pack","1,100 caps"],["Cap Case Dimensions","71 × 46.5 × 34 cm"],["Cap Carton Weight","We’ll confirm gross and net weights before shipment"],["Reference MOQ","Confirm with quotation"],
] as const;

const benefits=["368 mL water capacity with approximately 387 mL brimful capacity","Clear PET body presents the honey while keeping the pack lightweight","Tapered oval profile supports a comfortable squeeze grip","Orange pointed-nozzle cap helps direct honey and sauce onto food","41-410 finish pairs the bottle with the specified GZ-26 cap","Foam-backed foil liner for sealing trials","Bottle or cap colours, labels, silk screen, heat transfer and shrink decoration"] as const;

export default function PetHoneySqueezeBottle368OrangeNozzleDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="a51-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="A51 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="a51-specifications-heading">Product Specifications</h2><p>We measure the 368 mL capacity of A51 with water. Filled to the brim, the bottle holds about 387 mL.</p><p>To check your net fill weight, weigh an empty sample and then weigh it again after filling it at your usual temperature. Leave the same amount of space under the cap as you would in production.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Clear PET Squeeze Bottle and Label Area</h3><p>The bottle is approximately 166 mm high and 146 mm to the shoulder. With the pointed-nozzle cap fitted, the bottle is approximately 205 mm high and 83 mm at its widest point. The tapered oval profile creates a practical squeeze grip and a broad front panel for retail branding.</p><p>Use 69 × 100 mm as a starting point for your label. We’ll check your artwork against the shape of the bottle before printing.</p></section>
      <section><h3>Orange 41-410 Pointed-Nozzle Cap</h3><p>The orange PP closure is approximately 52 mm in outside diameter and 60 mm high. The removable cover protects the tip of the 41-410 cap.</p><p>We can help you test the foam-backed foil liner. Fill a sample to check the seal and how cleanly the nozzle stops dispensing.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET bottle weighs approximately 33 g and the PP cap approximately 10 g. Do not hot-fill this bottle. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 240 bottles per carton and 1,100 caps per separate carton. We’ll confirm gross and net carton weights for your shipment.</p><p>Ask us about custom colours, labels, screen printing and heat transfers. We can also discuss shrink sleeves.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number A51, your target fill weight, quantity and destination. Tell us how thick your product is so we can help you choose a dispensing option.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Dispensing Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="a51-additional-heading"><h2 id="a51-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="a51-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="a51-related-heading">Related Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
