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
  "Stepped shoulder adds grip and a recognisable honey-bottle profile",
  "Orange flip-top cap supports controlled dispensing and reclosure",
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
              <p>We supply this approximately 720 mL brown PET honey bottle with an orange PP flip-top dispensing cap and transparent tamper-evident band for about 1 kg honey fills. The upright cylindrical format combines a broad label area with a distinctive deep-brown retail presentation.</p>
              <p>The bottle, dispensing cap and tamper-evident component are supplied as a matched pack for commercial filling. We confirm the final fill line, cap flow, seal route, label area and transport packing with your honey and approved production sample.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Approximately 1 kg Honey Fill</h3>
              <p>This bottle is intended for approximately 1 kg of honey, with an estimated water capacity of about 720 mL. The honey weight is a reference fill because density varies with variety, moisture, temperature and selected headspace.</p>
              <p>We use your intended honey and filling conditions to confirm declared net weight, fill height and closure clearance. A filled sample brings pack weight, shelf appearance, dispensing performance and tamper evidence into the same approval.</p>
            </section>
            <section>
              <h3>Translucent Brown PET Body</h3>
              <p>The brown PET body gives the pack a rich visual tone while allowing the fill level to remain visible under suitable lighting. Its straight cylindrical walls provide generous space for branding, product information, nutrition panels and barcodes.</p>
              <p>Molded rings around the stepped shoulder strengthen the bottle profile and create additional grip during handling. We confirm the label die line, batch-code position and filled-pack stability using the approved sample.</p>
            </section>
            <section>
              <h3>Orange Tamper-Evident Flip-Top Cap</h3>
              <p>The orange PP closure combines a ribbed gripping surface with a hinged flip-top for repeated dispensing. A transparent tamper-evident band beneath the cap provides visible evidence of first opening and coordinates with the bottle finish.</p>
              <p>We match the closure, band and sealing route as one assembly. Opening force, honey flow, cutoff, reclosure, band separation and leakage resistance are tested with the intended honey before production approval.</p>
            </section>
            <section>
              <h3>Labeling and Retail Presentation</h3>
              <p>The uninterrupted central body supports large pressure-sensitive labels for brand artwork and regulatory information. The brown bottle, bright orange closure and transparent band create clear visual separation between the container, dispensing feature and tamper-evident element.</p>
              <p>Alternative bottle or closure colours can be reviewed for branded projects according to order quantity and the approved colour standard.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We supply empty bottles and matched closure assemblies for commercial honey filling. Carton quantity, inner protection and pallet arrangement are prepared around the order volume and destination to protect the bottle walls, shoulder rings, cap and tamper-evident band during transport.</p>
              <p>Include your target honey weight, quantity, filling temperature, sealing requirements, label plan and destination with the enquiry. We will prepare the sample route and quotation for the complete pack.</p>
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
      <article><Link href="/plastic-honey-bottles/"><img src="/assets/honey-gallery/clear-pet-honey-squeeze-bottle-range/full.webp" alt="PET honey bottle range with dispensing caps" width="1254" height="1254" loading="lazy" decoding="async"/><span>PET HONEY PACKAGING</span><h3>Plastic Honey Bottles</h3><p>Compare additional PET bottle capacities, colours, body shapes and dispensing closure options.</p></Link></article>
    </div></div></section>
  </>;
}
