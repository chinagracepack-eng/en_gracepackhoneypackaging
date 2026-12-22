import Link from "next/link";

const specifications = [
  ["Product reference", "240 mL black-cap honey bear bottle"],
  ["Water capacity", "Approx. 240 mL"],
  ["Reference honey fill", "Approx. 340 g / 12 oz"],
  ["Bottle material", "Clear PET"],
  ["Bottle shape", "Molded honey bear"],
  ["Neck reference", "38-400"],
  ["Closure", "Black PP flip-top dispensing cap"],
  ["Reference dimensions", "Approx. 177 × 81 × 63 mm"],
  ["Label area", "Central front and back panels"],
  ["Use", "Empty packaging for commercial honey filling"],
] as const;

const benefits = [
  "Recognizable bear shape gives retail honey a familiar shelf presentation",
  "Clear PET body keeps the honey colour and fill level visible",
  "Approximately 240 mL water capacity suits about 340 g or 12 oz of honey",
  "Black flip-top cap supports controlled dispensing and convenient reclosure",
  "Central body panels provide space for brand, product and batch labels",
  "Compact format suits retail shelves, gift packs, breakfast service and online sales",
] as const;

export default function PetHoneyBearBottle240BlackFlipTopDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="pet-bear-240-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="240 mL honey bear bottle information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="pet-bear-240-specifications-heading">240 mL PET Honey Bear Bottle Specifications</h2>
              <p>Our 240 mL clear PET honey bear bottle is designed for approximately 340 g or 12 oz of honey. The molded bear profile gives the pack a recognizable retail shape, while the clear body presents the honey colour and fill level directly to the customer.</p>
              <p>We supply the bottle with a black PP flip-top dispensing cap for convenient opening, controlled pouring and reclosure. The compact pack works well for everyday retail honey, gift sets, breakfast service and branded product ranges.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>240 mL Capacity and 12 oz Honey Fill</h3>
              <p>Honey containers are commonly sold by honey weight rather than water volume. This bottle holds approximately 240 mL of water and is intended for an approximately 340 g or 12 oz honey fill.</p>
              <p>Honey density changes with variety and temperature, so we confirm the final net weight, fill line and headspace with your actual honey and filling process before production.</p>
            </section>
            <section>
              <h3>Clear PET Bear-Shaped Body</h3>
              <p>The clear PET body combines a rigid, lightweight container with the familiar honey bear shape. Molded facial, hand and foot details create the character, while the smooth central body area leaves room for front and back labels.</p>
              <p>The reference pack size is approximately 177 × 81 × 63 mm. We can provide samples for shelf-fit, label-position and carton-packing checks before the production order is finalized.</p>
            </section>
            <section>
              <h3>Black Flip-Top Dispensing Cap</h3>
              <p>The black ribbed PP cap provides a broad gripping surface and a hinged top for repeated dispensing. We match it to the 38-400 neck reference and select the liner or sealing route around your filling method, storage requirements and delivery conditions.</p>
              <p>Cap opening force, honey flow, cutoff, reclosure and leakage resistance should be tested with the intended honey. This confirms that the complete bottle-and-cap pack performs correctly on your filling line and in customer use.</p>
            </section>
            <section>
              <h3>Labeling and Retail Presentation</h3>
              <p>The bottle can be sold unlabelled to show the full bear shape or decorated with compact labels on the central body panels. We can help confirm label width, height, placement and clearance around the molded arms and feet using the approved sample.</p>
              <p>For branded projects, send us your artwork size, required label direction and any batch-code area so we can coordinate the bottle, cap and decoration plan together.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We supply the empty bottles and matched caps for commercial honey filling. Carton quantity, inner protection and pallet arrangement are prepared around the order volume and destination to protect the molded bottle details and cap finish during transport.</p>
              <p>Include your required quantity, target honey weight, filling temperature, cap and sealing requirements, label plan and destination with the enquiry. We will prepare the sample and quotation for the complete pack.</p>
            </section>
          </article>
          <aside className="a71-additional-information" aria-labelledby="pet-bear-240-additional-heading">
            <h2 id="pet-bear-240-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/honey-bear-bottles/"><img src="/assets/honey-gallery/clear-pet-honey-bear-bottle-range/full.webp" alt="Clear PET honey bear bottle range with dispensing caps" width="1254" height="1254" loading="lazy" decoding="async"/><span>HONEY BEAR PACKAGING</span><h3>Honey Bear Bottles</h3><p>Compare bear-shaped honey bottles in additional capacities and closure styles.</p></Link></article>
    </div></div></section>
  </>;
}
