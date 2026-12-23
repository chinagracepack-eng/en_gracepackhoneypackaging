import Link from "next/link";

const related = [
  {href:"/products/356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 356 mL",title:"356 mL Honey Squeeze Bottle",text:"A broad ribbed clear PET bottle with a yellow hinged flip-top cap."},
  {href:"/products/369ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/369ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 369 mL",title:"369 mL Honey Squeeze Bottle",text:"A larger broad ribbed clear PET bottle with the same cap family."},
  {href:"/products/175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 175 mL",title:"175 mL Honey Squeeze Bottle",text:"A compact ribbed clear PET bottle with a yellow hinged flip-top cap."},
] as const;

const info = [
  ["Part Number","YGS-SPP1658"],["Water / Brimful Capacity","320 mL / 334.6 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Closure Material","Clear PET / PP"],
  ["Bottle / Closure Weight","27 g ± 1 g / 5.6 g ± 1 g"],["Bottle / Shoulder Height","140 mm / 123.68 mm"],["Assembled Height","Approximately 150 mm"],["Assembled Envelope","Approximately H150 × W90.38 × D44.87 mm; confirm C37 reference"],
  ["Neck Finish","37-400 cap series. We confirm the neck finish on a sample."],["Neck Inner / Outer Diameter","36 / 40 mm; confirm against the approved drawing and sample"],["Closure","Yellow PP hinged flip-top dispensing cap"],["Closure Envelope","Approximately H21 × D40 mm"],
  ["Liner Options","Paper/aluminium foil, foamed aluminium foil or pressure-sensitive liner"],["Maximum Label Size","Approximately 60 × 85 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","270 bottles / 75 × 48 × 45.5 cm / 8.5 / 7.5 kg gross / net"],["Closure Case Pack / Carton","1,200 closures / 50 × 40 × 28 cm / 8 / 7 kg gross / net"],
  ["Reference MOQ","5,000. We’ll confirm how bottles and caps are counted in your quote."],["Stock Sample Lead Time","Approximately 3 days"],
] as const;

const benefits = [
  "320 mL water capacity with approximately 334.6 mL brimful capacity",
  "Clear PET body presents honey colour and remaining fill level",
  "Broad ribbed beehive profile creates a recognisable honey-category silhouette",
  "Yellow hinged flip-top cap supports convenient controlled dispensing",
  "Try the bottle, cap and liner together with your honey",
  "Front panel supports labels up to 60 × 85 mm",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetHoneySqueezeBottle320YellowFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1658-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1658 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1658-specifications-heading">Product Specifications</h2><p>We measure the 320 mL capacity of YGS-SPP1658 with water. Filled to the brim, the bottle holds about 334.6 mL.</p><p>To check how many grams of honey you can pack, fill a sample at your usual temperature and weigh the contents. Leave enough space under the cap for your filling process.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Broad Ribbed Bottle and Label Area</h3><p>The clear PET bottle is approximately 140 mm high and 123.68 mm to the shoulder. With the cap fitted, it is approximately 150 mm high, 90.38 mm wide and 44.87 mm deep. We’ll confirm the C37 neck dimensions on the drawing.</p><p>Use 60 × 85 mm as a guide to the maximum label size. Before printing, we can position your artwork on a sample to keep the edges clear of the ribs.</p></section>
      <section><h3>Yellow Flip-Top Cap and Liner Options</h3><p>The yellow PP closure is a hinged flip-top dispensing cap approximately 21 mm high and 40 mm in diameter. We’ll verify the neck dimensions against the drawing and test the fit with the 37-400 series cap on a sample before you order.</p><p>We can help you select a paper-backed foil, foam-backed foil or pressure-sensitive liner for your sealing equipment. Test the hinge and flow with your honey, then check the filled bottle for leaks.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 27 g and the PP closure approximately 5.6 g. This bottle is <strong>not suitable for hot filling</strong>. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Avoid prolonged exposure to sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack bottles and caps separately. You’ll find carton sizes and quantities below. We’ll confirm the carton weights and pallet layout for your shipment.</p><p>We offer labels, screen printing and heat transfers. Allow about three days for in-stock samples.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us YGS-SPP1658, your target fill weight, order quantity and destination. If you already use a cap, send us its drawing or a sample.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Liner Options</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1658-additional-heading"><h2 id="ygsspp1658-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1658-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1658-related-heading">Related Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
