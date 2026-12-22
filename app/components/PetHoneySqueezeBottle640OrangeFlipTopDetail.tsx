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
  "Clear PET body keeps honey colour and fill level visible",
  "Honeycomb-textured shoulder gives the pack a distinctive honey presentation",
  "Ribbed sides support grip while leaving broad central label panels",
  "Orange flip-top cap supports controlled dispensing and convenient reclosure",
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
              <p>Our approximately 640 mL clear PET squeeze bottle is designed for about 907 g or 32 oz honey fills. The honeycomb-textured shoulder, ribbed sides and broad central label panel create a practical family-size pack for branded retail honey.</p>
              <p>We supply the bottle with an orange PP flip-top dispensing cap for controlled pouring and convenient reclosure. The upright format works well for everyday honey ranges, foodservice tables, club packs and online sales.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>640 mL Capacity and 32 oz Honey Fill</h3>
              <p>The bottle has an approximate 640 mL water capacity and is intended for an approximately 907 g or 32 oz honey fill. The ounce value describes honey net weight, while millilitres describe the bottle&apos;s approximate water capacity.</p>
              <p>Honey density changes with variety, moisture and filling temperature. We confirm final net weight, fill line and headspace using your actual honey and approved production sample.</p>
            </section>
            <section>
              <h3>Clear PET Body with Honeycomb Shoulder</h3>
              <p>The transparent PET body presents the honey colour and remaining fill level directly. Molded honeycomb cells around the shoulder add a honey-specific visual detail, while the broad smooth centre supports brand, ingredient, nutrition and barcode labels.</p>
              <p>Horizontal side ribs provide grip during squeezing and handling. The reference retail pack is approximately 189 × 89 × 60 mm, subject to confirmation with the selected bottle and cap sample.</p>
            </section>
            <section>
              <h3>Orange Flip-Top Dispensing Cap</h3>
              <p>The orange ribbed PP cap provides a broad gripping surface and a hinged top for repeated dispensing. We match the cap to the bottle finish and select the liner or sealing route around your filling method, storage requirements and delivery conditions.</p>
              <p>Opening force, honey flow, cutoff, reclosure and leakage resistance are tested with the intended product. The approved assembled sample becomes the reference for filling and production.</p>
            </section>
            <section>
              <h3>Labeling and Retail Presentation</h3>
              <p>The large central front and back panels support pressure-sensitive labels for branding and regulatory information without covering the honeycomb shoulder or grip ribs. We can help confirm label width, height, placement and batch-code clearance using the sample.</p>
              <p>Custom bottle or cap colours can be reviewed for branded projects according to the required quantity and approved colour standard.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We supply empty bottles and matched caps for commercial honey filling. Carton quantity, inner protection and pallet arrangement are prepared around your order volume and destination to protect the bottle ribs, shoulder detail and cap finish during transport.</p>
              <p>Include your target fill, quantity, filling temperature, cap and sealing requirements, label plan and destination with the enquiry. We will prepare the sample route and quotation for the complete pack.</p>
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
