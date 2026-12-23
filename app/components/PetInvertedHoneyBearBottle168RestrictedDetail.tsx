import Link from "next/link";

const related = [
  {href:"/products/235ml-clear-pet-honey-bear-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/235ml-clear-pet-honey-bear-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 235 mL",title:"235 mL Clear PET Honey Bear Bottle",text:"An open-sale animal-shaped pack with a wide yellow dispensing cap."},
  {href:"/products/160ml-pet-honey-bear-bottle-flip-top-cap/",image:"/assets/honey-gallery/160ml-pet-honey-bear-bottle-flip-top-cap/full.webp",meta:"PET · 160 mL",title:"160 mL PET Honey Bear Bottle",text:"A compact open-sale honey bear bottle with a flip-top closure."},
  {href:"/products/175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/",image:"/assets/honey-gallery/175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap/full.webp",meta:"PET · 175 mL",title:"175 mL Clear PET Honey Squeeze Bottle",text:"A compact open-sale alternative with a yellow 37-400 flip-top cap."},
] as const;

const info = [
  ["Part Number","YGS-SPP2849"],["Availability","Private mould. Not for general sale. Written authorisation required."],["Water / Brimful Capacity","168 mL / 180 mL"],["Honey Net Weight","Confirm with actual honey density, temperature, headspace and fill level"],
  ["Bottle / Cap Material","Clear PET / PP"],["Bottle / Cap Weight","22 g ± 1 g / 5.6 g ± 1 g"],["Bottle / Shoulder Height","127.8 mm / 112.5 mm"],["Assembled Height","Approximately 137.3 mm"],
  ["Assembled Envelope","Approximately H137.3 × D68 × F49 × C37 mm"],["Finish Reference","37-400; approve against the current drawing and matched sample"],["Neck Inner / Outer Diameter","36 / 40 mm"],["Closure","Yellow PP single-flap hinged flip-top stand-up cap"],
  ["Closure Size","Approximately 40 mm diameter × 21 mm high"],["Liner Options","Paper aluminium foil, foamed aluminium foil and pressure-sensitive liner"],["Maximum Label Reference","25 × 25 mm; verify the final die line"],
  ["Recommended Contents","Honey and compatible sauces"],["Recommended Filling Temperature","Below 60°C / 140°F; not for hot filling"],["Maximum Bottle Temperature","Approximately 67°C / 153°F"],
  ["Bottle Case Pack / Carton","430 bottles / 61 × 49 × 51 cm / 10.5 / 9.5 kg gross / net"],["Cap Case Pack / Carton","1,200 caps / 50 × 40 × 28 cm / 8 / 7 kg gross / net"],
  ["Reference Output","Bottle 1,200 pieces/hour; cap 550 pieces/hour"],["Reference MOQ","5,000 pieces, subject to written private-mould authorisation"],["Custom Sample Lead Time","Approximately 7–10 days, subject to authorised access"],
] as const;

const benefits = [
  "168 mL water capacity with approximately 180 mL brimful capacity",
  "Clear inverted bear-shaped PET body presents honey colour and fill level",
  "Yellow hinged flip-top stand-up cap keeps the pack ready for controlled dispensing",
  "Paper foil, foamed foil and pressure-sensitive liner options for sample trials",
  "Compact 25 × 25 mm label reference supports a small front or back brand panel",
  "Labels, silk-screen printing and heat-transfer printing",
] as const;

