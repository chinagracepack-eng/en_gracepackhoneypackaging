import Link from "next/link";

const related = [
  {href:"/products/250ml-clear-pet-honey-bear-bottle-yellow-flip-top-cap/",image:"/assets/honey-gallery/250ml-clear-pet-honey-bear-bottle-yellow-flip-top-cap/full.webp",meta:"PET · 250 mL",title:"250 mL Clear PET Honey Bear Bottle",text:"A related clear bear-shaped bottle with a yellow flip-top dispensing cap."},
  {href:"/products/160ml-pet-honey-bear-bottle-flip-top-cap/",image:"/assets/honey-gallery/160ml-pet-honey-bear-bottle-flip-top-cap/full.webp",meta:"PET · 160 mL",title:"160 mL PET Honey Bear Bottle",text:"A smaller bear-shaped PET format for compact honey packs and samples."},
] as const;

const info = [
  ["Part Number","YGS-SPP2286"],["Water / Brimful Capacity","235 mL / 250 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","PET / PP"],
  ["Bottle / Cap Weight","22.7 g ± 1 g / 5.6 g ± 1 g"],["Bottle / Shoulder Height","140 mm / 120.97 mm"],["Assembled Height","Approximately 150.65 mm"],["Assembled Envelope","Approximately H150.65 × D60 × F58 × C37 mm"],
  ["Neck Finish","37-400. We check the fit against the drawing and a sample"],["Neck Inner / Outer Diameter","36 / 40 mm"],["Closure","Yellow PP wide flip-top dispensing cap"],["Closure Envelope","Approximately H21 × D40 mm"],
  ["Liner Options","Paper aluminium foil, foamed aluminium foil and compression gasket"],["Maximum Label Size","Approximately 30 × 45 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","240 bottles / 74 × 48 × 30 cm / 6.5 / 5.5 kg gross / net"],["Cap Case Pack / Carton","1,200 caps / 50 × 40 × 28 cm / 8 / 7 kg gross / net"],
  ["Reference MOQ","5,000 sets"],["Sample Lead Time","Approximately 3 days for in-stock samples"],
] as const;

const benefits = [
  "235 mL water capacity with approximately 250 mL brimful capacity",
  "Clear bear-shaped PET body presents honey colour and creates strong shelf recognition",
  "Yellow 37-400 wide flip-top cap supports convenient repeat dispensing",
  "Textured bear details and a defined front panel support playful retail presentation",
  "Paper aluminium foil, foamed aluminium foil and compression gasket options",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetHoneyBearBottle235YellowFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp2286-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP2286 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp2286-specifications-heading">Product Specifications</h2><p>We measure the 235 mL capacity of YGS-SPP2286 with water. Filled to the brim, the bottle holds about 250 mL.</p><p>To check how many grams of honey you can pack, fill a sample at your usual temperature and weigh the contents. Leave enough space under the cap for your filling process.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Bear-Shaped Bottle and Label Area</h3><p>The bottle is approximately 140 mm high, with the shoulder at about 120.97 mm. With the cap fitted, it is approximately 150.65 mm high, 60 mm wide and 58 mm deep, with a C37 finish reference. Sculpted ears, facial details, arms and feet create a distinctive honey-bear silhouette while the rectangular front body area supports product presentation.</p><p>Use 30 × 45 mm as a guide to the maximum label size. Before printing, we can position your artwork on a sample to keep the edges clear of the bear’s arms.</p></section>
      <section><h3>Yellow 37-400 Wide Flip-Top Cap</h3><p>The yellow PP closure is approximately 40 mm in diameter and 21 mm high. Its ribbed lower skirt supports grip, while the wide hinged top provides access to the dispensing outlet.</p><p>We can help you choose between paper-backed foil, foam-backed foil and a compression gasket. Try a filled sample to check the hinge, flow and seal. Check for leaks after closing the cap.</p></section>
      <section><h3>Material and Temperature Limits</h3><p>The clear PET bottle weighs approximately 22.7 g and the PP cap approximately 5.6 g. Clear PET lets customers see the colour of your honey. If you need UV protection, test a filled sample under your expected storage conditions.</p><p>This bottle is <strong>not suitable for hot filling</strong>. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Avoid prolonged exposure to sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack bottles and caps separately. You’ll find carton sizes and quantities below. We’ll confirm the carton weights and pallet layout for your shipment.</p><p>We offer labels, screen printing and heat transfers. Allow about three days for in-stock samples.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us YGS-SPP2286, your target fill weight, order quantity and destination. Include your label design if you have one.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Flow Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp2286-additional-heading"><h2 id="ygsspp2286-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp2286-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp2286-related-heading">Related PET Honey Bear Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
