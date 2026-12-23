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
  "Clear glass keeps the honey color and clarity visible",
  "Broad front panel provides a practical area for labels or decoration",
  "Black screw lid gives the finished pack a clean, high-contrast appearance",
  "We offer protective packing for wholesale shipments",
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
              <p>If you’re choosing between our two 100 mL square jars, this one has softer corners and a slightly wider body.</p>
              <p>The final net weight depends on honey density, filling temperature and the space you leave under the lid. We’ll help you check the fill level before you order.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Black Screw Lid and Sealing Options</h3>
              <p>We’ll help you choose a liner or sealing compound for the black screw lid. Fill a sample on your line, then check for leaks and try opening and resealing the jar.</p>
            </section>
            <section>
              <h3>Labels and Export Packing</h3>
              <p>For a single front label, leave space before the glass curves. We can also check a wraparound design against a sample.</p>
              <p>We’ll recommend carton dividers to keep the jars apart and confirm carton quantities and pallet options for your destination.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>For a quote on YGS-SPP0588, tell us how many jars you need, where to ship them and how you plan to fill and seal them.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a></div></div>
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