export default function PetInvertedHoneyBearBottle168RestrictedDetail(){return <>
  <section className="a71-specification-region" id="specifications" aria-labelledby="ygsspp2849-specifications-heading"><div className="wrap a71-specification-shell">
    <nav className="a71-specification-tabs" aria-label="YGS-SPP2849 product information"><a className="active" href="#specifications">Specifications</a></nav>
    <div className="a71-specification-panel"><article className="a71-product-copy">
      <section><h2 id="ygsspp2849-specifications-heading">Product Specifications</h2><p><strong>Written authorisation required.</strong> YGS-SPP2849 is not for general sale. We need written authorisation before we can provide samples, decorate bottles or start production.</p><p>The design pairs a clear 168 mL inverted bear-shaped PET bottle with a yellow PP 37-400 hinged flip-top stand-up cap for honey and compatible sauces.</p><p>The bottle holds 168 mL of water at the nominal fill level and about 180 mL to the brim. To check the net weight, fill a sample with your honey at your usual filling temperature, leaving the headspace you need.</p></section>
      <section><h3>Key Benefits</h3><ul>{benefits.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><h3>Inverted Bear Bottle and Label Area</h3><p>The bottle is approximately 127.8 mm high, with the shoulder at about 112.5 mm. The assembled pack is approximately 137.3 mm high with a 68 × 49 mm envelope and C37 reference. Its cap-down bear silhouette keeps honey close to the outlet while creating a distinctive retail presentation.</p><p>Allow up to 25 × 25 mm for your label. Send us your artwork so we can check the orientation, seams and fit on a sample before printing.</p></section>
      <section><h3>Yellow 37-400 Flip-Top Stand-Up Cap</h3><p>The yellow PP closure measures approximately 40 mm in diameter and 21 mm high. Its broad base supports cap-down presentation, while the hinged flap protects the dispensing outlet and supports controlled pouring and reclosure.</p><p>We can help you compare paper-backed foil, foam-backed foil and pressure-sensitive liners. Try the assembled sample with your honey. Check cap fit, hinge durability, opening force, flow and cut-off, then check for leaks.</p></section>
      <section><h3>Clear PET and Temperature Limits</h3><p>The clear PET bottle weighs approximately 22 g and the PP closure approximately 5.6 g. The transparent body keeps honey colour and fill level visible; light-exposure and shelf-life requirements should be validated with the intended contents.</p><p>This bottle is <strong>not suitable for hot filling</strong>. Keep machine filling below 60°C (140°F). The maximum bottle temperature is about 67°C (153°F). Protect empty bottles from prolonged sunlight, temperatures above 35°C (95°F) and excessive stacking pressure.</p></section>
      <section><h3>Packing and Customisation</h3><p>We pack bottles and caps separately. See the table below for carton sizes and quantities. We’ll confirm carton weights and pallet arrangements for your shipment.</p><p>We can discuss labels, screen printing and heat transfers for your order. Allow about 7–10 days for custom samples once we confirm written authorisation.</p></section>
      <section><h3>Confirm Availability Before Development</h3><p>Please wait for written confirmation before committing to tooling, artwork or filling equipment.</p></section>
      <div className="a71-detail-cta" id="ordering"><p>Send us your target fill weight, preferred cap, quantity and destination. We’ll check access to YGS-SPP2849 or suggest a similar bottle we can supply without private-mould authorisation.</p><div><a href="#product-inquiry">Check Availability</a><a href="#product-inquiry">Request an Alternative</a><a href="#product-inquiry">Discuss Closure Tests</a></div></div>
    </article><aside className="a71-additional-information" aria-labelledby="ygsspp2849-additional-heading"><h2 id="ygsspp2849-additional-heading">Additional Information</h2><div className="a71-spec-table-wrap"><table><tbody>{info.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div></aside></div>
  </div></section>
  <section className="a71-related-section" aria-labelledby="ygsspp2849-related-heading"><div className="wrap"><div className="bear320-centered"><h2 id="ygsspp2849-related-heading">Alternative Bottles</h2></div><div className="a71-related-grid">{related.map(p=><Link href={p.href} key={p.href}><img src={p.image} width="768" height="512" loading="lazy" alt={p.title}/><div><p className="meta">{p.meta}</p><h3>{p.title}</h3><p>{p.text}</p><span className="text-link">View specifications</span></div></Link>)}</div></div></section>
</>}
