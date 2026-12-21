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
  "Yellow ribbed PP screw cap provides a broad gripping surface for opening and reclosure",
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
              <p>Our 3 kg PE honey jug combines a natural-colour PE body, an integrated carrying handle and a yellow PP screw cap in one practical bulk honey pack. The 2200 mL water capacity is designed around an approximately 3 kg honey fill, making this format suitable for larger retail packs, foodservice supply, refill programs and commercial honey distribution.</p>
              <p>The rectangular body uses shelf and carton space efficiently, while the molded handle gives the user a secure grip when lifting or pouring. Its broad front and back panels also provide useful space for product information, brand labels and batch identification.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Capacity and Honey Filling</h3>
              <p>The jug has a 2200 mL water capacity and is intended for an approximately 3 kg honey pack. Because honey density changes with variety and temperature, we confirm the final fill line, headspace and net weight with your actual honey before production.</p>
              <p>For filling-line approval, we recommend testing the empty jug through filling, cap application, handling and case packing. This confirms that the selected fill level works with your honey viscosity, operating temperature and production process.</p>
            </section>
            <section>
              <h3>PE Body and Integrated Handle</h3>
              <p>We make the jug body in natural PE with an approximate bottle weight of 118 g. PE gives this larger container a lightweight, practical construction, while the integrated handle is shaped to support carrying and controlled pouring after filling.</p>
              <p>The overall size is approximately 236 × 159 × 90 mm. Before confirming an order, we can provide a physical sample so your team can check the grip, shelf fit, label position and carton arrangement.</p>
            </section>
            <section>
              <h3>Yellow PP Screw Cap and Sealing</h3>
              <p>The jug is supplied with a yellow ribbed PP screw cap weighing approximately 8.5 g. The 60 mm cap reference provides a wide opening for filling and a large ribbed edge for opening and reclosure.</p>
              <p>We confirm the cap, liner or sealing arrangement according to your filling method, storage conditions and delivery route. Cap application torque, leakage resistance and reclosure should be approved with a complete filled sample.</p>
            </section>
            <section>
              <h3>Labeling and Brand Presentation</h3>
              <p>The flat front and back panels can carry larger product labels than a rounded bottle of similar capacity. We can help confirm the usable label area, label direction and clearances around the handle, shoulder and base from the approved production sample.</p>
              <p>Send us your label dimensions or artwork plan with the enquiry so we can check how the design fits the jug before the order is finalized.</p>
            </section>
            <section>
              <h3>Wholesale Packing and Delivery</h3>
              <p>We prepare the empty jugs and caps for commercial filling and wholesale shipment. Carton quantity, inner protection and pallet arrangement are planned around the order quantity and destination so the bodies, handles and cap finishes remain protected during transport.</p>
              <p>For an accurate quotation, send us the required quantity, destination, target honey weight, filling temperature, cap and sealing requirements, label plan and preferred packing method.</p>
            </section>
            <div className="a71-detail-cta" id="ordering"><p>Send us your target honey weight, filling temperature, order quantity, cap and sealing requirements, label plan and destination. We will prepare the jug, closure and packing quotation.</p><div><a href="#product-inquiry">Request a Quote</a><a href="#product-inquiry">Request Samples</a></div></div>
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
