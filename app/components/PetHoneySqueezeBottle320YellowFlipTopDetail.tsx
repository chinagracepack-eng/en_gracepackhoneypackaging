import Link from "next/link";

const related = [
  {href:"/products/356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 356 mL",title:"356 mL Honey Squeeze Bottle",text:"A broad ribbed clear PET bottle with a yellow hinged flip-top cap."},
  {href:"/products/369ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/369ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 369 mL",title:"369 mL Honey Squeeze Bottle",text:"A larger broad ribbed clear PET bottle with the same cap family."},
  {href:"/products/175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 175 mL",title:"175 mL Honey Squeeze Bottle",text:"A compact ribbed clear PET bottle with a yellow hinged flip-top cap."},
] as const;

const info = [
  ["Part Number","YGS-SPP1658"],["Water / Brimful Capacity","320 mL / 334.6 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Closure Material","Clear PET / PP"],
  ["Bottle / Closure Weight","27 g ± 1 g / 5.6 g ± 1 g"],["Bottle / Shoulder Height","140 mm / 123.68 mm"],["Assembled Height","Approximately 150 mm"],["Assembled Envelope","Approximately H150 × W90.38 × D44.87 mm; confirm C37 reference"],
  ["Neck Finish","37-400 cap-family reference; reconcile the source finish entry against the approved drawing and sample"],["Recorded Neck Inner / Outer Diameter","36 / 40 mm; confirm against the approved drawing and sample"],["Closure","Yellow PP hinged flip-top dispensing cap"],["Closure Envelope","Approximately H21 × D40 mm"],
  ["Listed Liner Routes","Paper/aluminium foil, foamed aluminium foil or pressure-sensitive liner"],["Maximum Label Reference","Approximately 60 × 85 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","270 bottles / 75 × 48 × 45.5 cm / recorded 8.5 / 7.5 kg gross / net"],["Closure Case Pack / Carton","1,200 closures / 50 × 40 × 28 cm / recorded 8 / 7 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Stock Sample Lead Time","Approximately 3 days"],
] as const;

const benefits = [
  "320 mL water capacity with approximately 334.6 mL brimful capacity",
  "Clear PET body presents honey colour and remaining fill level",
  "Broad ribbed beehive profile creates a recognisable honey-category silhouette",
  "Yellow hinged flip-top cap supports convenient controlled dispensing",
  "Matched bottle, cap and liner routes support complete-pack approval",
  "Front panel supports labels up to the listed 60 × 85 mm reference",
  "Labels, silk-screen printing and heat-transfer printing are listed decoration routes",
] as const;

export default function PetHoneySqueezeBottle320YellowFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1658-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1658 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1658-specifications-heading">Product Specifications</h2><p>Model YGS-SPP1658 is a broad ribbed clear PET honey squeeze bottle with a yellow PP hinged flip-top dispensing cap. Its 320 mL water capacity and approximately 334.6 mL brimful capacity suit retail honey and compatible sauce programs.</p><p>The stated 320 mL capacity is measured with water. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Broad Ribbed Bottle and Label Area</h3><p>The clear PET bottle is approximately 140 mm high and 123.68 mm to the shoulder. The assembled pack is approximately 150 mm high, 90.38 mm wide and 44.87 mm deep, with a C37 reference that should be confirmed on the approved drawing.</p><p>The listed maximum label reference is approximately 60 × 85 mm. Confirm the usable panel, rib interference, label material, adhesion, seam allowance and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>Yellow Flip-Top Cap and Liner Options</h3><p>The yellow PP closure is a hinged flip-top dispensing cap approximately 21 mm high and 40 mm in diameter. The source records 36 / 40 mm neck inner / outer diameter references. Its finish entry must be reconciled with the 37-400 cap-family reference, approved technical drawing and physical sample before ordering.</p><p>Listed liner routes include paper/aluminium foil, foamed aluminium foil and pressure-sensitive liners. Liner selection depends on the honey, filling process, sealing equipment and distribution conditions. Validate outlet flow, hinge durability, cap retention, leakage and liner seal with the intended honey.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 27 g and the PP closure approximately 5.6 g. This bottle is <strong>not intended for hot filling</strong>. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged sunlight, temperatures above about 35°C / 95°F and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference bottle packing is 270 pieces per 75 × 48 × 45.5 cm carton, with 8.5 / 7.5 kg recorded as gross / net. Closures are packed 1,200 pieces per 50 × 40 × 28 cm carton, with 8 / 7 kg recorded as gross / net. Reconfirm matched-set quantities, carton weights, pallet pattern and freight calculations before ordering.</p><p>Listed customisation routes include labels, silk-screen printing and heat-transfer printing. For a quote, include the intended honey, target net weight, quantity, cap colour, liner route, decoration, destination port and required delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight and sealing requirements so we can validate the complete YGS-SPP1658 bottle, cap and liner combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Liner Options</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1658-additional-heading"><h2 id="ygsspp1658-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1658-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1658-related-heading">Related Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
