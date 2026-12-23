import Link from "next/link";

const specifications = [
  ["Product reference", "3 kg handled PE honey jug"],
  ["Water capacity", "2200 mL"],
  ["Reference honey fill", "Approx. 3 kg"],
  ["Overall dimensions", "Approx. 236 × 159 × 90 mm"],
  ["Body material", "Natural PE"],
  ["Bottle weight", "118 g"],
  ["Cap material", "Yellow PP"],
  ["Cap weight", "8.5 g"],
  ["Cap reference", "60 mm"],
  ["Use", "Empty honey packaging for commercial filling"],
] as const;

const benefits = [
  "Integrated side handle makes the filled jug easier to lift, carry and pour",
  "2200 mL water capacity is suitable for an approximately 3 kg honey pack",
  "Natural PE body provides a practical lightweight format for larger honey fills",
  "Wide base and flat-sided body support stable storage and efficient case packing",
  "Yellow ribbed PP screw cap provides a broad gripping surface for opening and resealing",
  "Large front and back panels provide useful space for product labels and branding",
] as const;

export default function PeHoneyJug3kgDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="pe-honey-jug-3kg-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="3 kg PE honey jug information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="pe-honey-jug-3kg-specifications-heading">3 kg PE Honey Jug Specifications</h2>
              <p>We make this flat-sided PE jug for larger honey orders, foodservice kitchens and refill packs. We supply it empty with a yellow PP screw cap.</p>
              <p>The wide base helps the jug stand steadily while the molded side handle gives you a grip for lifting and pouring.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Capacity and Honey Filling</h3>
              <p>The jug holds 2,200 mL of water. Use 3 kg as a starting point for your filling trial. Your final net weight depends on the density of your honey and the space you leave below the cap.</p>
              <p>We can send a sample for your filling line. Try filling and capping it, then lift and pour from the full jug to check the grip and flow.</p>
            </section>
            <section>
              <h3>PE Body and Integrated Handle</h3>
              <p>The natural PE body weighs about 118 g. The handle is molded into the side, leaving two broad faces for labels.</p>
              <p>The jug measures approximately 236 × 159 × 90 mm. Use the sample to check shelf clearance and how the handles fit inside your shipping carton.</p>
            </section>
            <section>
              <h3>Yellow PP Screw Cap and Sealing</h3>
              <p>We pair the jug with a ribbed yellow PP screw cap that weighs about 8.5 g. The 60 mm measurement refers to the cap.</p>
              <p>Tell us about your filling process and storage conditions. We’ll help you choose a liner or seal and check the tightening torque, seal and fit after reopening.</p>
            </section>
            <section>
              <h3>Labeling and Brand Presentation</h3>
              <p>We can check the usable area on both flat panels so the label stays clear of the handle, shoulder and base.</p>
              <p>Send us your artwork dimensions, label direction and batch code position before you print.</p>
            </section>
            <section>
              <h3>Wholesale Packing and Delivery</h3>
              <p>We’ll confirm how many empty jugs fit in each carton and how to protect the handles and caps. Let us know if you need a specific pallet layout.</p>
              <p>For a quote, share your order quantity, target fill weight, filling temperature and shipping destination. Include any special sealing or packing requirements.</p>
            </section>
          </article>
          <aside className="a71-additional-information" aria-labelledby="pe-honey-jug-3kg-additional-heading">
            <h2 id="pe-honey-jug-3kg-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/plastic-honey-jars/"><img src="/assets/honey-gallery/clear-pet-plastic-honey-jar-range-with-lids/full-768.webp" alt="Clear plastic honey jar range with white, gold and black lids" width="768" height="512" loading="lazy" decoding="async"/><span>PLASTIC HONEY PACKAGING</span><h3>Plastic Honey Jars</h3><p>Compare compact, wide-mouth and larger handled plastic honey packaging formats.</p></Link></article>
    </div></div></section>
  </>;
}
