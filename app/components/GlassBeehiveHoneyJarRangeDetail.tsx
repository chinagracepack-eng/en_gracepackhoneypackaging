import Link from "next/link";

const variants = [
  ["YGS-SPP0448", "100 mL", "Approx. 140 g", "54 × 81 mm"],
  ["YGS-SPP0449", "Not stated", "Approx. 250 g", "64 × 94 mm"],
  ["YGS-SPP0450", "350 mL", "Approx. 500 g", "83 × 112 mm"],
  ["YGS-SPP0451", "720 mL", "Approx. 1,000 g", "102 × 149 mm"],
] as const;

const benefits = [
  "Four coordinated ribbed glass jar sizes for sample, retail and family-size honey packs",
  "Clear glass body keeps the honey visible while the barrel-style ribs create a consistent product family",
  "Black screw lids shown across the range for a unified shelf presentation",
  "Model-specific dimensions support label, divider-carton and filling-line planning",
  "Reference honey fills cover approximately 140 g, 250 g, 500 g and 1,000 g",
  "Jar, lid, sealing component and protective export packing are confirmed as one approved pack",
] as const;

const related = [
  {
    href: "/products/metal-twist-off-honey-jar-lids/",
    image: "/assets/honey-gallery/metal-twist-off-honey-jar-lids/full-768.webp",
    meta: "LIDS · MATCH SELECTED JAR",
    title: "Metal Lids for Glass Honey Jars",
    text: "Review lid finish, sealing compound and assembled-fit requirements for compatible glass jars.",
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
              <p>This coordinated range includes four clear glass jars with ribbed, beehive-inspired profiles and black screw lids. The sizes cover compact sample packs through 1 kg-class retail honey packs.</p>
              <p>The honey weights are reference fills rather than guaranteed net contents. Confirm the final fill weight, headspace and visible fill line with your honey, filling temperature and approved production sample.</p>
            </section>
            <section>
              <h3>Available Sizes</h3>
              <div className="bear320-table-wrap" role="region" aria-label="Glass beehive honey jar size specifications" tabIndex={0}>
                <table>
                  <thead><tr><th>Model</th><th>Catalog capacity</th><th>Reference honey fill</th><th>Diameter × height</th></tr></thead>
                  <tbody>{variants.map(([model, capacity, fill, dimensions]) => <tr key={model}><th scope="row">{model}</th><td>{capacity}</td><td>{fill}</td><td>{dimensions}</td></tr>)}</tbody>
                </table>
              </div>
              <p>YGS-SPP0449 is recorded by reference honey weight only; its liquid capacity is not stated in the supplied specification and should not be inferred from the other models.</p>
            </section>
            <section>
              <h3>Key Benefits</h3>
              <ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section>
              <h3>Black Lid and Sealing Confirmation</h3>
              <p>The product images show each jar with a black screw lid. The lid material, complete jar finish, sealing compound or liner and application torque were not included in the supplied parameters, so these items remain subject to the current lid specification and approved assembled sample.</p>
              <p>Test thread engagement, rim contact, opening and reclosure, filled-pack leakage and any warm-fill process before releasing the order. A nominal diameter alone does not confirm lid compatibility.</p>
            </section>
            <section>
              <h3>Labels and Protective Export Packing</h3>
              <p>Size the artwork on the physical jar because the ribbed shoulders and base reduce the usable straight label area. Confirm label height, wrap length, seam position and barcode readability with an actual-size proof.</p>
              <p>For export packing, approve the final unit count, dividers, top and bottom protection, carton dimensions and pallet arrangement for the selected model. The packing specification should be based on the finished jar-and-lid assembly.</p>
            </section>
            <div className="a71-detail-cta" id="ordering">
              <p>Send the model, target honey weight, order quantity, lid and sealing requirements, label plan and destination so we can confirm the complete glass jar pack and quotation.</p>
              <div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a><a href="#product-inquiry">Confirm a Size</a></div>
            </div>
          </article>
          <aside className="a71-specification-table" aria-label="Glass beehive honey jar range summary">
            <h2>Additional Information</h2>
            <dl>
              <div><dt>Models</dt><dd>YGS-SPP0448 / 0449 / 0450 / 0451</dd></div>
              <div><dt>Jar material</dt><dd>Clear glass</dd></div>
              <div><dt>Range</dt><dd>Four coordinated sizes</dd></div>
              <div><dt>Reference honey fills</dt><dd>Approx. 140 g / 250 g / 500 g / 1,000 g</dd></div>
              <div><dt>Catalog capacities</dt><dd>100 mL / not stated / 350 mL / 720 mL</dd></div>
              <div><dt>Closure shown</dt><dd>Black screw lid; material and sealing system to be confirmed</dd></div>
              <div><dt>Use</dt><dd>Empty honey packaging for commercial filling</dd></div>
              <div><dt>Order confirmation</dt><dd>Final lid, liner or compound, label area, carton pack and MOQ</dd></div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      {related.map((item) => <article key={item.href}><Link href={item.href}><img src={item.image} alt="" width="420" height="420" loading="lazy" decoding="async"/><span>{item.meta}</span><h3>{item.title}</h3><p>{item.text}</p></Link></article>)}
    </div></div></section>
  </>;
}
