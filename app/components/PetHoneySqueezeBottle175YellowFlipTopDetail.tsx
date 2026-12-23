import Link from "next/link";

const related = [
  {href:"/products/183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/",image:"/assets/honey-gallery/183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap/full.webp",meta:"PET · 183 mL",title:"183 mL Honey Squeeze Bottle",text:"A tapered clear PET bottle with a yellow pointed-nozzle dispensing cap."},
  {href:"/products/180ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/180ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 180 mL",title:"180 mL Honey Squeeze Bottle",text:"A compact rounded clear PET bottle with a yellow 37-400 flip-top cap."},
  {href:"/products/186ml-pet-honey-squeeze-bottle-flip-top-cap/",image:"/assets/honey-gallery/186ml-pet-honey-squeeze-bottle-flip-top-cap/full.webp",meta:"PET · 186 mL",title:"186 mL Honey Squeeze Bottle",text:"A compact upright PET bottle with a yellow flip-top cap and induction liner option."},
] as const;

const info = [
  ["Part Number","YGS-SPP1477"],["Water / Brimful Capacity","175 mL / 190 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Closure Material","Clear PET / PP"],
  ["Bottle / Closure Weight","17.8 g ± 1 g / 5.5 g ± 1 g"],["Bottle / Shoulder Height","116 mm / 92 mm"],["Assembled Height","Approximately 126.8 mm"],["Assembled Envelope","Approximately H126.8 × W65.3 × D40 mm; confirm C37 reference"],
  ["Neck Finish","37-400"],["Neck Inner / Outer Diameter","36 / 40 mm; confirm against the approved drawing and sample"],["Closure","Yellow PP hinged flip-top dispensing cap"],["Closure Envelope","Approximately H21.2 × D40 mm"],
  ["Alternative Cap Colour","White; confirm availability"],["Liner Options","Paper/aluminium foil, foamed aluminium foil or pressure-sensitive liner"],["Maximum Label Size","Approximately 40 × 60 mm; verify usable artwork area"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","572 bottles / 75 × 48 × 50 cm / 11.5 / 10.5 kg gross / net"],["Closure Case Pack / Carton","1,200 closures / 50 × 40 × 28 cm / 8 / 7 kg gross / net"],
  ["Reference MOQ","5,000. We’ll confirm how bottles and caps are counted in your quote."],["Stock Sample Lead Time","Approximately 3 days"],
] as const;

const benefits = [
  "Compact 175 mL water capacity with approximately 190 mL brimful capacity",
  "Clear PET body presents honey colour and remaining fill level",
  "Ribbed beehive profile provides a distinctive honey-category silhouette",
  "Yellow hinged flip-top cap supports convenient controlled dispensing",
  "We match the 37-400 neck with the cap and liner",
  "Front panel supports labels up to 40 × 60 mm",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetHoneySqueezeBottle175YellowFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp1477-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP1477 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp1477-specifications-heading">Product Specifications</h2><p>We measure the 175 mL capacity of YGS-SPP1477 with water. Filled to the brim, the bottle holds about 190 mL.</p><p>To check how many grams of honey you can pack, fill a sample at your usual temperature and weigh the contents. Leave enough space under the cap for your filling process.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Ribbed Beehive Bottle and Label Area</h3><p>The clear PET bottle is approximately 116 mm high and 92 mm to the shoulder. With the cap fitted, it is approximately 126.8 mm high, 65.3 mm wide and 40 mm deep. We’ll confirm the C37 neck dimensions on the drawing.</p><p>Use 40 × 60 mm as a guide to the maximum label size. Before printing, we can position your artwork on a sample to check the spacing on the smaller panel.</p></section>
      <section><h3>Yellow 37-400 Flip-Top Cap and Liner Options</h3><p>The yellow PP closure is a hinged flip-top dispensing cap approximately 21.2 mm high and 40 mm in diameter.</p><p>We match the 37-400 neck to the cap and liner. Check the fit on a sample before setting up your filling line. For white caps, ask us to confirm the material and minimum order.</p><p>We can help you select a paper-backed foil, foam-backed foil or pressure-sensitive liner for your sealing equipment. Test the hinge and flow with your honey, then check the filled bottle for leaks.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 17.8 g and the PP closure approximately 5.5 g. This bottle is <strong>not suitable for hot filling</strong>. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Avoid prolonged exposure to sunlight, temperatures above 35°C (95°F) and heavy stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack bottles and caps separately. You’ll find carton sizes and quantities below. We’ll confirm the carton weights and pallet layout for your shipment.</p><p>We offer labels, screen printing and heat transfers. Allow about three days for in-stock samples.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us YGS-SPP1477, your target fill weight, order quantity and destination. Tell us whether you prefer yellow or white caps.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Liner Options</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp1477-additional-heading"><h2 id="ygsspp1477-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp1477-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp1477-related-heading">Related Small Honey Squeeze Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
