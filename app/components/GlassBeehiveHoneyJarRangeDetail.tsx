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
          <article className="a71-product-copy">
            <section>
              <h2 id="glass-beehive-specifications-heading">Glass Beehive Honey Jar Specifications</h2>
              <p>This beehive-style glass honey jar is currently available in four capacities with black screw lids, covering compact sample packs through 1 kg-class retail honey packs. We can also develop other capacities for custom orders.</p>
              <p>The listed honey weights are practical fill guides. We use your honey density, filling temperature and preferred headspace to set the final net weight and visible fill line.</p>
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
              <p>Each jar is available with a black screw lid for a consistent shelf presentation. We match the lid finish, liner or sealing compound and application requirements to the selected jar and filling process.</p>
              <p>For samples and production, we prepare the jar-and-lid combination for checks covering thread engagement, rim contact, opening, reclosure and filled-pack leakage.</p>
            </section>
            <section>
              <h3>Labels and Protective Export Packing</h3>
              <p>We size the artwork around the usable straight body area between the ribbed shoulders and base. Send us the label format and required information, and we will prepare the label dimensions and placement guide.</p>
              <p>We prepare protective export packing for the selected model, including divider, carton and pallet options based on the order quantity and destination.</p>
            </section>
            <div className="a71-detail-cta" id="ordering">
              <p>Send us your preferred existing capacity or required custom capacity, target honey weight, order quantity, lid and sealing requirements, label plan and destination. We will prepare the glass jar, lid, sealing and export-packing options with a quotation.</p>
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
