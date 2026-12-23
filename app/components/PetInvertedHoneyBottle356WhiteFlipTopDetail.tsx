import Link from "next/link";

const related = [
  {href:"/products/354ml-clear-pet-inverted-honey-squeeze-bottle-yellow-stand-up-flip-top-cap/",image:"/assets/honey-gallery/354ml-clear-pet-inverted-honey-squeeze-bottle-yellow-stand-up-flip-top-cap/full.webp",meta:"PET · 354 mL",title:"354 mL Inverted Honey Squeeze Bottle",text:"A clear PET cap-down bottle with a yellow stand-up flip-top dispensing cap."},
  {href:"/products/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/",image:"/assets/honey-gallery/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/full.webp",meta:"PET · 360 mL",title:"360 mL Inverted Honey Squeeze Bottle",text:"A clear PET inverted bottle with a broad stand-up dispensing closure."},
  {href:"/products/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/",image:"/assets/honey-gallery/320ml-pet-inverted-honey-squeeze-bottle-valve-cap/full.webp",meta:"PET · 320 mL",title:"320 mL Inverted Honey Squeeze Bottle",text:"A compact cap-down PET bottle paired with a controlled-flow valve cap."},
] as const;

const info = [
  ["Part Number","YGS-SPP0832"],["Water / Brimful Capacity","356 mL / 369 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","PET / PP"],
  ["Bottle / Cap Weight","27 g ± 1 g / approximately 12.2 g"],["Bottle / Shoulder Height","141.68 mm / 127.8 mm"],["Assembled Height","Approximately 151.8 mm"],["Assembled Envelope","Approximately H151.8 × D85.06 mm; 50.03 mm base reference"],
  ["Neck Finish","37-400"],["Neck Inner / Outer Diameter","35 / 53 mm"],["Closure","White PP stand-up flip-top dispensing cap; ask us about yellow"],["Closure Envelope","Approximately H24.3 × D53 mm"],
  ["Liner Options","Paper-foil, foamed-foil and pressure-sensitive liners; confirm suitability"],["Maximum Label Size","Approximately 60 × 90 mm; confirm on approved sample"],["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack / Carton","243 bottles / 75 × 48 × 45.5 cm; confirm carton weights with us"],["Cap Case Pack / Carton","500 caps / 50 × 40 × 28 cm; confirm carton weights with us"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "356 mL water capacity with approximately 369 mL brimful capacity",
  "Cap-down oval profile keeps honey ready to dispense",
  "White 37-400 stand-up flip-top cap provides a stable retail base",
  "Clear PET body presents honey colour and fill level",
  "Wide front panel supports labels up to 60 × 90 mm",
  "We can help you choose from three liner options",
  "Labels, silk-screen printing and heat-transfer decoration",
] as const;

export default function PetInvertedHoneyBottle356WhiteFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp0832-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP0832 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp0832-specifications-heading">Product Specifications</h2><p>Model YGS-SPP0832 holds 356 mL of water at the nominal fill level and about 369 mL when filled to the brim.</p><p>To check the net weight of honey, weigh an empty sample and then weigh it again after filling. Use your normal filling temperature and leave enough space under the cap. The difference is the weight of the honey.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Inverted Bottle Profile and Label Area</h3><p>With the cap fitted, the bottle is approximately 151.8 mm high and 85.06 mm at its maximum outside diameter, with a base measuring about 50.03 mm. The PET bottle itself is approximately 141.68 mm high, with the shoulder at about 127.8 mm.</p><p>Allow up to about 60 × 90 mm for your label. We’ll check that your design reads upright when the bottle stands on its cap.</p></section>
      <section><h3>White 37-400 Stand-Up Flip-Top Cap</h3><p>The PP flip-top cap is approximately 24.3 mm high and 53 mm in outside diameter. It combines a hinged flip-top outlet with a broad stand-up base for inverted display and storage. Ask us about a yellow cap if you prefer it to white.</p><p>We can help you choose a paper-backed foil, foam-backed foil or pressure-sensitive liner for your sealing process. Try a filled sample upside down to check for leaks and see how the cap opens and closes.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET bottle weighs approximately 27 g and the cap approximately 12.2 g. This bottle is not suitable for hot filling. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 243 bottles per carton and 500 caps per separate carton. We’ll confirm gross and net carton weights in your quote before calculating freight.</p><p>Ask us about labels, screen printing and heat transfers.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number YGS-SPP0832, your target honey weight, order quantity and destination. Let us know whether you prefer a white or yellow cap.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Leakage Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp0832-additional-heading"><h2 id="ygsspp0832-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp0832-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp0832-related-heading">Related Inverted Honey Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
