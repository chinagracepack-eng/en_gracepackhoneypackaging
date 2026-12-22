import Link from "next/link";

const specifications = [
  ["Product reference", "240 mL inverted honey bottle"],
  ["Water capacity", "Approx. 240 mL"],
  ["Reference honey fill", "Approx. 340 g / 12 oz"],
  ["Bottle material", "Clear PET"],
  ["Bottle format", "Cap-down inverted squeeze bottle"],
  ["Closure", "Yellow PP stand-up flip-top dispensing cap"],
  ["Neck finish", "Matched to the selected stand-up cap"],
  ["Label area", "Broad front and back body panels"],
  ["Supply format", "Empty bottle and matched closure"],
  ["Use", "Commercial honey filling and branded retail packs"],
] as const;

const benefits = [
  "Cap-down format keeps honey close to the outlet between uses",
  "Approximately 240 mL water capacity suits about 340 g or 12 oz of honey",
  "Clear PET body presents the honey colour and remaining fill level",
  "Broad body panels provide practical space for front and back labels",
  "Ribbed side details support grip while preserving a clean central label area",
  "Yellow stand-up flip-top cap supports dispensing, reclosure and stable shelf display",
] as const;

export default function PetInvertedHoneyBottle240YellowStandUpCapDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="pet-inverted-240-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="240 mL inverted honey bottle information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="pet-inverted-240-specifications-heading">240 mL PET Inverted Honey Bottle Specifications</h2>
              <p>Our clear PET inverted honey bottle is designed for an approximately 340 g or 12 oz honey fill. The cap-down format keeps honey close to the dispensing outlet, helping customers squeeze and serve the product without waiting for it to move from the shoulder to the cap.</p>
              <p>We supply the empty bottle with a yellow PP stand-up flip-top dispensing cap. The broad clear body, grip ribs and flat label panels suit retail honey ranges, breakfast service, foodservice portions and branded private-label projects.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Approximately 340 g / 12 oz Honey Fill</h3>
              <p>This pack is intended for approximately 340 g or 12 oz of honey, with a matching water capacity of about 240 mL. The stated honey weight is a reference fill rather than a guaranteed net content because honey density changes with variety, moisture and filling temperature.</p>
              <p>We confirm the final fill line, net weight and required headspace with your honey and filling process before production. A filled sample is the best way to approve shelf appearance, dispensing and declared pack weight together.</p>
            </section>
            <section>
              <h3>Clear PET Cap-Down Bottle</h3>
              <p>The clear PET body provides a lightweight, rigid pack that keeps the honey colour visible. Its rectangular front and back panels support branded labels, while the rounded shoulder and ribbed sides give the inverted bottle a distinctive retail profile.</p>
              <p>We can confirm the final bottle drawing, label die line, filled-pack stability and carton arrangement from the approved production sample. Send us your artwork size and coding requirements so the available decoration area can be checked before printing labels.</p>
            </section>
            <section>
              <h3>Yellow Stand-Up Flip-Top Cap</h3>
              <p>The wide yellow PP closure forms the supporting base when the pack stands cap-down. Its hinged flip-top gives customers direct access to the dispensing outlet and closes again for storage between uses.</p>
              <p>We match the bottle finish, outlet and sealing arrangement as one pack. Honey flow, cutoff, opening force, reclosure and cap-down leakage should be tested with the intended honey so the complete bottle and cap perform correctly through filling, transport and consumer use.</p>
            </section>
            <section>
              <h3>Wholesale Supply and Samples</h3>
              <p>We supply the bottle and matched closure as empty packaging for commercial filling. Cap colour, outlet design, label treatment, carton quantity and export protection can be coordinated around the order quantity, filling line and destination.</p>
              <p>Include your target honey weight, filling temperature, quantity, closure and sealing requirements, label plan and destination with your enquiry. We will prepare the relevant sample and quotation for the complete pack.</p>
            </section>
          </article>
          <aside className="a71-additional-information" aria-labelledby="pet-inverted-240-additional-heading">
            <h2 id="pet-inverted-240-additional-heading">Additional Information</h2>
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
