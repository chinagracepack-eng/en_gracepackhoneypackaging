import Link from "next/link";

const related = [
  {href:"/products/170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap/",image:"/assets/honey-gallery/170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap/full.webp",meta:"PET · 170 mL",title:"170 mL Clear PET Honey Jar",text:"The clear FD-99 version pairs the same compact format with a black 57 mm tamper-evident cap."},
  {href:"/products/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/",image:"/assets/honey-gallery/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/full.webp",meta:"PET · 220 mL",title:"220 mL PET Honey Jar",text:"A rounded clear PET jar with a gold 57 mm screw lid and liner options."},
  {href:"/products/325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap/",image:"/assets/honey-gallery/325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap/full.webp",meta:"PET · 325 mL",title:"325 mL PET Honey Jar",text:"A compact clear jar with a white 63-410 tamper-evident cap and liner options."},
] as const;

const info = [
  ["Part Number","FD-99Z"],["Water / Brimful Capacity","170 mL / 215 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Cap Material","Brown PET / PE"],
  ["Jar / Cap Weight","21 g ± 1 g / 9 g ± 0.5 g"],["Jar / Shoulder Height","80 mm / 60 mm"],["Assembled Height","Approximately 82 mm"],["Assembled Envelope","Approximately H82 × Ø64 mm; C57 finish reference"],
  ["Neck Finish","57 mm reference"],["Neck Inner / Outer Diameter","55 / 62 mm"],["Closure","Black PE GZ-89 tamper-evident screw cap"],["Closure Envelope","Approximately H20 × Ø62 mm"],
  ["Liner","Compression and foamed aluminium-foil options. Test the seal on a filled sample"],["Maximum Label Size","L195 × H40 mm"],["Recommended Contents","Honey, compatible sauces, solids, granules and powders"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Jar Temperature","Approximately 67°C / 153°F"],["Jar Case Pack / Carton","288 jars / 71 × 39 × 43.5 cm"],["Jar Carton Gross / Net","7.5 / 6 kg"],["Cap Case Pack / Carton","1,700 caps / 61 × 49 × 50 cm"],
  ["Cap Carton Gross / Net","16.4 / 15.2 kg"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "170 mL water capacity with approximately 215 mL brimful capacity",
  "Brown PET helps reduce direct light exposure while retaining a premium presentation",
  "Compact cylindrical format suits samples, gifting and small retail portions",
  "The wide mouth makes it easy to fill the jar and spoon out honey",
  "GZ-89 tamper-evident cap provides a visible first-open feature",
  "Compression and foamed aluminium-foil liner options",
  "Custom jar and cap colours, labels, silk screen, heat transfer and shrink decoration",
] as const;

export default function PetHoneyJar170BrownBlackTamperEvidentCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="fd99z-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="FD-99Z product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="fd99z-specifications-heading">Product Specifications</h2><p>Model FD-99Z holds 170 mL of water at the nominal fill level and about 215 mL when filled to the brim.</p><p>To check the net weight of honey, weigh an empty sample and then weigh it again after filling. Use your normal filling temperature and leave enough space under the cap. The difference is the weight of the honey.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Brown PET Jar and Wraparound Label Area</h3><p>With the cap fitted, the jar is approximately 82 mm high and 64 mm across. The jar itself is approximately 80 mm high, with the shoulder at about 60 mm. If you need a specific level of light protection, test a filled sample under your storage conditions.</p><p>Allow up to about 195 × 40 mm for your label. We’ll check the seam position and contrast against the brown PET.</p></section>
      <section><h3>Black 57 mm Tamper-Evident Cap</h3><p>We fit the 57 mm neck with a GZ-89 screw cap. The black PE cap measures about 62 mm across and 20 mm high. We also offer white caps.</p><p>Ask us about compression liners and foam-backed aluminium foil liners. Test the seal and opening torque with your honey, and check that the tamper band breaks on first opening.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET jar weighs approximately 21 g and the PE cap approximately 9 g. This jar is not suitable for hot filling. Keep machine filling below 60°C (140°F). The maximum jar temperature is about 67°C (153°F). Protect empty jars from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 288 jars per carton and 1,700 caps per separate carton. See the table below for carton dimensions and weights.</p><p>Ask us about custom colours, labels, screen printing and heat transfers. We can also discuss shrink sleeves.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number FD-99Z, your target honey weight, order quantity and destination. Include your preferred cap colour and liner.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Seal Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="fd99z-additional-heading"><h2 id="fd99z-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="fd99z-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="fd99z-related-heading">Related PET Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
