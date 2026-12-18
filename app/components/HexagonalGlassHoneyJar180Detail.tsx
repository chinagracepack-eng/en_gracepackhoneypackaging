import Link from "next/link";

const specifications = [
  ["Model", "YGS-SPP0585"],
  ["Catalog capacity", "180 mL"],
  ["Reference honey fill", "Approx. 250 g"],
  ["Dimensions", "68 mm diameter × 86 mm height"],
  ["Jar material", "Clear glass"],
  ["Jar shape", "Hexagonal"],
  ["Available lid", "Black screw lid"],
  ["Use", "Empty honey packaging for commercial filling"],
] as const;

const benefits = [
  "180 mL glass format for approximately 250 g of honey",
  "Six flat glass panels create a distinctive hexagonal shelf profile",
  "Clear glass keeps the honey colour and clarity visible",
  "Flat body panels provide practical areas for labels or decoration",
  "Black screw lid gives the finished pack a clean, high-contrast appearance",
  "Protective export-packing options are available for wholesale orders",
] as const;

export default function HexagonalGlassHoneyJar180Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="hexagonal-glass-jar-180-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="180 mL hexagonal glass honey jar information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="hexagonal-glass-jar-180-specifications-heading">180 mL Hexagonal Glass Honey Jar Specifications</h2>
              <p>Model YGS-SPP0585 is a clear glass honey jar with a six-sided body and black screw lid. Its 180 mL catalog capacity is suitable for an approximately 250 g honey fill.</p>
              <p>We use your honey density, filling temperature and preferred headspace to set the final net weight and visible fill line.</p>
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
            <div className="a71-detail-cta" id="ordering"><p>Send us the model, target honey weight, order quantity, lid and sealing requirements, label plan and destination. We will prepare the jar, closure and export-packing options with a quotation.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="hexagonal-glass-jar-180-additional-heading">
            <h2 id="hexagonal-glass-jar-180-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/products/100ml-hexagonal-glass-honey-jar-black-lid/"><img src="/assets/honey-gallery/100ml-hexagonal-glass-honey-jar-black-lid/full-768.webp" alt="100 mL hexagonal glass honey jar with black lid" width="420" height="420" loading="lazy" decoding="async"/><span>HEXAGONAL GLASS JAR · 100 mL</span><h3>100 mL Hexagonal Glass Honey Jar</h3><p>Choose the compact 100 mL format for approximately 140 g honey fills.</p></Link></article>
    </div></div></section>
  </>;
}
