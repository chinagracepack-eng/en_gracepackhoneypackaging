import Link from "next/link";

const related = [
  {href:"/products/183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/",image:"/assets/honey-gallery/183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/full.webp",meta:"PET · 183 mL",title:"183 mL Honey Squeeze Bottle",text:"A tapered clear PET bottle with a yellow pointed-nozzle dispensing cap."},
  {href:"/products/180ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/180ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 180 mL",title:"180 mL Honey Squeeze Bottle",text:"A compact rounded clear PET bottle with a yellow 37-400 flip-top cap."},
  {href:"/products/186ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/186ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 186 mL",title:"186 mL Honey Squeeze Bottle",text:"A compact upright PET bottle with a yellow flip-top cap and induction-liner route."},
] as const;

const info = [
  ["Part Number","YGS-SPP1477"],["Water / Brimful Capacity","175 mL / 190 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Closure Material","Clear PET / PP"],
  ["Bottle / Closure Weight","17.8 g ± 1 g / 5.5 g ± 1 g"],["Bottle / Shoulder Height","116 mm / 92 mm"],["Assembled Height","Approximately 126.8 mm"],["Assembled Envelope","Approximately H126.8 × W65.3 × D40 mm; confirm C37 reference"],
  ["Neck Finish","37-400"],["Recorded Neck Inner / Outer Diameter","36 / 40 mm; confirm against the approved drawing and sample"],["Closure","Yellow PP hinged flip-top dispensing cap"],["Closure Envelope","Approximately H21.2 × D40 mm"],
  ["Other Listed Cap Colour","White; confirm availability"],["Listed Liner Routes","Paper/aluminium foil, foamed aluminium foil or pressure-sensitive liner"],["Maximum Label Reference","Approximately 40 × 60 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","572 bottles / 75 × 48 × 50 cm / recorded 11.5 / 10.5 kg gross / net"],["Closure Case Pack / Carton","1,200 closures / 50 × 40 × 28 cm / recorded 8 / 7 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Stock Sample Lead Time","Approximately 3 days"],
] as const;

const benefits = [
  "Compact 175 mL water capacity with approximately 190 mL brimful capacity",
  "Clear PET body presents honey colour and remaining fill level",
  "Ribbed beehive profile provides a distinctive honey-category silhouette",
  "Yellow hinged flip-top cap supports convenient controlled dispensing",
  "37-400 finish supports a matched bottle, cap and liner approval process",
  "Front panel supports labels up to the listed 40 × 60 mm reference",
  "Labels, silk-screen printing and heat-transfer printing are listed decoration routes",
] as const;

export default function PetHoneySqueezeBottle175YellowFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1477-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1477 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1477-specifications-heading">Product Specifications</h2><p>Model YGS-SPP1477 is a compact clear PET honey squeeze bottle with a ribbed beehive profile, 37-400 finish and yellow PP hinged flip-top dispensing cap. Its 175 mL water capacity and approximately 190 mL brimful capacity suit small retail honey and compatible sauce programs.</p><p>The stated 175 mL capacity is measured with water. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Ribbed Beehive Bottle and Label Area</h3><p>The clear PET bottle is approximately 116 mm high and 92 mm to the shoulder. The assembled pack is approximately 126.8 mm high, 65.3 mm wide and 40 mm deep, with a C37 reference that should be confirmed on the approved drawing.</p><p>The listed maximum label reference is approximately 40 × 60 mm. Confirm the usable front panel, rib interference, label material, adhesion, seam allowance and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>Yellow 37-400 Flip-Top Cap and Liner Options</h3><p>The yellow PP closure is a hinged flip-top dispensing cap approximately 21.2 mm high and 40 mm in diameter. White is also listed as a possible cap colour, subject to current material and MOQ confirmation.</p><p>The source records a 37-400 finish and 36 / 40 mm neck inner / outer diameter references. Approve the bottle, neck, cap and selected liner as one physical assembly before production or filling-line commitment.</p><p>Listed liner routes include paper/aluminium foil, foamed aluminium foil and pressure-sensitive liners. Liner selection depends on the honey, filling process, sealing equipment and distribution conditions. Validate outlet flow, hinge durability, cap retention, leakage and liner seal with the intended honey.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 17.8 g and the PP closure approximately 5.5 g. This bottle is <strong>not intended for hot filling</strong>. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged sunlight, temperatures above about 35°C / 95°F and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference bottle packing is 572 pieces per 75 × 48 × 50 cm carton, with 11.5 / 10.5 kg recorded as gross / net. Closures are packed 1,200 pieces per 50 × 40 × 28 cm carton, with 8 / 7 kg recorded as gross / net. Reconfirm matched-set quantities, carton weights, pallet pattern and freight calculations before ordering.</p><p>Listed customisation routes include labels, silk-screen printing and heat-transfer printing. For a quote, include the intended honey, target net weight, quantity, cap colour, liner route, decoration, destination port and required delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight and sealing requirements so we can validate the complete YGS-SPP1477 bottle, cap and liner combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Liner Options</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1477-additional-heading"><h2 id="ygsspp1477-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1477-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1477-related-heading">Related Small Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
