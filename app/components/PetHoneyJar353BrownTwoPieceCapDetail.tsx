import Link from "next/link";

const related = [
  {href:"/products/325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap/",image:"/assets/honey-gallery/325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap/full.webp",meta:"PET · 325 mL",title:"325 mL Clear PET Honey Jar",text:"A square-round clear PET jar with a white 63-410 tamper-evident screw cap."},
  {href:"/products/498ml-clear-pet-honey-jar-black-perforated-screw-cap/",image:"/assets/honey-gallery/498ml-clear-pet-honey-jar-black-perforated-screw-cap/full.webp",meta:"PET · 498 mL",title:"498 mL Clear PET Honey Jar",text:"A wide-mouth clear PET jar with a black perforated screw closure."},
  {href:"/products/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/",image:"/assets/honey-gallery/220ml-clear-pet-honey-jar-gold-57mm-screw-lid/full.webp",meta:"PET · 220 mL",title:"220 mL Clear PET Honey Jar",text:"A rounded clear PET jar with a gold 57 mm screw lid."},
] as const;

const info = [
  ["Part Number","YGS-SPP0010"],["Water / Brimful Capacity","353 mL / 394 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","Clear PET / PP"],
  ["Bottle Weight","30 g ± 1 g"],["Cap / Outer Cover Weight","Approximately 9 g / 7.4 g; tolerance ± 1 g"],["Bottle / Shoulder Height","99.5 mm / 82.5 mm"],["Assembled Height","Approximately 121.5 mm"],
  ["Assembled Envelope","Approximately H121.5 × D77.3 mm; C60 finish reference"],["Neck Finish","60 mm reference"],["Neck Inner / Outer Diameter","59 / 62.7 mm"],["Closure","Brown PP two-piece closure with semi-transparent protective outer cover"],
  ["Closure Envelope","Approximately H37.6 × D62.7 mm"],["Liner Options","Paper-foil, foamed-foil and pressure-sensitive liners; confirm suitability"],["Maximum Label Size","Approximately 50 × 50 mm; confirm on approved sample"],["Recommended Contents","Honey, sauces, granules and compatible powders"],
  ["Recommended Filling Temperature","Below 60°C / 140°F"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Jar Case Pack / Carton","192 jars / 63 × 48 × 42.5 cm"],["Cap / Outer Cover Case Pack","1,100 caps / 1,300 outer covers; reference carton 73 × 48 × 29 cm"],
  ["Reference MOQ","5,000 pieces"],
] as const;

const benefits = [
  "353 mL water capacity with approximately 394 mL brimful capacity",
  "Two-piece closure combines a brown PP dispensing component with a semi-transparent protective cover",
  "Wide 60 mm finish supports easy filling and access",
  "Clear PET body presents honey colour and fill level",
  "Compact square-round profile provides a broad branding face",
  "We can help you choose from three liner options",
  "Custom jar and cap colours, labels, silk screen and heat-transfer decoration",
] as const;

export default function PetHoneyJar353BrownTwoPieceCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp0010-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP0010 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp0010-specifications-heading">Product Specifications</h2><p>Model YGS-SPP0010 holds 353 mL of water at the nominal fill level and about 394 mL when filled to the brim.</p><p>To check the net weight of honey, weigh an empty sample and then weigh it again after filling. Use your normal filling temperature and leave enough space under the cap. The difference is the weight of the honey.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Jar Profile and Label Area</h3><p>With the cap fitted, the jar is approximately 121.5 mm high and 77.3 mm in maximum outside diameter. The PET jar itself is approximately 99.5 mm high, with the shoulder at about 82.5 mm. The compact square-round profile offers a broad front panel while retaining a comfortable wide-mouth format.</p><p>Allow up to about 50 × 50 mm for your label. We can check the corners of your label against the curved edges of the jar.</p></section>
      <section><h3>Brown Two-Piece Protective Cap</h3><p>The two-piece PP cap is approximately 37.6 mm high and 62.7 mm in outside diameter. The translucent cover fits over the brown inner cap. The jar has a neck finish of 60 mm, with approximately 59 mm inner and 62.7 mm outer neck diameters.</p><p>We can help you choose a paper-backed foil, foam-backed foil or pressure-sensitive liner for your sealing process. Check that the jar seals properly and that the outer cover stays in place during shipping.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The PET jar weighs approximately 30 g. The cap and outer cover weigh approximately 9 g and 7.4 g. This jar is not suitable for hot filling. Keep machine filling below 60°C (140°F). The maximum jar temperature is about 67°C (153°F). Protect empty jars from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 192 jars per carton, weighing about 6 kg net and 7 kg gross. We pack the caps and covers separately, with 1,100 caps or 1,300 covers per carton. We’ll confirm carton sizes and weights in your quote.</p><p>Ask us about custom colours, labels, screen printing and heat transfers.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us the model number YGS-SPP0010, your target honey weight, order quantity and destination. Tell us how you plan to seal the jar.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Liner Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp0010-additional-heading"><h2 id="ygsspp0010-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp0010-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp0010-related-heading">Related PET Honey Jars</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
