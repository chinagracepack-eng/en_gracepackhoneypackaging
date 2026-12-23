import Link from "next/link";

const related = [
  {href:"/products/190ml-clear-pet-honey-bottle-yellow-36-5-400-silicone-valve-flip-top-cap/",image:"/assets/honey-gallery/190ml-clear-pet-honey-bottle-yellow-36-5-400-silicone-valve-flip-top-cap/full.webp",meta:"PET · 190 mL",title:"190 mL PET Honey Bottle",text:"A compact straight-sided bottle with a wide hinged dispensing closure."},
  {href:"/products/264ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap/",image:"/assets/honey-gallery/264ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap/full.webp",meta:"PET · 264 mL",title:"264 mL PET Honey Bottle",text:"A contoured bottle with a yellow silicone-valve flip-top closure."},
  {href:"/products/270ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/270ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 270 mL",title:"270 mL PET Honey Squeeze Bottle",text:"A ribbed squeeze bottle with a 37-400 flip-top dispensing cap."},
] as const;

const info = [
  ["Part Number","YGS-SPP2644"],["Mould Status","Private mould. No regional restrictions. Contact us to confirm access."],["Water / Brimful Capacity","245 mL / 260 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],
  ["Bottle / Cap Material","Clear PET / PP"],["Bottle / Cap Weight","27 g ± 1 g / 5.4 g ± 1 g"],["Bottle / Shoulder Height","108.3 mm / 91.5 mm"],["Height with Cap","We’ll confirm this on the assembled sample"],
  ["Bottle Dimensions","D72.4 × F53.2 × C37 mm"],["Neck Inner / Outer Diameter","34.7 / 40.5 mm"],["Closure","Orange PP single-flap hinged flip-top dispensing cap"],["Closure Size","Approximately 40.5 mm diameter × 17.3 mm high"],
  ["Liner Options","Paper aluminium foil, foamed aluminium foil and pressure-sensitive liner"],["Maximum Label Reference","60 × 55 mm; verify orientation and final die line"],["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],["Bottle Case Pack / Carton","270 bottles / 74 × 48 × 35 cm / 8.3 / 7.3 kg gross / net"],["Cap Case Pack / Carton","2,500 caps / 60 × 40 × 40 cm / 14.5 / 13.5 kg gross / net"],
  ["Reference Output","Bottle 1,200 pieces/hour; cap 550 pieces/hour"],["Reference MOQ","5,000 pieces"],["Custom Sample Lead Time","Approximately 7–10 days"],
] as const;

const benefits = [
  "245 mL water capacity with approximately 260 mL brimful capacity",
  "Clear broad-shouldered PET body presents honey colour and fill level",
  "Orange hinged flip-top cap supports controlled dispensing and convenient reclosure",
  "Flattened 72.4 × 53.2 mm profile creates a distinctive shelf-facing shape",
  "Paper foil, foamed foil and pressure-sensitive liner options for sample trials",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetHoneyBottle245OrangeFlipTopDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp2644-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP2644 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp2644-specifications-heading">Product Specifications</h2><p>The broad shoulders and flat front panel give you room to display your label. The hinged cap opens with one hand for dispensing honey or compatible sauces.</p><p>The bottle holds 245 mL of water at the nominal fill level and about 260 mL to the brim. To check the net weight, fill a sample with your honey at your usual filling temperature, leaving the headspace you need.</p><p>There are no regional sales restrictions, but we need to confirm mould access and ownership requirements before arranging samples or production.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Broad-Shouldered Bottle and Label Area</h3><p>The uncapped bottle is about 108.3 mm high, with the shoulder at 91.5 mm. The base measures 72.4 × 53.2 mm. We’ll check the overall height with your chosen cap fitted.</p><p>Allow up to 60 × 55 mm for your label. Send us your artwork so we can check the orientation, seams and fit on a sample before printing.</p></section>
      <section><h3>Orange Flip-Top Dispensing Cap</h3><p>The orange PP closure measures approximately 40.5 mm in diameter and 17.3 mm high. Its single hinged flap protects the dispensing outlet and supports convenient opening, controlled pouring and reclosure.</p><p>We can help you compare paper-backed foil, foam-backed foil and pressure-sensitive liners. Try the assembled sample with your honey. Check cap fit, hinge durability, opening force, flow and cut-off, then check for leaks.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 27 g and the PP closure approximately 5.4 g. The transparent body keeps honey colour and fill level visible; light-exposure and shelf-life requirements should be validated with the intended contents.</p><p>This bottle is <strong>not suitable for hot filling</strong>. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and excessive stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack bottles and caps separately. See the table below for carton sizes and quantities. We’ll confirm carton weights and pallet arrangements for your shipment.</p><p>We can discuss labels, screen printing and heat transfers for your order. Allow about 7–10 days for custom samples once we confirm mould access.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us your target honey weight, filling temperature, preferred cap colour, order quantity and destination. Include any artwork or sealing requirements.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Closure Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp2644-additional-heading"><h2 id="ygsspp2644-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp2644-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp2644-related-heading">Related PET Honey Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
