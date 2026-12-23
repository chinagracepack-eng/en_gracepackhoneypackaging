import Link from "next/link";

const related = [
  {href:"/products/325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap/",image:"/assets/honey-gallery/325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap/full.webp",meta:"PET · 325 mL",title:"325 mL PET Honey Jar",text:"A compact clear jar with a white 63-410 tamper-evident cap and liner options."},
  {href:"/products/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/",image:"/assets/honey-gallery/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/full.webp",meta:"PET · 220 mL",title:"220 mL PET Honey Jar",text:"A rounded clear PET jar with a gold 57 mm screw lid and liner options."},
] as const;

const info = [
  ["Part Number","FD-98"],["Water / Brimful Capacity","750 mL / 835 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Cap Material","Clear PET / PE"],
  ["Jar / Cap Weight","55 g ± 1 g / 16 g ± 0.5 g"],["Jar / Shoulder Height","138 mm / 115 mm"],["Assembled Height","Approximately 143 mm"],["Assembled Envelope","Approximately H143 × Ø98 mm; C82 finish reference"],
  ["Neck Finish","82 mm reference"],["Neck Inner / Outer Diameter","80 / 87 mm"],["Closure","White PE GZ-85 tamper-evident screw cap"],["Closure Envelope","Approximately H24 × Ø87 mm"],
  ["Liner","Foamed aluminium-foil liner for sealing trials"],["Maximum Label Reference","L30 × H80 mm; confirm orientation and usable panel"],["Recommended Contents","Honey, compatible sauces, solids, granules and powders"],["Recommended Filling Temperature","Below 60°C / 140°F"],
  ["Maximum Jar Temperature","Approximately 67°C / 153°F"],["Jar Case Pack / Carton","168 jars / 80 × 55.5 × 46 cm"],["Jar Carton Gross / Net","11.1 / 9.6 kg"],["Cap Case Pack / Carton","800 caps / 61 × 49 × 50.5 cm"],
  ["Cap Carton Gross / Net","15.1 / 13.6 kg"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "750 mL water capacity with approximately 835 mL brimful capacity",
  "Clear PET walls present honey colour and fill level",
  "Large cylindrical body provides a generous label and product-display area",
  "Wide 82 mm neck reference supports filling and spoon access",
  "GZ-85 tamper-evident cap provides a visible first-open feature",
  "Foam-backed aluminium foil liner for sealing trials",
  "Jar or cap colours, labels, silk screen, heat transfer and shrink decoration",
] as const;

export default function PetHoneyJar750WhiteTamperEvidentCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="fd98-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="FD-98 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="fd98-specifications-heading">Product Specifications</h2><p>We measure the 750 mL capacity of FD-98 with water. Filled to the brim, the jar holds about 835 mL.</p><p>To check your net fill weight, weigh an empty sample and then weigh it again after filling it at your usual temperature. Leave the same amount of space under the cap as you would in production.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Large Wide-Mouth Jar and Label Area</h3><p>With the cap fitted, the jar is approximately 143 mm high and 98 mm across. The jar itself is approximately 138 mm high, with the shoulder at about 115 mm. The broad clear body gives honey strong shelf presence while keeping colour and fill level visible.</p><p>Use 30 × 80 mm as a starting point for your label. We’ll check the orientation and usable area on a sample before you print.</p></section>
      <section><h3>White 82 mm Tamper-Evident Cap</h3><p>The white PE GZ-85 cap is approximately 87 mm in outside diameter and 24 mm high. We also offer black caps.</p><p>We can help you test a foam-backed aluminium foil liner. Check the tightening torque, seal and tamper band on a filled jar.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET jar weighs approximately 55 g and the PE cap approximately 16 g. Do not hot-fill this jar. Keep machine filling below 60°C (140°F). The maximum jar temperature is about 67°C (153°F). Protect empty jars from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 168 jars per carton and 800 caps per separate carton. We’ll confirm gross and net carton weights for your shipment.</p><p>Ask us about custom colours, labels, screen printing and heat transfers. We can also discuss shrink sleeves.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number FD-98, your target fill weight, quantity and destination. Tell us how you seal your jars so we can recommend a suitable liner.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Seal Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="fd98-additional-heading"><h2 id="fd98-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="fd98-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="fd98-related-heading">Related PET Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
