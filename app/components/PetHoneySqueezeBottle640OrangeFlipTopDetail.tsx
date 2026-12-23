import Link from "next/link";

const specifications = [
  ["Product reference", "640 mL orange-cap honey squeeze bottle"],
  ["Water capacity", "Approx. 640 mL"],
  ["Reference honey fill", "Approx. 907 g / 32 oz"],
  ["Bottle material", "Clear PET"],
  ["Bottle shape", "Upright rectangular squeeze bottle"],
  ["Closure", "Orange PP flip-top dispensing cap"],
  ["Bottle finish", "Model-specific finish matched to the cap"],
  ["Reference pack size", "Approx. 189 × 89 × 60 mm"],
  ["Label area", "Large central front and back panels"],
  ["Use", "Empty packaging for commercial honey filling"],
] as const;

const benefits = [
  "Approximately 640 mL water capacity suits about 907 g or 32 oz of honey",
  "Clear PET body keeps honey color and fill level visible",
  "Molded honeycomb pattern above the label",
  "Ribbed sides support grip while leaving broad central label panels",
  "Orange flip-top cap supports controlled dispensing and convenient resealing",
  "Large upright format suits family-size retail packs and foodservice use",
] as const;

export default function PetHoneySqueezeBottle640OrangeFlipTopDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="pet-orange-640-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="640 mL honey squeeze bottle information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="pet-orange-640-specifications-heading">640 mL PET Honey Squeeze Bottle Specifications</h2>
              <p>We supply the 640 mL bottle empty with its matching cap. You can request a sample to try with your own honey and filling equipment.</p>
              <p>We’ll check the cap fit and sealing options with you and use the sample you approve as our production reference.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>640 mL Capacity and 32 oz Honey Fill</h3>
              <p>The bottle has a water capacity of about 640 mL. Use 907 g (32 oz) as a starting point for your honey fill. The ounce figure refers to weight.</p>
              <p>Honey density varies with moisture content and temperature. Fill a sample at your usual temperature, weigh the honey and check how much space remains under the cap.</p>
            </section>
            <section>
              <h3>Clear PET Body with Honeycomb Shoulder</h3>
              <p>The honeycomb pattern sits above a smooth label panel. The bottle and cap measure approximately 189 × 89 × 60 mm.</p>
              <p>Check the assembled sample against your carton dimensions, especially around the shoulder and cap.</p>
            </section>
            <section>
              <h3>Orange Flip-Top Dispensing Cap</h3>
              <p>The orange cap has a ribbed edge for grip and a hinged lid. We’ll help you choose a liner or seal to suit your filling method.</p>
              <p>When you try the sample, check how much pressure you need to dispense honey from a full bottle and whether the lid reseals. Tell us if you need a different flow rate or seal.</p>
            </section>
            <section>
              <h3>Labeling and Retail Presentation</h3>
              <p>We’ll check that your front and back labels fit between the grip ribs without covering the honeycomb pattern.</p>
              <p>For custom colors, send us your color reference and order quantity. We’ll confirm which options we can offer.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We’ll confirm how many bottles and caps go in each carton and plan protective packing and pallet arrangements for your destination.</p>
              <p>To request a sample or quote for the 640 mL bottle, send us your target fill weight, filling temperature, order quantity and delivery destination. Include any sealing and labeling requirements.</p>
            </section>
          </article>
          <aside className="a71-additional-information" aria-labelledby="pet-orange-640-additional-heading">
            <h2 id="pet-orange-640-additional-heading">Additional Information</h2>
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
