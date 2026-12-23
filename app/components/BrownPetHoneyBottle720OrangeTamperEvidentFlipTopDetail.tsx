import Link from "next/link";

const specifications = [
  ["Product reference", "720 mL brown PET honey bottle"],
  ["Water capacity", "Approx. 720 mL"],
  ["Reference honey fill", "Approx. 1 kg"],
  ["Bottle material", "Translucent brown PET"],
  ["Bottle shape", "Upright cylindrical bottle with stepped shoulder"],
  ["Closure", "Orange PP flip-top dispensing cap"],
  ["Tamper evidence", "Transparent tamper-evident band"],
  ["Bottle finish", "Model-specific finish matched to the closure"],
  ["Label area", "Large central front and back body panels"],
  ["Use", "Empty packaging for commercial honey filling"],
] as const;

const benefits = [
  "Approximately 720 mL water capacity suits about 1 kg of honey",
  "Brown PET helps create a distinctive premium retail presentation",
  "Straight cylindrical body provides generous front and back label space",
  "Stepped shoulder adds grip and a recognizable honey-bottle profile",
  "Orange flip-top cap supports controlled dispensing and resealing",
  "Transparent tamper-evident band provides visible first-opening evidence",
] as const;

export default function BrownPetHoneyBottle720OrangeTamperEvidentFlipTopDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="brown-pet-orange-720-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="720 mL brown PET honey bottle information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="brown-pet-orange-720-specifications-heading">720 mL Brown PET Honey Bottle Specifications</h2>
              <p>We supply the 720 mL bottle empty with its matching cap. Ask us for a sample to check how the clear band separates on first opening.</p>
              <p>We’ll check the cap fit and sealing options with you and use the sample you approve as our production reference.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Approximately 1 kg Honey Fill</h3>
              <p>The bottle has a water capacity of about 720 mL. Use 1 kg as a starting point for your honey fill.</p>
              <p>Honey density varies with moisture content and temperature. Fill a sample at your usual temperature, weigh the honey and check how much space remains under the cap.</p>
            </section>
            <section>
              <h3>Translucent Brown PET Body</h3>
              <p>The stepped shoulder has raised rings for grip. You can see the fill level through the brown PET in good light.</p>
              <p>We can mark the label area on the bottle drawing so you can size your artwork before printing.</p>
            </section>
            <section>
              <h3>Orange Tamper-Evident Flip-Top Cap</h3>
              <p>The band below the cap shows when the bottle has been opened. The ribbed cap is easy to grip, and the hinged lid snaps shut between uses.</p>
              <p>Try opening the hinged lid, dispensing honey and closing it again. Check the seal after repeated use. Tell us if you need a different flow rate or seal.</p>
            </section>
            <section>
              <h3>Labeling and Retail Presentation</h3>
              <p>Keep your label below the shoulder rings. We can check the space for your barcode and batch code on the straight section.</p>
              <p>For custom colors, send us your color reference and order quantity. We’ll confirm which options we can offer.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We’ll confirm how many bottles and caps go in each carton and plan protective packing and pallet arrangements for your destination.</p>
              <p>To request a sample or quote for the 720 mL bottle, send us your target fill weight, filling temperature, order quantity and delivery destination. Include any sealing and labeling requirements.</p>
            </section>
          </article>
          <aside className="a71-additional-information" aria-labelledby="brown-pet-orange-720-additional-heading">
            <h2 id="brown-pet-orange-720-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/plastic-honey-bottles/"><img src="/assets/honey-gallery/clear-pet-honey-squeeze-bottle-range/full.webp" alt="PET honey bottle range with dispensing caps" width="1254" height="1254" loading="lazy" decoding="async"/><span>PET HONEY PACKAGING</span><h3>Plastic Honey Bottles</h3><p>Compare additional PET bottle capacities, colors, body shapes and dispensing closure options.</p></Link></article>
    </div></div></section>
  </>;
}
