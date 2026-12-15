import Link from "next/link";

const related = [
  {href:"/products/490ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/490ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 490 mL",title:"490 mL Honey Squeeze Bottle",text:"A rounded clear PET honey bottle with a conventional hinged dispensing cap."},
  {href:"/products/356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 356 mL",title:"356 mL Honey Squeeze Bottle",text:"A broad ribbed clear PET bottle with a yellow hinged flip-top cap."},
  {href:"/products/369ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/369ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 369 mL",title:"369 mL Honey Squeeze Bottle",text:"A broad ribbed clear PET bottle with a yellow hinged flip-top cap."},
] as const;

const info = [
  ["Part Number","YGS-SPP1794"],["Water / Brimful Capacity","500 mL / 514 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Closure Material","Clear PET / PP"],
  ["Bottle / Closure Weight","38 g ± 1 g / 8.4 g ± 1 g"],["Bottle / Shoulder Height","188.2 mm / 164 mm"],["Assembled Height","Approximately 207 mm"],["Assembled Envelope","Approximately H207 × D64 mm; confirm C37 reference"],
  ["Neck Finish","37 mm reference; confirm the complete finish against the approved drawing and sample"],["Recorded Neck Inner / Outer Diameter","35.5 / 42 mm; confirm against the approved drawing and sample"],["Closure","Clear-and-black PP tamper-evident beverage spout cap with protective cover and sealing ring"],["Closure Envelope","Approximately H33.1 × D42 mm"],
  ["Liner","No separate liner listed; validate the integrated sealing ring with the intended product"],["Maximum Label Reference","Approximately 200 × 125 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces or beverages"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","170 bottles / 71.5 × 49.5 × 38.5 cm / recorded 7.5 / 6.5 kg gross / net"],["Closure Case Pack / Carton","1,000 closures / 50 × 40 × 30 cm / recorded 9.5 / 8.5 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["New-Mould Sample Lead Time","Approximately 7–10 days"],
] as const;

const benefits = [
  "500 mL water capacity with approximately 514 mL brimful capacity",
  "Tall clear PET body presents honey colour and remaining fill level",
  "Protective clear cover helps shield the black dispensing spout between uses",
  "Tamper-evident beverage-cap structure includes an integrated sealing-ring route",
  "37 mm neck reference supports a matched bottle-and-closure approval process",
  "Tall cylindrical panel supports labels up to the listed 200 × 125 mm reference",
  "Labels, silk-screen printing and heat-transfer printing are listed decoration routes",
] as const;

export default function PetHoneyBottle500TamperEvidentSpoutDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1794-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1794 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1794-specifications-heading">Product Specifications</h2><p>Model YGS-SPP1794 is a tall clear PET honey bottle with a clear-and-black PP tamper-evident beverage spout cap, protective cover and integrated sealing-ring route. Its 500 mL water capacity and approximately 514 mL brimful capacity suit larger retail honey, sauce and compatible beverage programs.</p><p>The stated 500 mL capacity is measured with water. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Tall Cylindrical Bottle and Label Area</h3><p>The clear PET bottle is approximately 188.2 mm high and 164 mm to the shoulder. The assembled pack is approximately 207 mm high and 64 mm in diameter, with a C37 reference that should be confirmed on the approved drawing.</p><p>The listed maximum label reference is approximately 200 × 125 mm. Confirm the usable circumference, shoulder transition, label material, adhesion, seam allowance and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>Tamper-Evident Spout Cap and Sealing Ring</h3><p>The PP closure combines a translucent protective cover, clear ribbed base and black dispensing spout. Its recorded envelope is approximately 33.1 mm high and 42 mm in diameter. The source lists a tamper-evident beverage-cap structure with a waterproof sealing ring and no separate liner.</p><p>The source records a 37 mm finish reference and 35.5 / 42 mm neck inner / outer diameter references. Approve the bottle, neck, cap, integrated sealing ring and tamper-evident function as one physical assembly before production or filling-line commitment. Validate outlet flow, cover retention, leakage and seal performance with the intended honey.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 38 g and the PP closure approximately 8.4 g. This bottle is <strong>not intended for hot filling</strong>. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged sunlight, temperatures above about 35°C / 95°F and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference bottle packing is 170 pieces per 71.5 × 49.5 × 38.5 cm carton, with 7.5 / 6.5 kg recorded as gross / net. Closures are packed 1,000 pieces per 50 × 40 × 30 cm carton, with 9.5 / 8.5 kg recorded as gross / net. Reconfirm matched-set quantities, carton weights, pallet pattern and freight calculations before ordering.</p><p>Listed customisation routes include labels, silk-screen printing and heat-transfer printing. The source lists approximately 7–10 days for new-mould samples. For a quote, include the intended honey, target net weight, quantity, closure colour, decoration, destination port and required delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight and dispensing requirements so we can validate the complete YGS-SPP1794 bottle, spout cap and sealing-ring combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Closure Testing</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1794-additional-heading"><h2 id="ygsspp1794-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1794-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1794-related-heading">Related PET Honey Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
