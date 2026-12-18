import Link from "next/link";

const specifications = [
  ["Model", "YGS-SPP0587"],
  ["Catalog capacity", "100 mL"],
  ["Reference honey fill", "Approx. 140 g"],
  ["Dimensions", "55 mm width × 75 mm height"],
  ["Jar material", "Clear glass"],
  ["Jar shape", "Square"],
  ["Available lid", "Black screw lid"],
  ["Use", "Empty food packaging for commercial filling"],
] as const;

const benefits = [
  "100 mL glass format for approximately 140 g of honey",
  "Straight square body creates a clean shelf and gift-pack presentation",
  "Clear glass keeps honey, jam and preserve colours visible",
  "Flat body panels provide practical areas for labels or decoration",
  "Black screw lid gives the finished pack a simple, high-contrast appearance",
  "Protective export-packing options are available for wholesale orders",
] as const;

export default function SquareGlassHoneyJar100Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="square-glass-jar-100-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="100 mL square glass honey jar information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="square-glass-jar-100-specifications-heading">100 mL Square Glass Honey Jar Specifications</h2>
              <p>Model YGS-SPP0587 is a clear glass jar with a straight square body and black screw lid. Its 100 mL catalog capacity is suitable for an approximately 140 g honey fill, as well as portioned jam and preserve packs.</p>
              <p>We use your product density, filling temperature and preferred headspace to set the final net weight and visible fill line.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Black Screw Lid and Sealing Options</h3>
              <p>We match the black screw lid, liner or sealing compound to the jar finish and filling process. Sample packs can be prepared for opening, reclosure and filled-pack leakage checks.</p>
            </section>
            <section>
              <h3>Labels and Export Packing</h3>
              <p>The flat glass panels support front, back or wraparound label layouts. Send us your artwork format and required information, and we will prepare the usable label area and placement details.</p>
              <p>For wholesale orders, we prepare divider, carton and pallet options around the order quantity and delivery destination.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Send us the model, product, target fill weight, order quantity, lid and sealing requirements, label plan and destination. We will prepare the jar, closure and export-packing options with a quotation.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="square-glass-jar-100-additional-heading">
            <h2 id="square-glass-jar-100-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/products/80ml-square-glass-honey-jar-black-lid/"><img src="/assets/honey-gallery/80ml-square-glass-honey-jar-black-lid/full-768.webp" alt="80 mL square glass honey jar with black lid" width="420" height="420" loading="lazy" decoding="async"/><span>SQUARE GLASS JAR · 80 mL</span><h3>80 mL Square Glass Honey Jar</h3><p>Compare the shorter 80 mL format for approximately 110 g honey fills.</p></Link></article>
    </div></div></section>
  </>;
}
