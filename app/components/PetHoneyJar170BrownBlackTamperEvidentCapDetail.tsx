import Link from "next/link";

const related = [
  {href:"/products/170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap/",image:"/assets/honey-gallery/170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap/full.webp",meta:"PET · 170 mL",title:"170 mL Clear PET Honey Jar",text:"The clear FD-99 version pairs the same compact format with a black 57 mm tamper-evident cap."},
  {href:"/products/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/",image:"/assets/honey-gallery/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/full.webp",meta:"PET · 220 mL",title:"220 mL PET Honey Jar",text:"A rounded clear PET jar with a gold 57 mm screw lid and selectable liner routes."},
  {href:"/products/325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap/",image:"/assets/honey-gallery/325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap/full.webp",meta:"PET · 325 mL",title:"325 mL PET Honey Jar",text:"A compact clear jar with a white 63-410 tamper-evident cap and selectable liner routes."},
] as const;

const info = [
  ["Part Number","FD-99Z"],["Water / Brimful Capacity","170 mL / 215 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Cap Material","Brown PET / PE"],
  ["Jar / Cap Weight","21 g ± 1 g / 9 g ± 0.5 g"],["Jar / Shoulder Height","80 mm / 60 mm"],["Assembled Height","Approximately 82 mm"],["Assembled Envelope","Approximately H82 × Ø64 mm; C57 finish reference"],
  ["Neck Finish","57 mm reference"],["Recorded Neck Inner / Outer Diameter","55 / 62 mm"],["Closure","Black PE GZ-89 tamper-evident screw cap"],["Closure Envelope","Approximately H20 × Ø62 mm"],
  ["Liner","Compression and foamed aluminium-foil routes listed; validate the complete pack"],["Maximum Label Reference","L195 × H40 mm"],["Recommended Contents","Honey, compatible sauces, solids, granules and powders"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Jar Temperature","Approximately 67°C / 153°F"],["Jar Case Pack / Carton","288 jars / 71 × 39 × 43.5 cm"],["Jar Carton Gross / Net","7.5 / 6 kg"],["Cap Case Pack / Carton","1,700 caps / 61 × 49 × 50 cm"],
  ["Cap Carton Gross / Net","16.4 / 15.2 kg"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "170 mL water capacity with approximately 215 mL brimful capacity",
  "Brown PET helps reduce direct light exposure while retaining a premium presentation",
  "Compact cylindrical format suits samples, gifting and small retail portions",
  "57 mm neck reference supports filling and spoon access",
  "GZ-89 tamper-evident cap provides a visible first-open feature",
  "Compression and foamed aluminium-foil liner routes are listed for pack validation",
  "Jar or cap colours, labels, silk screen, heat transfer and shrink decoration are listed options",
] as const;

export default function PetHoneyJar170BrownBlackTamperEvidentCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="fd99z-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="FD-99Z product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="fd99z-specifications-heading">Product Specifications</h2><p>Model FD-99Z is a compact 170 mL brown PET honey jar supplied with a black PE GZ-89 tamper-evident screw cap. Its cylindrical body and 57 mm neck reference suit honey, compatible sauces, solids, granules and powders.</p><p>The stated 170 mL capacity is measured with water and brimful capacity is approximately 215 mL. No honey net weight is stated on the source specification. Final saleable net weight must be confirmed with the customer&apos;s honey density, temperature, headspace and approved fill level.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Brown PET Jar and Wraparound Label Area</h3><p>The assembled pack is approximately 82 mm high and 64 mm across. The jar itself is approximately 80 mm high, with the shoulder at about 60 mm. Its brown PET body gives the compact pack a distinctive premium appearance and helps reduce direct light exposure. Product-specific light protection and shelf life must still be validated.</p><p>The source records a maximum label reference of L195 × H40 mm. Confirm the usable panel, seam allowance, label stock, adhesion and final die line on an approved physical sample before artwork release.</p></section>
      <section><h3>Black 57 mm Tamper-Evident Cap</h3><p>The black PE GZ-89 cap is approximately 62 mm in outside diameter and 20 mm high. The source records a 57 mm finish reference and neck inner / outer diameter values of 55 / 62 mm. White is listed as an alternative standard cap colour.</p><p>Compression and foamed aluminium-foil liner routes are listed. Test the complete jar, cap and selected liner with the intended honey, filling process and shelf-life requirement. Confirm thread fit, application torque, opening torque, tamper-band break, seal formation and leakage resistance before production.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET jar weighs approximately 21 g and the PE cap approximately 9 g. Keep machine filling below <strong>60°C / 140°F</strong>; the recorded maximum jar-temperature reference is approximately <strong>67°C / 153°F</strong>. This pack is not intended for hot filling. Protect empty PET jars from prolonged sunlight, temperatures above about 35°C / 95°F and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>Reference jar packing is 288 pieces per 71 × 39 × 43.5 cm carton, recorded at 7.5 kg gross / 6 kg net. Cap packing is 1,700 pieces per 61 × 49 × 50 cm carton, recorded at 16.4 kg gross / 15.2 kg net. Reconfirm current packing data with the quotation.</p><p>Listed customisation routes include jar or cap colours, labels, silk-screen printing, heat-transfer printing and shrink decoration. For a quote, include the intended contents, target net weight, sealing process, quantity, decoration, destination port and delivery date.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Share your honey density, target net weight and sealing process so we can validate the complete FD-99Z jar, tamper-evident cap and liner combination.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Seal Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="fd99z-additional-heading"><h2 id="fd99z-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="fd99z-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="fd99z-related-heading">Related PET Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
