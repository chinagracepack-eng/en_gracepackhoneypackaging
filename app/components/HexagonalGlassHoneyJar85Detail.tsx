import Link from "next/link";

const specifications = [
  ["Model", "YGS-SPP0583"],
  ["Catalog capacity", "85 mL"],
  ["Reference honey fill", "Approx. 120 g"],
  ["Dimensions", "55 mm diameter × 72 mm height"],
  ["Jar material", "Clear glass"],
  ["Jar shape", "Hexagonal"],
  ["Available lid", "Black screw lid"],
  ["Use", "Empty honey packaging for commercial filling"],
] as const;

const benefits = [
  "Compact 85 mL format for approximately 120 g of honey",
  "Six flat glass panels create a distinctive hexagonal shelf profile",
  "Clear glass keeps the honey colour and clarity visible",
  "Flat body panels provide practical areas for labels or decoration",
  "Black screw lid gives the finished pack a clean, high-contrast appearance",
  "Protective export-packing options are available for wholesale orders",
] as const;

export default function HexagonalGlassHoneyJar85Detail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="hexagonal-glass-jar-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="85 mL hexagonal glass honey jar information">
          <a className="active" href="#specifications">Specifications</a>
        </nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="hexagonal-glass-jar-specifications-heading">85 mL Hexagonal Glass Honey Jar Specifications</h2>
              <p>Our clear six-sided jar measures 55 mm in diameter and 72 mm in height. Its flat panels give you space for a front label and product information on the back.</p>
              <p>For an 85 mL jar, use 120 g of honey as a starting point. Try a sample at your filling temperature to check the net weight and the space under the lid.</p>
            </section>
            <section>
              <h3>Key Benefits</h3>
              <ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section>
              <h3>Black Screw Lid and Sealing Options</h3>
              <p>We help you choose a liner or sealing compound for your filling process. You can test a filled sample for leaks and check how easily the lid opens and closes.</p>
            </section>
            <section>
              <h3>Labels and Export Packing</h3>
              <p>Send us your artwork and we’ll check how a front, back or wraparound label fits the six panels.</p>
              <p>We can recommend carton dividers and pallet layouts based on your order size and destination.</p>
            </section>
            <div className="a71-detail-cta" id="ordering">
              <p>For a quote, send us model YGS-SPP0583, your target fill weight, quantity and destination. Include any labelling or sealing requirements.</p>
              <div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a></div>
            </div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="hexagonal-glass-jar-additional-heading">
            <h2 id="hexagonal-glass-jar-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>
              {specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}
            </tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/products/metal-twist-off-honey-jar-lids/"><img src="/assets/honey-gallery/metal-twist-off-honey-jar-lids/full-768.webp" alt="Metal lids for glass honey jars" width="420" height="420" loading="lazy" decoding="async"/><span>LIDS · GLASS JAR OPTIONS</span><h3>Metal Lids for Glass Honey Jars</h3><p>Choose lid finishes and sealing compounds for compatible glass honey jars.</p></Link></article>
    </div></div></section>
  </>;
}
