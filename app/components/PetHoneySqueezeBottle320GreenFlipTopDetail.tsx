import Link from "next/link";

const specifications = [
  ["Product reference", "320 mL green-cap honey squeeze bottle"],
  ["Water capacity", "Approx. 320 mL"],
  ["Reference honey fill", "Approx. 454 g / 16 oz"],
  ["Bottle material", "Clear PET"],
  ["Bottle shape", "Upright oval squeeze bottle"],
  ["Closure", "Green PP flip-top dispensing cap"],
  ["Bottle finish", "Model-specific finish matched to the cap"],
  ["Reference pack size", "Approx. 45 × 67 × 159 mm"],
  ["Label area", "Large central front and back panels"],
  ["Use", "Empty packaging for commercial honey filling"],
] as const;

const benefits = [
  "Approximately 320 mL water capacity suits about 454 g or 16 oz of honey",
  "Clear PET body keeps honey color and fill level visible",
  "Molded honeycomb pattern above the label",
  "Side ribs improve grip while preserving a large central label panel",
  "Green flip-top cap supports controlled dispensing and convenient resealing",
  "Upright format suits retail shelves, breakfast service and online sales",
] as const;

export default function PetHoneySqueezeBottle320GreenFlipTopDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="pet-green-320-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="320 mL honey squeeze bottle information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="pet-green-320-specifications-heading">320 mL PET Honey Squeeze Bottle Specifications</h2>
              <p>We supply the 320 mL bottle empty with its matching cap. You can request a sample to try with your own honey and filling equipment.</p>
              <p>We’ll check the cap fit and sealing options with you and use the sample you approve as our production reference.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>320 mL Capacity and 16 oz Honey Fill</h3>
              <p>The bottle has a water capacity of about 320 mL. Use 454 g (16 oz) as a starting point for your honey fill. The ounce figure refers to weight.</p>
              <p>Honey density varies with moisture content and temperature. Fill a sample at your usual temperature, weigh the honey and check how much space remains under the cap.</p>
            </section>
            <section>
              <h3>Clear PET Body with Honeycomb Shoulder</h3>
              <p>The upright bottle measures approximately 45 × 67 × 159 mm with the cap. Check the sample against your shelf height and carton layout.</p>
              <p>The side ribs give your customers a grip without covering the artwork on the front.</p>
            </section>
            <section>
              <h3>Green Flip-Top Dispensing Cap</h3>
              <p>The hinged green lid stays attached when you open it. We’ll help you select a liner or seal for your filling and storage conditions.</p>
              <p>When you try the sample, check how the honey flows as you squeeze and whether the cap stays sealed after use. Tell us if you need a different flow rate or seal.</p>
            </section>
            <section>
              <h3>Labeling and Retail Presentation</h3>
              <p>Send us your label artwork. We can check the width between the side ribs and leave space for a batch code below the honeycomb shoulder.</p>
              <p>For custom colors, send us your color reference and order quantity. We’ll confirm which options we can offer.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We’ll confirm how many bottles and caps go in each carton and plan protective packing and pallet arrangements for your destination.</p>
              <p>To request a sample or quote for the 320 mL bottle, send us your target fill weight, filling temperature, order quantity and delivery destination. Include any sealing and labeling requirements.</p>
            </section>
          </article>
          <aside className="a71-additional-information" aria-labelledby="pet-green-320-additional-heading">
            <h2 id="pet-green-320-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/honey-squeeze-bottles/"><img src="/assets/honey-gallery/clear-pet-honey-squeeze-bottle-range/full.webp" alt="Clear PET honey squeeze bottle range with dispensing caps" width="1254" height="1254" loading="lazy" decoding="async"/><span>HONEY DISPENSING PACKAGING</span><h3>Honey Squeeze Bottles</h3><p>Compare upright PET squeeze bottles in additional capacities and closure styles.</p></Link></article>
    </div></div></section>
  </>;
}
