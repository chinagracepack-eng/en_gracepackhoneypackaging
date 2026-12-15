import Link from "next/link";

const related = [
  {href:"/products/195ml-black-pet-honey-jar-black-57mm-tamper-evident-cap/",image:"/assets/honey-gallery/195ml-black-pet-honey-jar-black-57mm-tamper-evident-cap/full.webp",meta:"PET · 195 mL",title:"195 mL Black PET Honey Jar",text:"A compact black PET jar with a black 57 mm tamper-evident cap and listed liner routes."},
  {href:"/products/170ml-brown-pet-honey-jar-black-57mm-tamper-evident-cap/",image:"/assets/honey-gallery/170ml-brown-pet-honey-jar-black-57mm-tamper-evident-cap/full.webp",meta:"PET · 170 mL",title:"170 mL Brown PET Honey Jar",text:"A smaller brown PET jar with a black 57 mm tamper-evident cap for light-sensitive contents."},
  {href:"/products/325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap/",image:"/assets/honey-gallery/325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap/full.webp",meta:"PET · 325 mL",title:"325 mL Clear PET Honey Jar",text:"A clear square-round PET jar with a wide 63-410 tamper-evident closure."},
] as const;

const info = [
  ["Part Number","YGS-SPP1968-Z"],["Water / Brimful Capacity","360 mL / 400 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Cap Material","PET / PE"],
  ["Jar / Cap Weight","35 g ± 1 g / 10 g ± 1 g"],["Jar / Shoulder Height","107.4 mm / 85.5 mm"],["Assembled Height","Approximately 110 mm"],["Assembled Envelope","Approximately H110 × D68.5 × C63 mm"],
  ["Neck Finish","63 mm reference; approve against the drawing and physical sample"],["Recorded Neck Inner / Outer Diameter","58.6 / 63.8 mm"],["Closure","Black PE tamper-evident screw cap; white also listed"],["Closure Envelope","Approximately H21 × D63.8 mm"],
  ["Liner Routes Listed","Paper aluminium foil, foamed aluminium foil and compression gasket"],["Maximum Label Reference","Approximately 160 × 60 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible tablets or granules"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Jar Temperature","Approximately 67°C / 153°F"],
  ["Jar Case Pack / Carton","210 jars / 71.5 × 49.5 × 34.5 cm / recorded 8.5 / 7.5 kg gross / net"],["Cap Case Pack / Carton","720 caps / 63.5 × 43.5 × 28 cm / recorded 8.2 / 7.2 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Sample Lead Time","Approximately 3 days for in-stock samples"],
] as const;

const benefits = [
  "360 mL water capacity with approximately 400 mL brimful capacity",
  "Brown PET presentation for a warm retail appearance and reduced light exposure",
  "Wide 63 mm finish reference supports filling, spoon access and product removal",
  "Black ribbed tamper-evident cap provides grip and a visible first-open feature",
  "Paper aluminium foil, foamed aluminium foil and compression-gasket routes are listed for validation",
  "Labels, silk-screen printing and heat-transfer printing are listed decoration routes",
] as const;

export default function PetHoneyJar360BrownBlackTamperEvidentCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1968z-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1968-Z product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1968z-specifications-heading">Product Specifications</h2><p>Model YGS-SPP1968-Z is a 360 mL brown PET honey jar with a black PE 63 mm tamper-evident screw cap. Its straight-sided wide-mouth format is intended for honey and compatible tablets or granules.</p><p>The stated 360 mL capacity is measured with water and brimful capacity is approximately 400 mL. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Brown PET Jar and Label Area</h3><p>The jar is approximately 107.4 mm high, with the shoulder at about 85.5 mm. The assembled pack is approximately 110 mm high and 68.5 mm across, with a C63 reference. Its compact rectangular profile provides a broad presentation face while retaining a wide opening.</p><p>The listed maximum label reference is approximately 160 × 60 mm. Confirm the usable panel, corner radii, seam allowance, label stock, adhesion and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>Black 63 mm Tamper-Evident Cap</h3><p>The black ribbed PE cap is approximately 63.8 mm in diameter and 21 mm high. The source records a 63 mm finish reference and neck inner / outer diameter values of 58.6 / 63.8 mm. White is listed as another cap colour.</p><p>Paper aluminium foil, foamed aluminium foil and compression-gasket routes are listed. Test the complete jar, cap and selected liner with the intended honey, filling process and shelf-life requirement. Confirm thread fit, application torque, opening torque, tamper-band break, seal formation and leakage resistance before production.</p></section>
      <section><h3>Material and Temperature Limits</h3><p>The brown PET jar weighs approximately 35 g and the PE cap approximately 10 g. The brown presentation may help reduce light exposure compared with a clear pack, but required light-barrier performance must be validated with the intended product and shelf-life protocol.</p><p>This pack is <strong>not intended for hot filling</strong>. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum jar-temperature reference is approximately <strong>67°C / 153°F</strong>. Protect empty PET jars from prolonged sunlight, temperatures above about 35°C / 95°F, heavy stacking pressure and deformation.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference jar packing is 210 pieces per 71.5 × 49.5 × 34.5 cm carton, with 8.5 / 7.5 kg recorded as gross / net. Caps are packed 720 pieces per 63.5 × 43.5 × 28 cm carton, with 8.2 / 7.2 kg recorded as gross / net. Reconfirm matched-set quantities, carton weights, pallet pattern and freight calculations before ordering.</p><p>Listed customisation routes include labels, silk-screen printing and heat-transfer printing. The source lists approximately three days for in-stock samples. For a quote, include the intended contents, target net weight, liner route, quantity, colour, decoration, destination port and required delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight, colour and sealing process so we can validate the complete YGS-SPP1968-Z jar, tamper-evident cap and liner combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Seal Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1968z-additional-heading"><h2 id="ygsspp1968z-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1968z-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1968z-related-heading">Related PET Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
