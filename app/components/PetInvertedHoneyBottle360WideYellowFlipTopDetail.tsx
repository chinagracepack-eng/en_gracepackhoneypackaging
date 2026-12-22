import Link from "next/link";

const specifications = [
  ["Product reference", "360 mL wide-cap inverted honey bottle"],
  ["Water capacity", "Approx. 360 mL"],
  ["Reference honey fill", "Approx. 500 g"],
  ["Bottle material", "Clear PET"],
  ["Bottle format", "Cap-down rectangular squeeze bottle"],
  ["Closure", "Wide yellow PP stand-up flip-top cap"],
  ["Bottle finish", "Model-specific finish matched to the cap"],
  ["Label area", "Broad front and back body panels"],
  ["Supply format", "Empty bottle and matched closure"],
  ["Use", "Commercial honey filling and branded retail packs"],
] as const;

const benefits = [
  "Cap-down format keeps honey close to the dispensing outlet",
  "Approximately 360 mL water capacity suits about 500 g of honey",
  "Clear PET body presents the honey colour and remaining fill level",
  "Broad rectangular panels support prominent front and back labels",
  "Gently waisted lower body creates a defined grip and retail profile",
  "Wide yellow flip-top closure supports dispensing and shelf stability",
] as const;

export default function PetInvertedHoneyBottle360WideYellowFlipTopDetail() {
  return <>
    <section className="a71-specification-region" id="specifications" aria-labelledby="pet-wide-yellow-360-specifications-heading">
      <div className="wrap a71-specification-shell">
        <nav className="a71-specification-tabs" aria-label="360 mL wide-cap inverted honey bottle information"><a className="active" href="#specifications">Specifications</a></nav>
        <div className="a71-specification-panel">
          <article className="a71-product-copy">
            <section>
              <h2 id="pet-wide-yellow-360-specifications-heading">360 mL PET Inverted Honey Bottle Specifications</h2>
              <p>We supply this clear PET inverted honey bottle with a wide yellow PP stand-up flip-top cap for approximately 500 g honey fills. Its cap-down format keeps honey close to the outlet, while the tall rectangular body provides a strong presentation area for retail branding.</p>
              <p>The empty bottle and closure are supplied as one matched pack for commercial filling. We confirm the final fill line, cap flow, label area and transport packing with your honey and approved production sample.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Approximately 500 g Honey Fill</h3>
              <p>This pack is intended for approximately 500 g of honey, with an estimated water capacity of about 360 mL. The honey weight is a reference fill because density varies with variety, moisture, temperature and selected headspace.</p>
              <p>We use your intended honey and filling conditions to confirm declared net weight, fill height and closure clearance. A filled sample brings pack weight, shelf appearance and dispensing performance into the same approval.</p>
            </section>
            <section>
              <h3>Clear Tall Rectangular PET Body</h3>
              <p>The transparent PET body keeps the honey colour and remaining fill visible. Its softly rounded rectangular panels provide generous branding space, while the gently waisted lower section creates a distinctive grip area above the closure.</p>
              <p>We confirm the bottle drawing, label die line, filled-pack stability and carton arrangement from the approved sample. Send us your artwork size and coding requirements so the usable decoration area can be checked before label production.</p>
            </section>
            <section>
              <h3>Wide Yellow Stand-Up Flip-Top Cap</h3>
              <p>The wide yellow PP closure forms the supporting base when the bottle stands cap-down. Its hinged flip-top provides reclosure, keeps honey near the outlet between uses and gives the pack a broad, stable shelf footprint.</p>
              <p>We match the bottle finish, outlet and sealing arrangement as one assembly. Flow, cutoff, opening force, reclosure and cap-down leakage are tested with the intended honey before production approval.</p>
            </section>
            <section>
              <h3>Branding and Retail Presentation</h3>
              <p>The clear body presents the product itself, while the broad yellow base creates an immediate honey colour cue. The smooth front and back panels suit pressure-sensitive labels and other decoration routes selected for the project.</p>
              <p>Custom closure colours can be reviewed according to order quantity and the approved colour standard. We coordinate bottle, closure, decoration and carton presentation as one packaging project.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We supply empty bottles and matched caps for commercial honey filling. Carton quantity, inner protection and pallet arrangement are prepared around the order volume and destination to protect the clear bodies and wide caps during transport.</p>
              <p>Include your target honey weight, quantity, filling temperature, sealing requirements, label plan and destination with the enquiry. We will prepare the sample route and quotation for the complete pack.</p>
            </section>
          </article>
          <aside className="a71-additional-information" aria-labelledby="pet-wide-yellow-360-additional-heading">
            <h2 id="pet-wide-yellow-360-additional-heading">Additional Information</h2>
            <div className="a71-spec-table-wrap"><table><tbody>{specifications.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="a71-related-section"><div className="wrap"><h2>You May Also Like</h2><div className="a71-related-grid">
      <article><Link href="/inverted-honey-bottles/"><img src="/assets/honey-gallery/clear-inverted-pet-honey-bottle-range/full.webp" alt="Clear PET inverted honey bottle range with stand-up dispensing caps" width="1254" height="1254" loading="lazy" decoding="async"/><span>CAP-DOWN HONEY PACKAGING</span><h3>Inverted Honey Bottles</h3><p>Compare additional cap-down PET bottle capacities and dispensing closure options.</p></Link></article>
    </div></div></section>
  </>;
}
