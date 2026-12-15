import Link from "next/link";

const related = [
  {href:"/products/223ml-clear-pet-round-honey-jar-white-57-410-screw-lid/",image:"/assets/honey-gallery/223ml-clear-pet-round-honey-jar-white-57-410-screw-lid/full.webp",meta:"PET · 223 mL",title:"223 mL Clear PET Honey Jar",text:"A round clear PET jar with a white ribbed screw lid and a wider 57-410 finish."},
  {href:"/products/170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap/",image:"/assets/honey-gallery/170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap/full.webp",meta:"PET · 170 mL",title:"170 mL Clear PET Honey Jar",text:"A compact cylindrical clear PET jar with a black tamper-evident screw cap."},
  {href:"/products/283ml-clear-pet-honey-squeeze-bottle-white-37-400-flip-top-cap/",image:"/assets/honey-gallery/283ml-clear-pet-honey-squeeze-bottle-white-37-400-flip-top-cap/full.webp",meta:"PET · 283 mL",title:"283 mL PET Honey Bottle",text:"A taller clear PET format with a white 37-400 flip-top dispensing cap."},
] as const;

const info = [
  ["Part Number","YGS-SPP1988"],["Water / Brimful Capacity","183 mL / 196 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Cap Material","PET / PP"],
  ["Jar / Cap Weight","15 g ± 1 g / 12.2 g ± 1 g"],["Jar / Shoulder Height","93.5 mm / 79.8 mm"],["Assembled Height","Approximately 103.35 mm"],["Assembled Envelope","Approximately H103.35 × D72 × F47.4 × C37 mm"],
  ["Neck Finish","37-400 reference; approve against the drawing and physical sample"],["Recorded Neck Inner / Outer Diameter","35 / 53 mm"],["Closure","White PP wide flip-top dispensing cap"],["Closure Envelope","Approximately H24.3 × D53 mm"],
  ["Liner Routes Listed","Paper aluminium foil, foamed aluminium foil and compression gasket"],["Maximum Label Reference","Approximately 50 × 55 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Jar Temperature","Approximately 67°C / 153°F"],
  ["Jar Case Pack / Carton","315 jars / 74 × 48 × 30 cm / recorded 6 / 5 kg gross / net"],["Cap Case Pack / Carton","500 caps / 50 × 40 × 28 cm / recorded 7.5 / 6.5 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Sample Lead Time","Approximately 3 days for in-stock samples"],
] as const;

const benefits = [
  "183 mL water capacity with approximately 196 mL brimful capacity",
  "Compact curved clear PET body presents honey colour and clarity",
  "White 37-400 wide flip-top cap supports convenient repeat dispensing",
  "Ribbed closure skirt provides grip for opening and closing",
  "Paper aluminium foil, foamed aluminium foil and compression-gasket routes are listed for validation",
  "Labels, silk-screen printing and heat-transfer printing are listed decoration routes",
] as const;

export default function PetHoneyJar183WhiteFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1988-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1988 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1988-specifications-heading">Product Specifications</h2><p>Model YGS-SPP1988 is a compact 183 mL clear PET honey jar with a white PP 37-400 wide flip-top dispensing cap. Its curved body and broad cap suit honey and compatible sauce applications where clear product presentation and convenient repeat dispensing are required.</p><p>The stated 183 mL capacity is measured with water and brimful capacity is approximately 196 mL. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Compact Curved Jar and Label Area</h3><p>The jar is approximately 93.5 mm high, with the shoulder at about 79.8 mm. The assembled pack is approximately 103.35 mm high, 72 mm wide and 47.4 mm deep, with a C37 finish reference. Its softly curved profile creates an approachable retail shape while keeping the footprint compact.</p><p>The listed maximum label reference is approximately 50 × 55 mm. Confirm the usable panel, curvature, seam allowance, label stock, adhesion and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>White 37-400 Wide Flip-Top Cap</h3><p>The white PP closure is approximately 53 mm in diameter and 24.3 mm high. Its ribbed lower skirt supports grip, while the wide hinged top provides access to the dispensing outlet. The source records a 37-400 finish reference and neck inner / outer diameter values of 35 / 53 mm.</p><p>Paper aluminium foil, foamed aluminium foil and compression-gasket routes are listed. Test the complete jar, cap and selected liner with the intended honey or sauce, filling process and shelf-life requirement. Confirm thread fit, hinge durability, outlet flow, opening force, seal formation and leakage resistance before production.</p></section>
      <section><h3>Material and Temperature Limits</h3><p>The clear PET jar weighs approximately 15 g and the PP cap approximately 12.2 g. The clear body is designed to display product colour and clarity; UV and light-exposure requirements must be validated with the intended contents and shelf-life protocol.</p><p>This pack is <strong>not intended for hot filling</strong>. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum jar-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET jars from prolonged sunlight, temperatures above about 35°C / 95°F, heavy stacking pressure and deformation.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference jar packing is 315 pieces per 74 × 48 × 30 cm carton, with 6 / 5 kg recorded as gross / net. Caps are packed 500 pieces per 50 × 40 × 28 cm carton, with 7.5 / 6.5 kg recorded as gross / net. Reconfirm matched-set quantities, carton weights, pallet pattern and freight calculations before ordering.</p><p>Listed customisation routes include labels, silk-screen printing and heat-transfer printing. The source lists approximately three days for in-stock samples. For a quote, include the intended contents, target net weight, liner route, quantity, colour, decoration, destination port and required delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight and dispensing process so we can validate the complete YGS-SPP1988 jar, flip-top cap and liner combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Flow Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1988-additional-heading"><h2 id="ygsspp1988-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1988-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1988-related-heading">Related PET Honey Jars and Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
