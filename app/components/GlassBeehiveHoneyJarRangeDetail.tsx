import Link from "next/link";

const variants = [
  ["YGS-SPP0448", "100 mL", "Approx. 140 g", "54 × 81 mm"],
  ["YGS-SPP0449", "200 mL", "Approx. 250 g", "64 × 94 mm"],
  ["YGS-SPP0450", "350 mL", "Approx. 500 g", "83 × 112 mm"],
  ["YGS-SPP0451", "720 mL", "Approx. 1,000 g", "102 × 149 mm"],
] as const;

const additionalInformation = [
  ["Models", "YGS-SPP0448 / 0449 / 0450 / 0451"],
  ["Jar material", "Clear glass"],
  ["Custom capacities", "Available for custom orders"],
  ["Honey fill options", "Approx. 140 g / 250 g / 500 g / 1,000 g"],
  ["Catalog capacities", "100 mL / 200 mL / 350 mL / 720 mL"],
  ["Available lid", "Black screw lid with liner or sealing options selected for the filling process"],
  ["Use", "Empty honey packaging for commercial filling"],
  ["Order options", "Lid, liner or compound, label area, carton pack and MOQ"],
] as const;

const benefits = [
  "Four existing capacities for sample, retail and family-size honey packs",
  "Other capacities can be developed for custom orders",
  "Clear glass body keeps the honey visible while the barrel-style ribs create a consistent product family",
  "Black screw lids create a consistent shelf presentation across all four capacities",
  "Model-specific dimensions support label, divider-carton and filling-line planning",
  "Reference honey fills cover approximately 140 g, 250 g, 500 g and 1,000 g",
  "We supply the selected jar with compatible lid, sealing and protective export-packing options",
] as const;

const related = [
  {
    href: "/products/metal-twist-off-honey-jar-lids/",
    image: "/assets/honey-gallery/metal-twist-off-honey-jar-lids/full-768.webp",
    meta: "LIDS · MATCH SELECTED JAR",
    title: "Metal Lids for Glass Honey Jars",
    text: "Choose metal lid finishes and sealing compounds for compatible glass honey jars.",
  },
] as const;

export default function GlassBeehiveHoneyJarRangeDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="glass-beehive-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="Glass beehive honey jar information">
          <a className="active" href="#specifications">Specifications</a>
        </nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy" style={{ minWidth: 0 }}>
            <section>
              <h2 id="glass-beehive-specifications-heading">Glass Beehive Honey Jar Specifications</h2>
              <p>Our smallest beehive jar holds about 140 g of honey and our largest holds about 1 kg. Use the table below to compare all four sizes.</p>
              <p>The actual fill weight depends on your honey’s density, filling temperature and how much space you leave under the lid. We can prepare samples for a filling trial.</p>
            </section>
            <section>
              <h3>Current Capacities</h3>
              <div className="bear320-table-wrap" role="region" aria-label="Glass beehive honey jar size specifications" tabIndex={0}>
                <table>
                  <thead><tr><th>Model</th><th>Catalog capacity</th><th>Reference honey fill</th><th>Diameter × height</th></tr></thead>
                  <tbody>{variants.map(([model, capacity, fill, dimensions]) => <tr key={model}><th scope="row">{model}</th><td>{capacity}</td><td>{fill}</td><td>{dimensions}</td></tr>)}</tbody>
                </table>
              </div>
            </section>
            <section>
              <h3>Key Benefits</h3>
              <ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section>
              <h3>Black Screw Lids and Sealing Options</h3>
              <p>We match the black screw lid and sealing compound to the jar size and your filling process.</p>
              <p>Fill a sample with your honey and check for leaks. Try opening and closing the lid several times.</p>
            </section>
            <section>
              <h3>Labels and Protective Export Packing</h3>
              <p>Send us your artwork so we can check how it fits between the ribs on your chosen jar.</p>
              <p>We can recommend dividers, cartons and pallet layouts for your order quantity and destination.</p>
            </section>
            <div className="a71-detail-cta" id="ordering">
              <p>Tell us your target fill weight, preferred jar size, quantity and destination. We’ll quote the jars, lids and protective packing together.</p>
              <div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Choose a Size</a></div>
            </div>
          </article>
          <aside className="a71-additional-information" aria-labelledby="glass-beehive-additional-heading">
            <h2 id="glass-beehive-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>
              {additionalInformation.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}
            </tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      {related.map((item) => <article key={item.href}><Link href={item.href}><img src={item.image} alt="" width="420" height="420" loading="lazy" decoding="async"/><span>{item.meta}</span><h3>{item.title}</h3><p>{item.text}</p></Link></article>)}
    </div></div></section>
  </>;
}
