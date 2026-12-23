import Link from "next/link";

const specifications = [
  ["Product reference", "265 mL yellow twist-nozzle honey bottle"],
  ["Water capacity", "Approx. 265 mL"],
  ["Reference honey fill", "Approx. 375 g"],
  ["Bottle material", "Clear PET"],
  ["Bottle format", "Tapered pear-shaped squeeze bottle"],
  ["Closure", "Yellow PP twist-open pointed-nozzle cap"],
  ["Bottle finish", "Model-specific finish matched to the nozzle cap"],
  ["Label area", "Front and back tapered body panels"],
  ["Supply format", "Empty bottle and matched closure"],
  ["Use", "Commercial honey filling and branded retail packs"],
] as const;

const benefits = [
  "Approximately 265 mL water capacity suits about 375 g of honey",
  "Twist-open pointed nozzle supports direct, controlled dispensing",
  "Clear PET body presents the honey color and remaining fill level",
  "Tapered pear shape creates a distinctive retail silhouette",
  "Rounded lower body provides a comfortable squeeze surface",
  "We supply the empty bottle with a matching nozzle cap",
] as const;

export default function PetHoneySqueezeBottle265YellowTwistNozzleDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="pet-twist-nozzle-265-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="265 mL twist-nozzle honey bottle information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="pet-twist-nozzle-265-specifications-heading">265 mL PET Honey Squeeze Bottle Specifications</h2>
              <p>We supply the 265 mL bottle empty with its matching cap. You can request a sample to try with your own honey and filling equipment.</p>
              <p>We’ll check the cap fit and sealing options with you and use the sample you approve as our production reference.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Approximately 375 g Honey Fill</h3>
              <p>The bottle has a water capacity of about 265 mL. Use 375 g as a starting point for your honey fill.</p>
              <p>Honey density varies with moisture content and temperature. Fill a sample at your usual temperature, weigh the honey and check how much space remains under the cap.</p>
            </section>
            <section>
              <h3>Clear Tapered PET Body</h3>
              <p>The clear PET lets customers see how much honey remains. The broad lower section provides a surface for squeezing, while the sides taper toward the neck.</p>
              <p>Try the sample with your usual fill weight to see how the rounded base fits your carton dividers.</p>
            </section>
            <section>
              <h3>Yellow Twist-Open Pointed Nozzle</h3>
              <p>Turn the tip to open the nozzle. A gentle squeeze lets you drizzle honey over food or into a drink. Twist the tip closed after use.</p>
              <p>When you try the sample, check the stream at different squeeze pressures and the seal after closing the tip. Tell us if you need a different flow rate or seal.</p>
            </section>
            <section>
              <h3>Branding and Retail Presentation</h3>
              <p>The lower body has more space for artwork than the shoulder. We’ll check how your label follows the curve before you print.</p>
              <p>For custom colors, send us your color reference and order quantity. We’ll confirm which options we can offer.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We’ll confirm how many bottles and caps go in each carton and plan protective packing and pallet arrangements for your destination.</p>
              <p>To request a sample or quote for the 265 mL bottle, send us your target fill weight, filling temperature, order quantity and delivery destination. Include any sealing and labeling requirements.</p>
            </section>
          </article>
          <aside className="a71-additional-information" aria-labelledby="pet-twist-nozzle-265-additional-heading">
            <h2 id="pet-twist-nozzle-265-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/honey-squeeze-bottles/"><img src="/assets/honey-gallery/clear-pet-honey-squeeze-bottle-range/full.webp" alt="Clear PET honey squeeze bottle range with dispensing caps" width="1254" height="1254" loading="lazy" decoding="async"/><span>HONEY DISPENSING PACKAGING</span><h3>Honey Squeeze Bottles</h3><p>Compare additional clear PET bottle capacities, body shapes and dispensing closure options.</p></Link></article>
    </div></div></section>
  </>;
}
