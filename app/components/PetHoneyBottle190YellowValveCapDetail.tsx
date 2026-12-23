import Link from "next/link";

const related = [
  {href:"/products/183ml-clear-pet-honey-jar-white-37-400-flip-top-cap/",image:"/assets/honey-gallery/183ml-clear-pet-honey-jar-white-37-400-flip-top-cap/full.webp",meta:"PET · 183 mL",title:"183 mL Clear PET Honey Jar",text:"A compact clear PET pack with a wide hinged dispensing closure."},
  {href:"/products/264ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap/",image:"/assets/honey-gallery/264ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap/full.webp",meta:"PET · 264 mL",title:"264 mL PET Bottle with Silicone Valve Cap",text:"A larger contoured bottle with a yellow silicone-valve flip-top cap."},
  {href:"/products/225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/",image:"/assets/honey-gallery/225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap/full.webp",meta:"PET · 225 mL",title:"225 mL PET Bottle with Silicone Valve Cap",text:"A compact alternative with a matched dual-colour valve closure."},
] as const;

const info = [
  ["Part Number","YGS-SPP2618"],["Water / Brimful Capacity","190 mL / 200 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],["Bottle / Cap Material","Clear PET / PP"],
  ["Bottle / Cap Weight","20.5 g ± 1 g / 12.2 g ± 1 g"],["Bottle / Shoulder Height","107.6 mm / 92.2 mm"],["Assembled Height","Approximately 117.3 mm"],["Assembled Envelope","Approximately H117.3 × D53.4 × C36.5 mm"],
  ["Neck Finish","36.5-400 reference; approve against the current drawing and matched sample"],["Neck Inner / Outer Diameter","35 / 53 mm"],["Closure","PP hinged flip-top cap with silicone dispensing valve"],["Closure Size","Approximately 53 mm diameter × 24.4 mm high"],
  ["Production Cap Colours","Black and white; yellow is shown in the photos"],["Liner Options","Paper aluminium foil, foamed aluminium foil and pressure-sensitive liner"],["Maximum Label Reference","168 × 75 mm; verify orientation and final die line"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","469 bottles / 61 × 49 × 51 cm / 11.2 / 10.2 kg gross / net"],["Cap Case Pack / Carton","500 caps / 50 × 40 × 28 cm / 7.1 / 6.1 kg gross / net"],
  ["Reference Output","Bottle 1,200 pieces/hour; cap 550 pieces/hour"],["Reference MOQ","5,000 pieces"],["Sample Lead Time","Approximately 3 days for in-stock samples"],
] as const;

const benefits = [
  "190 mL water capacity with approximately 200 mL brimful capacity",
  "Clear straight-sided PET body presents honey colour and fill level",
  "Wide hinged cap with silicone valve supports controlled dispensing and cleaner cut-off",
  "Compact 53.4 mm diameter profile suits smaller retail and sampling formats",
  "Paper foil, foamed foil and pressure-sensitive liner options for sample trials",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetHoneyBottle190YellowValveCapDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp2618-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP2618 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp2618-specifications-heading">Product Specifications</h2><p>We pair the straight-sided bottle with a PP flip-top cap. Try the silicone valve with your honey to see how easily the flow starts and stops.</p><p>The bottle holds 190 mL of water at the nominal fill level and about 200 mL to the brim. To check the net weight, fill a sample with your honey at your usual filling temperature, leaving the headspace you need.</p><p>Tell us your preferred cap colour before sampling. We’ll confirm whether we can supply yellow for your order.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Straight-Sided Bottle and Label Area</h3><p>The bottle is approximately 107.6 mm high, with the shoulder at about 92.2 mm. The assembled pack is approximately 117.3 mm high and 53.4 mm in diameter, with a C36.5 finish reference. The compact cylindrical body offers a clean presentation area for labels and printed decoration.</p><p>Allow up to 168 × 75 mm for your label. Send us your artwork so we can check the orientation, seams and fit on a sample before printing.</p></section>
      <section><h3>36.5-400 Flip-Top Silicone Valve Cap</h3><p>The PP closure measures approximately 53 mm in diameter and 24.4 mm high. Its hinged top protects the dispensing outlet, while the silicone valve is intended to support controlled flow and cleaner cut-off between uses.</p><p>We can help you compare paper-backed foil, foam-backed foil and pressure-sensitive liners. Try the assembled sample with your honey. Check cap fit, hinge durability, opening force, valve performance, flow and cut-off, then check for leaks.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 20.5 g and the PP closure approximately 12.2 g. The transparent body keeps honey colour and fill level visible; light-exposure and shelf-life requirements should be validated with the intended contents.</p><p>This bottle is <strong>not suitable for hot filling</strong>. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and excessive stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack bottles and caps separately. See the table below for carton sizes and quantities. We’ll confirm carton weights and pallet arrangements for your shipment.</p><p>We can discuss labels, screen printing and heat transfers for your order. Allow about three days for in-stock samples.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>For a quote, send us your target honey weight, filling temperature, preferred cap colour, order quantity and destination. Include any artwork or sealing requirements.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Discuss Valve Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp2618-additional-heading"><h2 id="ygsspp2618-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp2618-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp2618-related-heading">Related PET Honey Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
