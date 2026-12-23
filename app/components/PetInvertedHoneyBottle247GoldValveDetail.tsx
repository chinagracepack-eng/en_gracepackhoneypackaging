import Link from "next/link";

const related=[
  {href:"/products/225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/",image:"/assets/honey-gallery/225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/full.webp",meta:"PET · 225 mL",title:"225 mL PET Honey Squeeze Bottle",text:"A slim upright bottle with a protected dual-colour silicone-valve dispensing cap."},
  {href:"/products/250ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/",image:"/assets/honey-gallery/250ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/full.webp",meta:"PET · 250 mL",title:"250 mL PET Honey Squeeze Bottle",text:"A similar-capacity upright bottle with a transparent dual-colour silicone-valve closure."},
  {href:"/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",image:"/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",meta:"PET · 320 mL",title:"320 mL PET Inverted Honey Bottle",text:"A larger cap-down pack with a black stand-up valve closure for controlled dispensing."},
  {href:"/products/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/",image:"/assets/honey-gallery/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/full.webp",meta:"PET · 360 mL",title:"360 mL PET Inverted Honey Bottle",text:"A larger oval cap-down bottle with a yellow supporting stand-up cap."},
] as const;

const info=[
  ["Part Number","YGS-SPP1230"],["Water / Brimful Capacity","247 mL / 255 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Closure Material","Clear PET / deep-gold PP"],
  ["Bottle / Closure Weight","19 g ± 1 g / 7.8 g ± 1 g"],["Bottle / Shoulder Height","129 mm / 115 mm"],["Assembled Height","Approximately 134 mm"],["Assembled Envelope","Approximately 134 × 73.2 × 43.5 mm; confirm C28 reference"],
  ["Neck Finish","28 mm reference; we’ll confirm the fit on a sample"],["Neck Inner / Outer Diameter","26 / 67.5 mm; confirm against the approved drawing and sample"],["Closure","Deep-gold PP inverted cap with silicone dispensing valve"],["Closure Envelope","Approximately 29 × 67.5 mm"],
  ["Other Cap Colours","White, black or yellow; confirm availability"],["Separate Liner","Confirm with us before ordering"],["Label Reference","Approximately 50 × 90 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible high-viscosity liquids"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack","440 bottles"],["Bottle Case Dimensions","71 × 51 × 48 cm"],["Bottle Carton Gross / Net","9.4 / 8.4 kg"],["Closure Case Pack","990 closures"],["Closure Case Dimensions","41 × 41 × 42 cm"],["Closure Carton Gross / Net","8.7 / 7.7 kg"],
  ["Reference MOQ","5,000 sets"],["Stock Sample Lead Time","Approximately 3 days"],
] as const;

const benefits=["Compact cap-down format keeps honey ready at the dispensing valve","Clear PET body presents honey colour and remaining fill level","Deep-gold stand-up cap gives the pack a premium retail appearance","Silicone valve supports controlled flow and cleaner cut-off when matched to the honey viscosity","Ask us to confirm whether you need a separate liner","Labels, silk-screen printing and heat-transfer printing","Bottle and closure are packed separately for export and assembly planning"] as const;

export default function PetInvertedHoneyBottle247GoldValveDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="spp1230-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1230 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="spp1230-specifications-heading">Product Specifications</h2><p>We measure the 247 mL capacity of YGS-SPP1230 with water. Filled to the brim, the bottle holds about 255 mL.</p><p>To check your net fill weight, weigh an empty sample and then weigh it again after filling it at your usual temperature. Leave the same amount of space under the cap as you would in production.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Compact Cap-Down Bottle and Label Area</h3><p>The bottle measures about 129 mm high, with the shoulder at 115 mm. With the cap fitted, it measures about 134 × 73.2 × 43.5 mm.</p><p>Use 50 × 90 mm as a starting point for your label. We’ll check the orientation and usable area on a sample before you print.</p></section>
      <section><h3>Deep-Gold Stand-Up Cap and Silicone Valve</h3><p>The deep-gold PP cap measures about 29 × 67.5 mm. Ask us about material availability and minimum quantities for white, black or yellow caps.</p><p>We’ll check the 28 mm neck and the wide stand-up cap together. Confirm the fit on a sample before setting up your filling line.</p><p>Try a sample with your honey. Check the valve opening pressure and flow, then stand the bottle on its cap to check stability and leakage.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 19 g and the PP closure approximately 7.8 g. Do not hot-fill this bottle. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 440 bottles per carton and 990 caps per separate carton. We’ll confirm gross and net carton weights for your shipment.</p><p>Ask us about labels, screen printing and heat transfers.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number YGS-SPP1230, your target fill weight, quantity and destination. Tell us how thick your product is so we can help you choose a dispensing option.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Valve Performance</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="spp1230-additional-heading"><h2 id="spp1230-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="spp1230-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="spp1230-related-heading">Related Honey Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
