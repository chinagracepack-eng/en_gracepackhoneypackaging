import Link from "next/link";

const specifications = [
  ["Model", "YGS-SPP0586"],
  ["Catalog capacity", "80 mL"],
  ["Reference honey fill", "Approx. 110 g"],
  ["Dimensions", "51 mm width × 54 mm height"],
  ["Jar material", "Clear glass"],
  ["Jar shape", "Square"],
  ["Available lid", "Black screw lid"],
  ["Use", "Empty honey packaging for commercial filling"],
] as const;

const benefits = [
  "80 mL glass format for approximately 110 g of honey",
  "Compact square body creates a clean shelf and gift-pack presentation",
  "Clear glass keeps the honey color and clarity visible",
  "Flat body panels provide practical areas for labels or decoration",
  "Black screw lid gives the finished pack a simple, high-contrast appearance",
  "We offer protective packing for wholesale shipments",
] as const;

export default function SquareGlassHoneyJar80Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="square-glass-jar-80-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="80 mL square glass honey jar information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="square-glass-jar-80-specifications-heading">80 mL Square Glass Honey Jar Specifications</h2>
              <p>If you’re assembling a tasting set, try the jar in your box insert with the lid in place.</p>
              <p>The final net weight depends on honey density, filling temperature and the space you leave under the lid. We’ll help you check the fill level before you order.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Black Screw Lid and Sealing Options</h3>
              <p>We’ll help you choose a liner or sealing compound for the black screw lid. Fill a sample on your line, then check for leaks and try opening and resealing the jar.</p>
            </section>
            <section>
              <h3>Labels and Export Packing</h3>
              <p>For a small front panel, start with a short label. We’ll check the fit and show you where a second label or batch code can go.</p>
              <p>We’ll recommend carton dividers to keep the jars apart and confirm carton quantities and pallet options for your destination.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>For a quote on YGS-SPP0586, tell us how many jars you need, where to ship them and how you plan to fill and seal them.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a></div></div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="square-glass-jar-80-additional-heading">
            <h2 id="square-glass-jar-80-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/products/85ml-hexagonal-glass-honey-jar-black-lid/"><img src="/assets/honey-gallery/85ml-hexagonal-glass-honey-jar-black-lid/full-768.webp" alt="85 mL hexagonal glass honey jar with black lid" width="420" height="420" loading="lazy" decoding="async"/><span>HEXAGONAL GLASS JAR · 85 mL</span><h3>85 mL Hexagonal Glass Honey Jar</h3><p>Compare the six-sided 85 mL format for approximately 120 g honey fills.</p></Link></article>
    </div></div></section>
  </>;
}
