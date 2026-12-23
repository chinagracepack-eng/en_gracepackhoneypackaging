import Link from "next/link";

const related = [
  {href:"/products/257ml-clear-pet-honey-squeeze-bottle-black-38-400-flip-top-cap/",image:"/assets/honey-gallery/257ml-clear-pet-honey-squeeze-bottle-black-38-400-flip-top-cap/full.webp",meta:"PET · 257 mL",title:"257 mL Honey Squeeze Bottle",text:"A clear PET squeeze bottle with a black 38-400 hinged flip-top cap."},
  {href:"/products/264ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap/",image:"/assets/honey-gallery/264ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap/full.webp",meta:"PET · 264 mL",title:"264 mL Honey Squeeze Bottle",text:"A pear-shaped clear PET bottle with a yellow silicone-valve flip-top closure."},
  {href:"/products/356ml-clear-pet-inverted-honey-squeeze-bottle-white-37-400-flip-top-cap/",image:"/assets/honey-gallery/356ml-clear-pet-inverted-honey-squeeze-bottle-white-37-400-flip-top-cap/full.webp",meta:"PET · 356 mL",title:"356 mL Inverted Honey Squeeze Bottle",text:"A clear PET cap-down bottle with a white 37-400 stand-up flip-top cap."},
] as const;

const info = [
  ["Part Number","YGS-SPP0833"],["Water / Brimful Capacity","283 mL / 297 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","Clear PET / PP"],
  ["Bottle / Cap Weight","27 g ± 1 g / approximately 12.2 g"],["Bottle / Shoulder Height","133.88 mm / 119.2 mm"],["Assembled Height","Approximately 143.6 mm"],["Assembled Envelope","Approximately H143.6 × W79.5 × D47.4 mm"],
  ["Neck Finish","37-400"],["Neck Inner / Outer Diameter","35 / 53.33 mm"],["Closure","White PP hinged flip-top dispensing cap"],["Closure Envelope","Approximately H24.4 × D53.3 mm"],
  ["Liner Options","Paper-foil, foamed-foil and pressure-sensitive liners; confirm suitability"],["Maximum Label Size","Approximately 60 × 82 mm; confirm on approved sample"],["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack / Carton","270 bottles / 69 × 49 × 41.5 cm; confirm carton weights with us"],["Cap Case Pack / Carton","500 caps / 50 × 40 × 28 cm; confirm carton weights with us"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "283 mL water capacity with approximately 297 mL brimful capacity",
  "White 37-400 hinged flip-top cap supports convenient dispensing",
  "Clear PET body presents honey colour and fill level",
  "Curved oval profile creates a distinctive retail silhouette",
  "Front panel supports labels up to 60 × 82 mm",
  "We can help you choose from three liner options",
  "Labels, silk-screen printing and heat-transfer decoration",
] as const;

export default function PetHoneySqueezeBottle283WhiteFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp0833-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP0833 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp0833-specifications-heading">Product Specifications</h2><p>Model YGS-SPP0833 holds 283 mL of water at the nominal fill level and about 297 mL when filled to the brim.</p><p>To check the net weight of honey, weigh an empty sample and then weigh it again after filling. Use your normal filling temperature and leave enough space under the cap. The difference is the weight of the honey.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Bottle Profile and Label Area</h3><p>With the cap fitted, the bottle is approximately 143.6 mm high, 79.5 mm wide and 47.4 mm deep. The PET bottle itself is approximately 133.88 mm high, with the shoulder at about 119.2 mm. The curved oval body balances a compact footprint with a generous branding face.</p><p>Allow up to about 60 × 82 mm for your label. We can check that the edges stay clear of the curved corners.</p></section>
      <section><h3>White 37-400 Hinged Flip-Top Cap</h3><p>The PP flip-top cap is approximately 24.4 mm high and 53.3 mm in outside diameter. Its hinged lid protects the dispensing outlet between uses, while the ribbed skirt supports closure application and handling.</p><p>We can help you choose a paper-backed foil, foam-backed foil or pressure-sensitive liner for your sealing process. Check the hinge, flow and seal with a filled sample.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET bottle weighs approximately 27 g and the cap approximately 12.2 g. This bottle is not suitable for hot filling. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 270 bottles per carton and 500 caps per separate carton. We’ll confirm gross and net carton weights in your quote before calculating freight.</p><p>Ask us about labels, screen printing and heat transfers.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number YGS-SPP0833, your target honey weight, order quantity and destination. Include your sealing method so we can suggest a liner.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Leakage Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp0833-additional-heading"><h2 id="ygsspp0833-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp0833-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp0833-related-heading">Related PET Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
