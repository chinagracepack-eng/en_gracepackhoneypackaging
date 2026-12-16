import Link from "next/link";

const related = [
  {href:"/products/320ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/320ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 320 mL",title:"320 mL Clear PET Honey Squeeze Bottle",text:"A broader ribbed bottle with the same yellow flip-top dispensing format."},
  {href:"/products/356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 356 mL",title:"356 mL Clear PET Honey Squeeze Bottle",text:"A larger clear PET option for retail honey and compatible sauce applications."},
  {href:"/products/175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 175 mL",title:"175 mL Clear PET Honey Squeeze Bottle",text:"A compact ribbed squeeze bottle for smaller retail and sample formats."},
] as const;

const info = [
  ["Part Number","YGS-SPP2390"],["Water / Brimful Capacity","270 mL / 285 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","PET / PP"],
  ["Bottle / Cap Weight","22 g ± 1 g / 5.6 g ± 1 g"],["Bottle / Shoulder Height","142.2 mm / 122.3 mm"],["Assembled Height","Approximately 152.6 mm"],["Assembled Envelope","Approximately H152.6 × D75.2 × F43.8 × C37 mm"],
  ["Neck Finish","37-400 reference; approve against the drawing and physical sample"],["Recorded Neck Inner / Outer Diameter","36 / 40 mm"],["Closure","Yellow PP hinged flip-top dispensing cap"],["Closure Envelope","Approximately H21 × D40 mm"],
  ["Liner Routes Listed","Paper aluminium foil, foamed aluminium foil and compression gasket"],["Maximum Label Reference","Approximately 45 × 70 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","300 bottles / 75 × 48 × 45.5 cm / recorded 7.8 / 6.8 kg gross / net"],["Cap Case Pack / Carton","1,200 caps / 50 × 40 × 28 cm / recorded 8 / 7 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Sample Lead Time","Approximately 3 days for in-stock samples"],
] as const;

const benefits = [
  "270 mL water capacity with approximately 285 mL brimful capacity",
  "Clear ribbed PET body presents honey colour while supporting grip and squeeze control",
  "Yellow 37-400 hinged flip-top cap supports convenient repeat dispensing",
  "Broad front and back panels provide an approximately 45 × 70 mm label reference",
  "Paper aluminium foil, foamed aluminium foil and compression-gasket routes are listed for validation",
  "Labels, silk-screen printing and heat-transfer printing are listed decoration routes",
] as const;

export default function PetHoneySqueezeBottle270YellowFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp2390-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP2390 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp2390-specifications-heading">Product Specifications</h2><p>Model YGS-SPP2390 is a 270 mL clear PET honey squeeze bottle with a yellow PP 37-400 hinged flip-top dispensing cap. Its oval ribbed body combines a generous front presentation panel with side grip texture for honey and compatible sauce applications.</p><p>The stated 270 mL capacity is measured with water and brimful capacity is approximately 285 mL. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Ribbed Bottle and Label Area</h3><p>The bottle is approximately 142.2 mm high, with the shoulder at about 122.3 mm. The assembled pack is approximately 152.6 mm high, 75.2 mm wide and 43.8 mm deep, with a C37 finish reference. Horizontal side ribs support grip while the broad front and back panels provide space for branding and product information.</p><p>The listed maximum label reference is approximately 45 × 70 mm. Confirm the usable panel, curvature, mould seams, label stock, adhesion and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>Yellow 37-400 Flip-Top Cap</h3><p>The yellow PP closure is approximately 40 mm in diameter and 21 mm high. Its hinged top opens to expose the dispensing outlet, while the ribbed lower skirt supports handling. The source records a 37 mm finish reference and neck inner / outer diameter values of 36 / 40 mm.</p><p>Paper aluminium foil, foamed aluminium foil and compression-gasket routes are listed. Test the complete bottle, cap and selected liner with the intended honey or sauce, filling process and shelf-life requirement. Confirm thread fit, hinge durability, outlet flow, opening force, seal formation and leakage resistance before production.</p></section>
      <section><h3>Material and Temperature Limits</h3><p>The clear PET bottle weighs approximately 22 g and the PP cap approximately 5.6 g. The transparent body is designed to display honey colour and clarity; UV and light-exposure requirements must be validated with the intended contents and shelf-life protocol.</p><p>This pack is <strong>not intended for hot filling</strong>. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum bottle-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET bottles from prolonged sunlight, temperatures above about 35°C / 95°F, heavy stacking pressure and deformation.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference bottle packing is 300 pieces per 75 × 48 × 45.5 cm carton, with 7.8 / 6.8 kg recorded as gross / net. Caps are packed 1,200 pieces per 50 × 40 × 28 cm carton, with 8 / 7 kg recorded as gross / net. Reconfirm matched-set quantities, carton weights, pallet pattern and freight calculations before ordering.</p><p>Listed customisation routes include labels, silk-screen printing and heat-transfer printing. The source lists approximately three days for in-stock samples. For a quote, include the intended contents, target net weight, liner route, quantity, cap colour, decoration, destination port and required delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight and dispensing process so we can validate the complete YGS-SPP2390 bottle, flip-top cap and liner combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Flow Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp2390-additional-heading"><h2 id="ygsspp2390-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp2390-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp2390-related-heading">Related PET Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
