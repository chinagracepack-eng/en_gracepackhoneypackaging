import Link from "next/link";

const specifications = [
  ["Product reference", "240 mL wide-cap upside-down honey bottle"],
  ["Water capacity", "Approx. 240 mL"],
  ["Reference honey fill", "Approx. 340 g"],
  ["Bottle material", "Clear PET"],
  ["Bottle format", "Cap-down rectangular squeeze bottle"],
  ["Closure", "Wide yellow PP stand-up flip-top cap"],
  ["Bottle finish", "Model-specific finish matched to the cap"],
  ["Label area", "Broad front and back body panels"],
  ["Supply format", "Empty bottle and matched closure"],
  ["Use", "Commercial honey filling and branded retail packs"],
] as const;

const benefits = [
  "Cap-down format keeps honey close to the dispensing outlet between uses",
  "Approximately 240 mL water capacity suits about 340 g of honey",
  "Clear PET body presents the honey colour and remaining fill level",
  "Rectangular front and back panels provide generous branding space",
  "Curved sidewalls support a comfortable grip and controlled squeeze",
  "Wide yellow stand-up cap supports dispensing, reclosure and stable shelf display",
] as const;

export default function PetUpsideDownHoneyBottle240WideYellowCapDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="pet-wide-yellow-240-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="240 mL wide-cap upside-down honey bottle information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="pet-wide-yellow-240-specifications-heading">240 mL PET Upside-Down Honey Bottle Specifications</h2>
              <p>Our clear PET upside-down honey bottle is designed for an approximately 340 g honey fill. The cap-down format keeps honey close to the dispensing outlet, helping customers squeeze and serve it without waiting for the product to move from the shoulder to the cap.</p>
              <p>We supply the empty bottle with a wide yellow PP stand-up flip-top cap. Its rectangular body, softly curved sides and generous label panels create a distinctive pack for branded retail honey, breakfast service and private-label ranges.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Approximately 340 g Honey Fill</h3>
              <p>This pack is intended for approximately 340 g of honey, with a matching water capacity of about 240 mL. The stated honey weight is a reference fill rather than a guaranteed net content because honey density changes with variety, moisture and filling temperature.</p>
              <p>We confirm the final fill line, net weight and required headspace with your honey and filling process before production. A filled sample is the best way to approve shelf appearance, dispensing and declared pack weight together.</p>
            </section>
            <section>
              <h3>Clear Rectangular PET Bottle</h3>
              <p>The transparent PET body keeps the honey colour and remaining fill visible. Its broad rectangular front and back panels accommodate brand, ingredient, nutrition and barcode labels, while the gently curved sides support gripping and squeezing.</p>
              <p>We confirm the final bottle drawing, label die line, filled-pack stability and carton arrangement from the approved production sample. Send us your artwork size and coding requirements so the available decoration area can be checked before label production.</p>
            </section>
            <section>
              <h3>Wide Yellow Stand-Up Flip-Top Cap</h3>
              <p>The wide yellow PP closure forms the supporting base when the pack stands cap-down. Its hinged flip-top gives customers direct access to the dispensing outlet and closes again for storage between uses.</p>
              <p>We match the bottle finish, outlet and sealing arrangement as one pack. Honey flow, cutoff, opening force, reclosure and cap-down leakage are tested with the intended honey so the assembled bottle performs correctly through filling, transport and consumer use.</p>
            </section>
            <section>
              <h3>Branding and Retail Presentation</h3>
              <p>The clean body panels support pressure-sensitive labels or other decoration routes selected for the project. The clear bottle presents the honey directly, while the broad yellow base gives the pack a strong colour block on shelf.</p>
              <p>Custom cap colours can be reviewed according to order quantity and the approved colour standard. We coordinate the bottle, closure, label area and carton layout as one packaging project.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We supply empty bottles and matched caps for commercial honey filling. Carton quantity, inner protection and pallet arrangement are prepared around the order volume and destination to protect the clear body and wide cap during transport.</p>
              <p>Include your target fill, quantity, filling temperature, cap and sealing requirements, label plan and destination with the enquiry. We will prepare the sample route and quotation for the complete pack.</p>
            </section>
          </article>
          <aside className="a71-additional-information" aria-labelledby="pet-wide-yellow-240-additional-heading">
            <h2 id="pet-wide-yellow-240-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/inverted-honey-bottles/"><img src="/assets/honey-gallery/clear-inverted-pet-honey-bottle-range/full.webp" alt="Clear PET inverted honey bottles with stand-up dispensing closures" width="1254" height="1254" loading="lazy" decoding="async"/><span>CAP-DOWN HONEY PACKAGING</span><h3>Inverted Honey Bottles</h3><p>Compare additional cap-down PET bottle capacities and dispensing closure options.</p></Link></article>
    </div></div></section>
  </>;
}
