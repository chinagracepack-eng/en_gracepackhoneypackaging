import Link from "next/link";

const specifications = [
  ["Product reference", "3 kg handled PE honey jug"],
  ["Water capacity", "2200 mL"],
  ["Reference honey fill", "Approx. 3 kg"],
  ["Overall dimensions", "Approx. 236 × 159 × 90 mm"],
  ["Body material", "Natural PE"],
  ["Bottle weight", "118 g"],
  ["Cap material", "Yellow PP"],
  ["Cap weight", "8.5 g"],
  ["Cap reference", "60 mm"],
  ["Use", "Empty honey packaging for commercial filling"],
] as const;

const benefits = [
  "Integrated side handle supports carrying and controlled pouring",
  "2200 mL water capacity provides an approximately 3 kg honey-fill starting point",
  "Natural PE body combines low package weight with a large flat-sided format",
  "Yellow ribbed PP screw cap provides a broad gripping surface",
  "Front and back panels support large-format labels or direct decoration",
  "Suitable for bulk retail, foodservice, refill and wholesale honey programs",
] as const;

export default function PeHoneyJug3kgDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="pe-honey-jug-3kg-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="3 kg PE honey jug information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="pe-honey-jug-3kg-specifications-heading">3 kg PE Honey Jug Specifications</h2>
              <p>We supply this natural PE honey jug with an integrated handle and yellow PP screw cap. Its recorded 2200 mL water capacity provides a starting point for an approximately 3 kg honey fill.</p>
              <p>Honey density, filling temperature, headspace and the required fill line affect the final net weight. Confirm these details with a filled sample before production.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Yellow Screw Cap and Seal Selection</h3>
              <p>We match the yellow ribbed PP screw cap to the 60 mm finish reference and confirm any liner or sealing requirement around the intended honey, filling method and transport conditions. Approve application torque, reclosure and leakage performance with the complete filled pack.</p>
            </section>
            <section>
              <h3>Handle, Label Area and Export Packing</h3>
              <p>The molded handle supports carrying and pouring while the broad front and rear panels provide space for larger labels. We can confirm the usable artwork area from the approved jug sample.</p>
              <p>For wholesale orders, we prepare carton, separation and pallet options around the order quantity and delivery destination.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Send us your target honey weight, filling temperature, order quantity, cap and sealing requirements, label plan and destination. We will prepare the jug, closure and packing quotation.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="pe-honey-jug-3kg-additional-heading">
            <h2 id="pe-honey-jug-3kg-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/plastic-honey-jars/"><img src="/assets/honey-gallery/clear-pet-plastic-honey-jar-range-with-lids/full-768.webp" alt="Clear plastic honey jar range with white, gold and black lids" width="768" height="512" loading="lazy" decoding="async"/><span>PLASTIC HONEY PACKAGING</span><h3>Plastic Honey Jars</h3><p>Compare compact, wide-mouth and larger handled plastic honey packaging formats.</p></Link></article>
    </div></div></section>
  </>;
}
