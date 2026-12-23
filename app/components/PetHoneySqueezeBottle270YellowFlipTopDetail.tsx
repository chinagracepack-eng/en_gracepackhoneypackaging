import Link from "next/link";

const related = [
  {href:"/products/320ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/320ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 320 mL",title:"320 mL Clear PET Honey Squeeze Bottle",text:"A broader ribbed bottle with the same yellow flip-top dispensing format."},
  {href:"/products/356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 356 mL",title:"356 mL Clear PET Honey Squeeze Bottle",text:"A larger clear PET option for retail honey and compatible sauce applications."},
  {href:"/products/175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 175 mL",title:"175 mL Clear PET Honey Squeeze Bottle",text:"A compact ribbed squeeze bottle for smaller retail and sample formats."},
] as const;

const info = [
  ["Part Number","YGS-SPP2390"],["Water / Brimful Capacity","270 mL / 285 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","PET / PP"],
  ["Bottle / Cap Weight","22 g ± 1 g / 5.6 g ± 1 g"],["Bottle / Shoulder Height","142.2 mm / 122.3 mm"],["Assembled Height","Approximately 152.6 mm"],["Assembled Envelope","Approximately H152.6 × D75.2 × F43.8 × C37 mm"],
  ["Neck Finish","37-400 reference; approve against the drawing and physical sample"],["Neck Inner / Outer Diameter","36 / 40 mm"],["Closure","Yellow PP hinged flip-top dispensing cap"],["Closure Envelope","Approximately H21 × D40 mm"],
  ["Liner Options","Paper aluminium foil, foamed aluminium foil and compression gasket"],["Maximum Label Reference","Approximately 45 × 70 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","300 bottles / 75 × 48 × 45.5 cm / 7.8 / 6.8 kg gross / net"],["Cap Case Pack / Carton","1,200 caps / 50 × 40 × 28 cm / 8 / 7 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Sample Lead Time","Approximately 3 days for in-stock samples"],
] as const;

const benefits = [
  "270 mL water capacity with approximately 285 mL brimful capacity",
  "Clear ribbed PET body presents honey colour while supporting grip and squeeze control",
  "Yellow 37-400 hinged flip-top cap supports convenient repeat dispensing",
  "Broad front and back panels provide an approximately 45 × 70 mm label reference",
  "Paper aluminium foil, foamed aluminium foil and compression gasket options for sample trials",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetHoneySqueezeBottle270YellowFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp2390-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP2390 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp2390-specifications-heading">Product Specifications</h2><p>We pair the ribbed bottle with a hinged PP cap. You can try a sample to see how the bottle feels when squeezed and how the honey flows through the opening.</p><p>The bottle holds 270 mL of water at the nominal fill level and about 285 mL to the brim. To check the net weight, fill a sample with your honey at your usual filling temperature, leaving the headspace you need.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Ribbed Bottle and Label Area</h3><p>The bottle is approximately 142.2 mm high, with the shoulder at about 122.3 mm. The assembled pack is approximately 152.6 mm high, 75.2 mm wide and 43.8 mm deep, with a C37 finish reference. Horizontal side ribs support grip while the broad front and back panels provide space for branding and product information.</p><p>Allow up to 45 × 70 mm for your label. Send us your artwork so we can check the orientation, seams and fit on a sample before printing.</p></section>
      <section><h3>Yellow 37-400 Flip-Top Cap</h3><p>The yellow PP closure is approximately 40 mm in diameter and 21 mm high. Its hinged top opens to expose the dispensing outlet, while the ribbed lower skirt supports handling.</p><p>We can help you compare paper-backed foil, foam-backed foil and compression gaskets. Try the assembled sample with your honey. Check cap fit, hinge durability, opening force, flow and cut-off, then check for leaks.</p></section>
      <section><h3>Material and Temperature Limits</h3><p>The clear PET bottle weighs approximately 22 g and the PP cap approximately 5.6 g. The transparent body is designed to display honey colour and clarity; UV and light-exposure requirements must be validated with the intended contents and shelf-life protocol.</p><p>This bottle is <strong>not suitable for hot filling</strong>. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and excessive stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack bottles and caps separately. See the table below for carton sizes and quantities. We’ll confirm carton weights and pallet arrangements for your shipment.</p><p>We can discuss labels, screen printing and heat transfers for your order. Allow about three days for in-stock samples.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us your target honey weight, filling temperature, preferred cap colour, order quantity and destination. Include any artwork or sealing requirements.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Flow Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp2390-additional-heading"><h2 id="ygsspp2390-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp2390-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp2390-related-heading">Related PET Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
