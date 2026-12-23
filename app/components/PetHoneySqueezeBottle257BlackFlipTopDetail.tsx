import Link from "next/link";

const related = [
  {href:"/products/264ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap/",image:"/assets/honey-gallery/264ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap/full.webp",meta:"PET · 264 mL",title:"264 mL PET Honey Squeeze Bottle",text:"A pear-shaped clear PET bottle with a yellow 31-400 silicone-valve flip-top cap."},
  {href:"/products/354ml-clear-pet-inverted-honey-squeeze-bottle-yellow-stand-up-flip-top-cap/",image:"/assets/honey-gallery/354ml-clear-pet-inverted-honey-squeeze-bottle-yellow-stand-up-flip-top-cap/full.webp",meta:"PET · 354 mL",title:"354 mL PET Inverted Honey Bottle",text:"A cap-down clear PET bottle with a wide yellow stand-up flip-top closure."},
  {href:"/products/183ml-clear-pet-honey-squeeze-bottle-red-silicone-valve-flip-top-cap/",image:"/assets/honey-gallery/183ml-clear-pet-honey-squeeze-bottle-red-silicone-valve-flip-top-cap/full.webp",meta:"PET · 183 mL",title:"183 mL PET Honey Squeeze Bottle",text:"A compact clear PET bottle with a red silicone-valve flip-top closure."},
] as const;

const info = [
  ["Part Number","GF-030"],["Water / Brimful Capacity","257 mL / 270 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","Clear PET / black PP"],
  ["Bottle / Cap Weight","23 g ± 1 g / 5 g ± 0.5 g"],["Bottle / Shoulder Height","162 mm / 144 mm"],["Assembled Height","Approximately 167 mm"],["Assembled Envelope","Approximately H167 × W75 × F37 mm"],
  ["Neck Finish","38-400"],["Neck Inner / Outer Diameter","37 / 40 mm"],["Closure","Black PP 38-400 hinged flip-top dispensing cap"],["Closure Envelope","Approximately H16 × D40 mm"],
  ["Liner","Foamed aluminium foil; confirm suitability for the intended contents"],["Maximum Label Size","Approximately L60 × H40 mm; confirm on approved sample"],["Recommended Contents","Honey, sauces, granules and compatible powders"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack / Carton","390 bottles / 87.5 × 37 × 53 cm"],["Cap Case Pack / Carton","3,700 caps / 53 × 45 × 41.5 cm"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "257 mL water capacity with approximately 270 mL brimful capacity",
  "Black hinged flip-top cap supports convenient, reclosable dispensing",
  "38-400 neck finish for the matched closure system",
  "Clear PET body presents honey colour and fill level",
  "Tapered shoulder and broad lower body create a familiar table-sauce profile",
  "Compact 167 mm assembled height suits retail and foodservice presentations",
  "Custom bottle and cap colours, labels, silk screen, heat transfer and shrink decoration",
] as const;

export default function PetHoneySqueezeBottle257BlackFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="gf030-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="GF-030 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="gf030-specifications-heading">Product Specifications</h2><p>Model GF-030 holds 257 mL of water at the nominal fill level and about 270 mL when filled to the brim.</p><p>To check the net weight of honey, weigh an empty sample and then weigh it again after filling. Use your normal filling temperature and leave enough space under the cap. The difference is the weight of the honey.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Bottle Profile and Label Area</h3><p>With the cap fitted, the bottle is approximately 167 mm high, 75 mm wide and 37 mm deep. The bottle itself is approximately 162 mm high, with the shoulder at about 144 mm. Its flattened front-to-back profile offers a broad presentation face while the tapered shoulder supports a comfortable hand grip.</p><p>Allow up to about 60 × 40 mm for your label. We’ll check how the label sits on the curved surface.</p></section>
      <section><h3>Black 38-400 Flip-Top Cap</h3><p>The black PP cap is approximately 16 mm high and 40 mm in outside diameter. We match the black flip-top cap to the 38-400 neck and can help you test a foam-backed aluminium foil liner.</p><p>Test the cap and liner on your filling line. Check the seal, hinge and flow with your honey, then check the closed bottle for leaks.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET bottle weighs approximately 23 g and the closure approximately 5 g. This bottle is not suitable for hot filling. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 390 bottles per carton. A carton of 3,700 caps weighs about 18.5 kg net and 20.5 kg gross. We’ll confirm the bottle carton weights before quoting freight.</p><p>Ask us about custom colours, labels, screen printing and heat transfers. We can also discuss shrink sleeves.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number GF-030, your target honey weight, order quantity and destination. Include any requirements for foil sealing.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Closure Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="gf030-additional-heading"><h2 id="gf030-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="gf030-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="gf030-related-heading">Related Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
