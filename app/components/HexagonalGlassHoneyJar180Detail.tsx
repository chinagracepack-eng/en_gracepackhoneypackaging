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
  "Clear glass keeps the honey color and clarity visible",
  "Flat body panels provide practical areas for labels or decoration",
  "Black screw lid gives the finished pack a clean, high-contrast appearance",
  "We offer protective packing for wholesale shipments",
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
              <p>For a 250 g retail jar, try a sample with your usual honey to see where the fill line sits against the top of your label.</p>
              <p>The final net weight depends on honey density, filling temperature and the space you leave under the lid. We’ll help you check the fill level before you order.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Black Screw Lid and Sealing Options</h3>
              <p>We’ll help you choose a liner or sealing compound for the black screw lid. Fill a sample on your line, then check for leaks and try opening and resealing the jar.</p>
            </section>
            <section>
              <h3>Labels and Export Packing</h3>
              <p>We can check a label on one face or a longer design across several faces. Keep barcodes on a flat panel so they stay clear of the corners.</p>
              <p>We’ll recommend carton dividers to keep the jars apart and confirm carton quantities and pallet options for your destination.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>For a quote on YGS-SPP0585, tell us how many jars you need, where to ship them and how you plan to fill and seal them.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a></div></div>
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
