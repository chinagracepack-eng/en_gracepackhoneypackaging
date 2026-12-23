import Link from "next/link";

const related = [
  {href:"/products/356ml-clear-pet-inverted-honey-squeeze-bottle-white-37-400-flip-top-cap/",image:"/assets/honey-gallery/356ml-clear-pet-inverted-honey-squeeze-bottle-white-37-400-flip-top-cap/full.webp",meta:"PET · 356 mL",title:"356 mL Clear PET Inverted Honey Bottle",text:"A cap-down bottle available without special authorisation with a white 37-400 stand-up flip-top cap."},
  {href:"/products/354ml-clear-pet-inverted-honey-squeeze-bottle-yellow-stand-up-flip-top-cap/",image:"/assets/honey-gallery/354ml-clear-pet-inverted-honey-squeeze-bottle-yellow-stand-up-flip-top-cap/full.webp",meta:"PET · 354 mL",title:"354 mL Clear PET Inverted Honey Bottle",text:"A clear cap-down bottle with a yellow stand-up dispensing closure."},
  {href:"/products/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/",image:"/assets/honey-gallery/360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap/full.webp",meta:"PET · 360 mL",title:"360 mL PET Inverted Honey Bottle",text:"A larger inverted PET format for ready-to-dispense honey packs."},
] as const;

const info = [
  ["Part Number","YGS-SPP2859"],
  ["Availability","Private mould. Not for general sale. Written authorisation required."],
  ["Water / Brimful Capacity","148 mL / 160 mL"],
  ["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],
  ["Bottle / Cap Material","Clear PET / PP"],
  ["Bottle / Cap Weight","17 g ± 1 g / 5.6 g ± 0.5 g"],
  ["Bottle / Shoulder Height","129 mm / 114 mm"],
  ["Assembled Height","Approximately 138 mm"],
  ["Assembled Envelope","Approximately H138 × D48 × C37 mm"],
  ["Finish Reference","38 mm; approve against the current drawing and matched sample"],
  ["Neck Inner / Outer Diameter","38 / 41 mm"],
  ["Closure","White PP hinged flip-top stand-up dispensing cap"],
  ["Closure Size","Approximately 40 mm diameter × 21 mm high"],
  ["Liner Options","Paper aluminium foil, foamed aluminium foil and pressure-sensitive liner"],
  ["Maximum Label Reference","15 × 20 mm; verify the final die line"],
  ["Recommended Contents","Honey and compatible sauces"],
  ["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],
  ["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","523 bottles / 61 × 51 × 44 cm / 10 / 9 kg gross / net"],
  ["Cap Case Pack / Carton","1,200 caps / 50 × 40 × 28 cm / 8 / 7 kg gross / net"],
  ["Reference Output","Ask us about production capacity"],
  ["Reference MOQ","5,000 pieces, subject to written private-mould authorisation"],
  ["Custom Sample Lead Time","Approximately 7–10 days, subject to authorised access"],
] as const;

const benefits = [
  "148 mL water capacity with approximately 160 mL brimful capacity",
  "Clear inverted PET body keeps honey close to the dispensing outlet",
  "White hinged flip-top stand-up cap supports cap-down storage and controlled dispensing",
  "Paper foil, foamed foil and pressure-sensitive liner options for sample trials",
  "Compact 15 × 20 mm maximum label reference for a small brand panel",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetInvertedHoneyBottle148RestrictedDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp2859-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP2859 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp2859-specifications-heading">Product Specifications</h2><p><strong>Written authorisation required.</strong> YGS-SPP2859 is not for general sale. We need written authorisation before we can provide samples, decorate bottles or start production.</p><p>The design pairs a clear 148 mL inverted PET bottle with a white PP hinged flip-top stand-up dispensing cap for honey and compatible sauces.</p><p>The bottle holds 148 mL of water at the nominal fill level and about 160 mL to the brim. To check the net weight, fill a sample with your honey at your usual filling temperature, leaving the headspace you need.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Inverted Bottle and Label Area</h3><p>The bottle is approximately 129 mm high, with the shoulder at about 114 mm. The assembled pack is approximately 138 mm high with a 48 mm diameter envelope and C37 reference. Its cap-down oval profile keeps honey close to the outlet while presenting a clean, compact retail silhouette.</p><p>Allow up to 15 × 20 mm for your label. Send us your artwork so we can check the orientation, seams and fit on a sample before printing.</p></section>
      <section><h3>White 38 mm Flip-Top Stand-Up Cap</h3><p>The white PP closure measures approximately 40 mm in diameter and 21 mm high. Its broad base supports cap-down presentation, while the hinged flap protects the dispensing outlet and supports controlled pouring and reclosure.</p><p>We can help you compare paper-backed foil, foam-backed foil and pressure-sensitive liners. Try the assembled sample with your honey. Check cap fit, hinge durability, opening force, flow and cut-off, then check for leaks.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 17 g and the PP closure approximately 5.6 g. The transparent body keeps honey colour and fill level visible; light-exposure and shelf-life requirements should be validated with the intended contents.</p><p>This bottle is <strong>not suitable for hot filling</strong>. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and excessive stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack bottles and caps separately. See the table below for carton sizes and quantities. We’ll confirm carton weights and pallet arrangements for your shipment.</p><p>We can discuss labels, screen printing and heat transfers for your order. Allow about 7–10 days for custom samples once we confirm written authorisation.</p></section>
      <section><h3>Confirm Availability Before Development</h3><p>Please wait for written confirmation before committing to tooling, artwork or filling equipment.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Send us your target fill weight, preferred cap, quantity and destination. We’ll check access to YGS-SPP2859 or suggest a similar bottle we can supply without private-mould authorisation.</p><div><a href="#product-inquiry">Check Availability</a><a href="#product-inquiry">Request an Alternative</a><a href="#product-inquiry">Discuss Closure Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp2859-additional-heading"><h2 id="ygsspp2859-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp2859-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp2859-related-heading">Alternative Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
