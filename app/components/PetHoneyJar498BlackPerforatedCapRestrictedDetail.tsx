import Link from "next/link";

const related=[
  {href:"/products/490ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/490ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 490 mL",title:"490 mL PET Honey Squeeze Bottle",text:"A mid-size PET bottle with a conventional dispensing closure."},
] as const;

const info=[
  ["Part Number","AD-10"],["Water / Brimful Capacity","498 mL / 540 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],
  ["Jar / Cap Material","Clear PET / black PP"],["Jar / Cap Weight","34 g ± 1 g / 7.27 g ± 0.05 g"],["Jar / Shoulder Height","To be confirmed / 111.5 mm"],["Height with Cap","We’ll confirm the height on a sample"],
  ["Assembled Envelope","Approximately Ø83 mm; C63 finish reference"],["Finish Reference","63 mm"],["Neck Inner / Outer Diameter","64 / 65.42 mm"],["Closure","Black ribbed PP screw cap with central straw-marked opening"],
  ["Closure Envelope","Approximately H17.04 × Ø65.42 mm"],["Liner Options","Paperboard foil, pressure-sensitive or foamed-foil liners. Test one at a time"],["Label Reference","We’ll measure the label panel on a sample"],["Recommended Contents","Honey; validate any beverage or straw-use application separately"],
  ["Recommended Filling Temperature","Below 60°C / 140°F"],["Maximum Jar Temperature","Approximately 67°C / 153°F"],["Jar Case Pack","168 jars with caps packed separately as bundles"],["Jar Case Dimensions","71.5 × 53 × 41 cm"],
  ["Jar Carton Gross / Net","8.5 / 7 kg"],["Reference MOQ","5,000 pieces"],
] as const;

const benefits=["498 mL water capacity with approximately 540 mL brimful capacity","Clear PET body presents honey colour and fill level","Barrel-inspired ribbed profile creates a distinctive shelf silhouette","Wide 63 mm finish supports filling and cleaning access","Low-profile black ribbed cap provides a strong colour contrast","Central opening marked for a straw","We can help you test liner options","Reference case pack and carton dimensions support preliminary export planning"] as const;
const quote=["Target honey net weight, density and filling temperature","Whether the centre opening will be used with a straw, dipper or another accessory","Selected liner and sealing process","Required quantity, decoration and delivery schedule","Destination port"] as const;

export default function PetHoneyJar498BlackPerforatedCapRestrictedDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ad10-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="AD-10 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ad10-specifications-heading">Product Specifications</h2><p>Tell us whether you plan to use a straw, dipper or another accessory so we can check the opening and seal together.</p><p>We measure the 498 mL capacity of AD-10 with water. Filled to the brim, the jar holds about 540 mL. To check your net fill weight, weigh an empty sample and then weigh it again after filling it at your usual temperature. Leave the same amount of space under the cap as you would in production.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Barrel Profile and Label Area</h3><p>The jar measures about 83 mm across, with the shoulder at 111.5 mm. Raised rings frame a smooth central panel for your label.</p><p>Send us your artwork so we can check the label outline on the smooth area between the ribs.</p></section>
      <section><h3>Black 63 mm Perforated Screw Cap</h3><p>The black PP closure is approximately 65.42 mm in outside diameter and 17.04 mm high. Its ribbed edge supports grip, while the top includes a central opening with moulded “STRAW HERE” guidance. We’ll check the 63 mm neck and the seal with your chosen accessory.</p><p>We can discuss paperboard-backed foil, foam-backed foil and pressure-sensitive liners. Test the seal with the accessory you intend to use. We do not recommend pressure-sensitive liners for liquids such as honey, edible oils or seasonings with a high oil content.</p></section>
      <section><h3>Jar Height and Cap Fit</h3><p>We’ll confirm the jar height with and without the lid on a sample before you finalise your filling line settings or carton size.</p></section>
      <section><h3>PET Material and Temperature Limits</h3><p>The clear PET jar weighs approximately 34 g and the black PP cap approximately 7.27 g. Do not hot-fill this jar. Keep machine filling below 60°C (140°F). The maximum jar temperature is about 67°C (153°F). Protect empty jars from prolonged sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack 168 jars per carton and bundle the caps separately.</p><p>We can discuss colours, labels and printing. Please include the following details with your enquiry.</p><ul>{quote.map(x=><li key={x}>{x}</li>)}</ul></section>
      <div className="a71-detail-cta" id="ordering"><p>Tell us your target fill weight, order quantity and delivery destination. We’ll confirm pricing and sample lead times for your order.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Sealing Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ad10-additional-heading"><h2 id="ad10-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ad10-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ad10-related-heading">Related Products</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
