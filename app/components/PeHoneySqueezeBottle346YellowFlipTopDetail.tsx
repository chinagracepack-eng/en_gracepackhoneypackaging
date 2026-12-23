import Link from "next/link";

const related=[
  {href:"/products/357ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/",image:"/assets/honey-gallery/357ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/full.webp",meta:"PET · 357 mL",title:"357 mL PET Honey Squeeze Bottle",text:"A clear straight-sided bottle with a yellow pointed-nozzle cap for controlled dispensing."},
  {href:"/products/290ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/",image:"/assets/honey-gallery/290ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/full.webp",meta:"PET · 290 mL",title:"290 mL PET Honey Squeeze Bottle",text:"A tapered clear bottle with a pointed-nozzle cap and protective overcap."},
  {href:"/products/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/",image:"/assets/honey-gallery/360ml-pet-honey-squeeze-bottle-tamper-evident-cap/full.webp",meta:"PET · 360 mL",title:"360 mL PET Honey Squeeze Bottle",text:"A clear squeeze bottle with a tamper-evident closure for retail honey packaging."},
  {href:"/products/365ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/365ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 365 mL",title:"365 mL PET Honey Squeeze Bottle",text:"A similar-capacity clear PET option with a yellow flip-top cap and induction liner."},
] as const;

const info=[
  ["Part Number","YGS-SPP1468"],["Water / Brimful Capacity","346 mL / 355 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Closure Material","Semi-transparent PE / yellow PP"],
  ["Bottle / Closure Weight","38.1 g ± 1 g / 4.7 g ± 0.5 g"],["Bottle / Shoulder Height","178 mm / 165.8 mm"],["Assembled Height","Approximately 195 mm"],["Assembled Envelope","Approximately 195 × 83.4 × 48.1 mm; C31 reference"],
  ["Neck Finish","31-400"],["Neck Inner / Outer Diameter","31 / 33.4 mm"],["Closure","Yellow PP hinged flip-top dispensing cap"],["Closure Envelope","Approximately 19.95 × 33.4 mm"],
  ["Separate Liner","Confirm with us before ordering"],["Label Reference","Up to approximately 70 × 60 mm; verify usable artwork area"],["Recommended Contents","Honey, sauces and compatible viscous foods"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack","200 bottles"],["Bottle Case Dimensions","60 × 49 × 51 cm"],["Bottle Carton Gross / Net","9.1 / 7.6 kg"],
  ["Closure Case Pack","2,000 closures"],["Closure Case Dimensions","50 × 40 × 28 cm"],["Closure Carton Gross / Net","10.9 / 9.4 kg"],["Reference MOQ","Confirm with quotation"],["Stock Sample Lead Time","Approximately 7 days"],
] as const;

const benefits=["Soft semi-transparent PE body supports controlled squeeze dispensing","346 mL water capacity with approximately 355 mL brimful capacity","Yellow hinged flip-top cap protects the dispensing opening between uses","31-400 finish provides a clear closure-matching reference","Ask us to confirm whether you need a separate liner","Labels, silk-screen printing and heat-transfer printing","Bottle and closure carton data support export planning"] as const;

export default function PeHoneySqueezeBottle346YellowFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="spp1468-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1468 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="spp1468-specifications-heading">Product Specifications</h2><p>We measure the 346 mL capacity of YGS-SPP1468 with water. Filled to the brim, the bottle holds about 355 mL.</p><p>To check your net fill weight, weigh an empty sample and then weigh it again after filling it at your usual temperature. Leave the same amount of space under the cap as you would in production.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Squeezable PE Bottle and Label Area</h3><p>The PE bottle is approximately 178 mm high and 165.8 mm to the shoulder. With the cap fitted, the bottle is approximately 195 mm high, with an overall envelope of about 195 × 83.4 × 48.1 mm. Its semi-transparent body provides some product visibility while retaining the soft squeeze character of PE.</p><p>Use 70 × 60 mm as a starting point for your label. We’ll check your artwork against the shape of the bottle before printing.</p></section>
      <section><h3>Yellow 31-400 Flip-Top Dispensing Cap</h3><p>The yellow PP flip-top cap fits the 31-400 neck and measures about 33.4 mm across and 19.95 mm high.</p><p>Squeeze a filled sample to check how easily the product flows and how cleanly it stops. Check the cap for leaks and tell us if you need a liner.</p></section>
      <section><h3>PE Material and Temperature Limits</h3><p>The PE bottle weighs approximately 38.1 g and the PP closure approximately 4.7 g. Do not hot-fill this bottle. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 200 bottles per carton and 2,000 caps per separate carton. We’ll confirm gross and net carton weights for your shipment.</p><p>Ask us about labels, screen printing and heat transfers.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number YGS-SPP1468, your target fill weight, quantity and destination. Tell us how thick your product is so we can help you choose a dispensing option.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Dispensing Performance</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="spp1468-additional-heading"><h2 id="spp1468-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="spp1468-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="spp1468-related-heading">Related Honey Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
