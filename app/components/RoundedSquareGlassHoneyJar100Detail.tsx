import Link from "next/link";

const specifications = [
  ["Model", "YGS-SPP0588"],
  ["Catalog capacity", "100 mL"],
  ["Reference honey fill", "Approx. 140 g"],
  ["Dimensions", "58 mm width × 77 mm height"],
  ["Jar material", "Clear glass"],
  ["Jar shape", "Rounded square"],
  ["Available lid", "Black screw lid"],
  ["Use", "Empty honey packaging for commercial filling"],
] as const;

const benefits = [
  "100 mL glass format for approximately 140 g of honey",
  "Rounded square body combines flat label panels with softened corners",
  "Clear glass keeps the honey colour and clarity visible",
  "Broad front panel provides a practical area for labels or decoration",
  "Black screw lid gives the finished pack a clean, high-contrast appearance",
  "Protective export-packing options are available for wholesale orders",
] as const;

export default function RoundedSquareGlassHoneyJar100Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="rounded-square-glass-jar-100-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="100 mL rounded square glass honey jar information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="rounded-square-glass-jar-100-specifications-heading">100 mL Rounded Square Glass Honey Jar Specifications</h2>
              <p>Model YGS-SPP0588 is a clear glass honey jar with a rounded square body and black screw lid. Its 100 mL catalog capacity is suitable for an approximately 140 g honey fill.</p>
              <p>We use your honey density, filling temperature and preferred headspace to set the final net weight and visible fill line.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Black Screw Lid and Sealing Options</h3>
              <p>We match the black screw lid, liner or sealing compound to the jar finish and filling process. Sample packs can be prepared for opening, reclosure and filled-pack leakage checks.</p>
            </section>
            <section>
              <h3>Labels and Export Packing</h3>
              <p>The broad front and back panels support single-panel or wraparound label layouts. Send us your artwork format and required information, and we will prepare the usable label area and placement details.</p>
              <p>For wholesale orders, we prepare divider, carton and pallet options around the order quantity and delivery destination.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Send us the model, target honey weight, order quantity, lid and sealing requirements, label plan and destination. We will prepare the jar, closure and export-packing options with a quotation.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="rounded-square-glass-jar-100-additional-heading">
            <h2 id="rounded-square-glass-jar-100-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/products/100ml-square-glass-honey-jar-black-lid/"><img src="/assets/honey-gallery/100ml-square-glass-honey-jar-black-lid/full-768.webp" alt="100 mL straight square glass honey jar with black lid" width="420" height="420" loading="lazy" decoding="async"/><span>SQUARE GLASS JAR · 100 mL</span><h3>100 mL Square Glass Honey Jar</h3><p>Compare the straighter square profile with the same 100 mL catalog capacity.</p></Link></article>
    </div></div></section>
  </>;
}
