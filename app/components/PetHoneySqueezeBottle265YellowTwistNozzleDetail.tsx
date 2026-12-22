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
  "Clear PET body presents the honey colour and remaining fill level",
  "Tapered pear shape creates a distinctive retail silhouette",
  "Rounded lower body provides a comfortable squeeze surface",
  "Bottle and closure are supplied and approved as one matched pack",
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
              <p>We supply this clear PET honey squeeze bottle with a yellow PP twist-open pointed-nozzle cap for approximately 375 g honey fills. The tapered pear-shaped body gives branded honey a clean retail profile while keeping the pack easy to grip and squeeze.</p>
              <p>The bottle and cap are supplied as a matched pack for commercial filling. We confirm the final fill line, outlet performance, label area and transport packing with your honey and approved production sample.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Approximately 375 g Honey Fill</h3>
              <p>This bottle is intended for approximately 375 g of honey, with an estimated water capacity of about 265 mL. The honey weight is a reference fill because density changes with honey variety, moisture, temperature and the selected headspace.</p>
              <p>We use your intended honey and filling conditions to confirm declared net weight, fill height and closure clearance. A filled sample brings pack weight, shelf appearance and dispensing performance into the same approval.</p>
            </section>
            <section>
              <h3>Clear Tapered PET Body</h3>
              <p>The transparent PET body keeps the honey colour and remaining quantity visible. Its rounded base, narrow shoulder and gently tapered sidewalls form a distinctive silhouette while providing a practical squeeze surface.</p>
              <p>Front and back decoration can be developed around the approved bottle drawing and physical sample. Send us the label size, coding position and artwork route so we can check the usable panel before printing.</p>
            </section>
            <section>
              <h3>Yellow Twist-Open Pointed Nozzle</h3>
              <p>The yellow PP closure uses a pointed dispensing outlet with a twist-open action. Customers turn the nozzle to open the pack, invert the bottle and squeeze honey directly onto toast, yoghurt, drinks, baking ingredients or plated food.</p>
              <p>We match the bottle finish and nozzle cap as one assembly. Opening movement, outlet flow, cutoff, cap retention and leakage are checked with the intended honey before the pack is approved for production.</p>
            </section>
            <section>
              <h3>Branding and Retail Presentation</h3>
              <p>The clear bottle shows the product itself, while the yellow closure creates a familiar honey colour cue. The smooth tapered body suits pressure-sensitive labels and other decoration routes selected for the project.</p>
              <p>Custom closure colours can be reviewed according to order quantity and the approved colour standard. We coordinate bottle, closure, decoration and carton presentation as one packaging project.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We supply empty bottles and matched caps for commercial honey filling. Carton quantity, inner protection and pallet arrangement are prepared around the order volume and destination to protect the clear bodies and nozzle closures in transit.</p>
              <p>Include your target honey weight, quantity, filling temperature, sealing requirements, label plan and destination with the enquiry. We will prepare the sample route and quotation for the complete pack.</p>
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
