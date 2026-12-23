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
  "Clear PET body presents the honey color and remaining fill level",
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
              <p>We supply the 360 mL bottle empty with its matching cap. You can request a sample to try with your own honey and filling equipment.</p>
              <p>We’ll check the cap fit and sealing options with you and use the sample you approve as our production reference.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Approximately 500 g Honey Fill</h3>
              <p>The bottle has a water capacity of about 360 mL. Use 500 g as a starting point for your honey fill.</p>
              <p>Honey density varies with moisture content and temperature. Fill a sample at your usual temperature, weigh the honey and check how much space remains under the cap.</p>
            </section>
            <section>
              <h3>Clear Tall Rectangular PET Body</h3>
              <p>The tall rectangular panels give you room for a vertical label. The sides narrow just above the cap for a more comfortable grip.</p>
              <p>If your line handles bottles upright during filling, check how the tall body fits your guides before you turn it cap-down.</p>
            </section>
            <section>
              <h3>Wide Yellow Stand-Up Flip-Top Cap</h3>
              <p>The wide base supports the filled bottle on a shelf. Lift the hinged lid to dispense honey, then close it before standing the bottle on its cap.</p>
              <p>When you try the sample, check how easily the lid opens and whether it seals when stored cap-down. Tell us if you need a different flow rate or seal.</p>
            </section>
            <section>
              <h3>Branding and Retail Presentation</h3>
              <p>Send us the height and width of your label. We’ll check that the edges stay on the flat panels and clear the rounded corners.</p>
              <p>For custom colors, send us your color reference and order quantity. We’ll confirm which options we can offer.</p>
            </section>
            <section>
              <h3>Wholesale Orders and Export Packing</h3>
              <p>We’ll confirm how many bottles and caps go in each carton and plan protective packing and pallet arrangements for your destination.</p>
              <p>To request a sample or quote for the 360 mL bottle, send us your target fill weight, filling temperature, order quantity and delivery destination. Include any sealing and labeling requirements.</p>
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
