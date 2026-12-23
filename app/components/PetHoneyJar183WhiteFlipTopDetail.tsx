import Link from "next/link";

const related = [
  {href:"/products/223ml-clear-pet-round-honey-jar-white-57-410-screw-lid/",image:"/assets/honey-gallery/223ml-clear-pet-round-honey-jar-white-57-410-screw-lid/full.webp",meta:"PET · 223 mL",title:"223 mL Clear PET Honey Jar",text:"A round clear PET jar with a white ribbed screw lid and a wider 57-410 finish."},
  {href:"/products/170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap/",image:"/assets/honey-gallery/170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap/full.webp",meta:"PET · 170 mL",title:"170 mL Clear PET Honey Jar",text:"A compact cylindrical clear PET jar with a black tamper-evident screw cap."},
  {href:"/products/283ml-clear-pet-honey-squeeze-bottle-white-37-400-flip-top-cap/",image:"/assets/honey-gallery/283ml-clear-pet-honey-squeeze-bottle-white-37-400-flip-top-cap/full.webp",meta:"PET · 283 mL",title:"283 mL PET Honey Bottle",text:"A taller clear PET format with a white 37-400 flip-top dispensing cap."},
] as const;

const info = [
  ["Part Number","YGS-SPP1988"],["Water / Brimful Capacity","183 mL / 196 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Jar / Cap Material","PET / PP"],
  ["Jar / Cap Weight","15 g ± 1 g / 12.2 g ± 1 g"],["Jar / Shoulder Height","93.5 mm / 79.8 mm"],["Assembled Height","Approximately 103.35 mm"],["Assembled Envelope","Approximately H103.35 × D72 × F47.4 × C37 mm"],
  ["Neck Finish","37-400. We check the fit against the drawing and a sample"],["Neck Inner / Outer Diameter","35 / 53 mm"],["Closure","White PP wide flip-top dispensing cap"],["Closure Envelope","Approximately H24.3 × D53 mm"],
  ["Liner Options","Paper aluminium foil, foamed aluminium foil and compression gasket"],["Maximum Label Size","Approximately 50 × 55 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Jar Temperature","Approximately 67°C / 153°F"],
  ["Jar Case Pack / Carton","315 jars / 74 × 48 × 30 cm / 6 / 5 kg gross / net"],["Cap Case Pack / Carton","500 caps / 50 × 40 × 28 cm / 7.5 / 6.5 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Sample Lead Time","Approximately 3 days for in-stock samples"],
] as const;

const benefits = [
  "183 mL water capacity with approximately 196 mL brimful capacity",
  "Compact curved clear PET body presents honey colour and clarity",
  "White 37-400 wide flip-top cap supports convenient repeat dispensing",
  "Ribbed closure skirt provides grip for opening and closing",
  "Paper aluminium foil, foamed aluminium foil and compression gasket options",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetHoneyJar183WhiteFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1988-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1988 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1988-specifications-heading">Product Specifications</h2><p>We measure the 183 mL capacity of YGS-SPP1988 with water. Filled to the brim, the jar holds about 196 mL.</p><p>To check how many grams of honey you can pack, fill a sample at your usual temperature and weigh the contents. Leave enough space under the cap for your filling process.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Compact Curved Jar and Label Area</h3><p>The jar is approximately 93.5 mm high, with the shoulder at about 79.8 mm. With the cap fitted, it is approximately 103.35 mm high, 72 mm wide and 47.4 mm deep, with a C37 finish reference. Its softly curved profile creates an approachable retail shape while keeping the footprint compact.</p><p>Use 50 × 55 mm as a guide to the maximum label size. Before printing, we can position your artwork on a sample to check the fit around the jar.</p></section>
      <section><h3>White 37-400 Wide Flip-Top Cap</h3><p>The white PP closure is approximately 53 mm in diameter and 24.3 mm high. Its ribbed lower skirt supports grip, while the wide hinged top provides access to the dispensing outlet.</p><p>We can help you choose between paper-backed foil, foam-backed foil and a compression gasket. Try a filled sample to check the hinge, flow and seal. Check for leaks after closing the cap.</p></section>
      <section><h3>Material and Temperature Limits</h3><p>The clear PET jar weighs approximately 15 g and the PP cap approximately 12.2 g. Clear PET lets customers see the colour of your honey. If you need UV protection, test a filled sample under your expected storage conditions.</p><p>This jar is <strong>not suitable for hot filling</strong>. Keep machine filling below 60°C (140°F). The maximum jar temperature is about 67°C (153°F). Avoid prolonged exposure to sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack jars and caps separately. You’ll find carton sizes and quantities below. We’ll confirm the carton weights and pallet layout for your shipment.</p><p>We offer labels, screen printing and heat transfers. Allow about three days for in-stock samples.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us YGS-SPP1988, your target fill weight, order quantity and destination. Tell us how you plan to seal the jar.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Flow Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1988-additional-heading"><h2 id="ygsspp1988-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1988-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1988-related-heading">Related PET Honey Jars and Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
