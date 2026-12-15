import Link from "next/link";

const related = [
  {href:"/products/175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 175 mL",title:"175 mL Honey Squeeze Bottle",text:"A compact ribbed clear PET bottle with a yellow 37-400 hinged flip-top cap."},
  {href:"/products/365ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/365ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 365 mL",title:"365 mL Honey Squeeze Bottle",text:"A rounded clear PET retail bottle with a yellow 37-400 flip-top cap."},
  {href:"/products/283ml-clear-pet-honey-squeeze-bottle-white-37-400-flip-top-cap/",image:"/assets/honey-gallery/283ml-clear-pet-honey-squeeze-bottle-white-37-400-flip-top-cap/full.webp",meta:"PET · 283 mL",title:"283 mL Honey Squeeze Bottle",text:"A slim clear PET bottle with a white 37-400 hinged flip-top dispensing cap."},
] as const;

const info = [
  ["Part Number","YGS-SPP1612"],["Water / Brimful Capacity","369 mL / 381 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Closure Material","Clear PET / PP"],
  ["Bottle / Closure Weight","27 g ± 1 g / 5.6 g ± 1 g"],["Bottle / Shoulder Height","147.4 mm / 131.8 mm"],["Assembled Height","Approximately 157.75 mm"],["Assembled Envelope","Approximately H157.75 × W95 × D45 mm; confirm C37 reference"],
  ["Neck Finish","37-400"],["Recorded Neck Inner / Outer Diameter","36 / 40 mm; confirm against the approved drawing and sample"],["Closure","Yellow PP hinged flip-top dispensing cap"],["Closure Envelope","Approximately H21 × D40 mm"],
  ["Listed Liner Routes","Paper/aluminium foil, foamed aluminium foil or pressure-sensitive liner"],["Maximum Label Reference","Approximately 60 × 85 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","240 bottles / 75 × 48 × 45.5 cm / recorded 7.5 / 6.5 kg gross / net"],["Closure Case Pack / Carton","1,200 closures / 50 × 40 × 28 cm / recorded 8 / 7 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Stock Sample Lead Time","Approximately 3 days"],
] as const;

const benefits = [
  "369 mL water capacity with approximately 381 mL brimful capacity",
  "Clear PET body presents honey colour and remaining fill level",
  "Broad ribbed profile creates a recognisable honey-category silhouette",
  "Yellow hinged flip-top cap supports convenient controlled dispensing",
  "37-400 finish supports a matched bottle, cap and liner approval process",
  "Front panel supports labels up to the listed 60 × 85 mm reference",
  "Labels, silk-screen printing and heat-transfer printing are listed decoration routes",
] as const;

export default function PetHoneySqueezeBottle369YellowFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1612-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1612 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1612-specifications-heading">Product Specifications</h2><p>Model YGS-SPP1612 is a broad ribbed clear PET honey squeeze bottle with a 37-400 finish and yellow PP hinged flip-top dispensing cap. Its 369 mL water capacity and approximately 381 mL brimful capacity suit medium retail honey and compatible sauce programs.</p><p>The stated 369 mL capacity is measured with water. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Broad Ribbed Bottle and Label Area</h3><p>The clear PET bottle is approximately 147.4 mm high and 131.8 mm to the shoulder. The assembled pack is approximately 157.75 mm high, 95 mm wide and 45 mm deep, with a C37 reference that should be confirmed on the approved drawing.</p><p>The listed maximum label reference is approximately 60 × 85 mm. Confirm the usable front panel, rib interference, label material, adhesion, seam allowance and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>Yellow 37-400 Flip-Top Cap and Liner Options</h3><p>The yellow PP closure is a hinged flip-top dispensing cap approximately 21 mm high and 40 mm in diameter. The cap colour and resin should be confirmed against the approved production sample.</p><p>The source records a 37-400 finish and 36 / 40 mm neck inner / outer diameter references. Approve the bottle, neck, cap and selected liner as one physical assembly before production or filling-line commitment.</p><p>Listed liner routes include paper/aluminium foil, foamed aluminium foil and pressure-sensitive liners. Liner selection depends on the honey, filling process, sealing equipment and distribution conditions. Validate outlet flow, hinge durability, cap retention, leakage and liner seal with the intended honey.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 27 g and the PP closure approximately 5.6 g. This bottle is <strong>not intended for hot filling</strong>. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged sunlight, temperatures above about 35°C / 95°F and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference bottle packing is 240 pieces per 75 × 48 × 45.5 cm carton, with 7.5 / 6.5 kg recorded as gross / net. Closures are packed 1,200 pieces per 50 × 40 × 28 cm carton, with 8 / 7 kg recorded as gross / net. Reconfirm matched-set quantities, carton weights, pallet pattern and freight calculations before ordering.</p><p>Listed customisation routes include labels, silk-screen printing and heat-transfer printing. For a quote, include the intended honey, target net weight, quantity, cap colour, liner route, decoration, destination port and required delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight and sealing requirements so we can validate the complete YGS-SPP1612 bottle, cap and liner combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Liner Options</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1612-additional-heading"><h2 id="ygsspp1612-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1612-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1612-related-heading">Related Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
