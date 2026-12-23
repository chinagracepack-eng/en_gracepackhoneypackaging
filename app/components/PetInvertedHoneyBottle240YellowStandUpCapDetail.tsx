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
  "Clear PET body presents the honey color and remaining fill level",
  "Broad body panels provide practical space for front and back labels",
  "Ribbed side details support grip while preserving a clean central label area",
  "Yellow stand-up flip-top cap supports dispensing, resealing and stable shelf display",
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
              <p>We supply the empty bottle with a yellow PP flip-top cap. The wide cap supports the bottle on a shelf, so customers can squeeze honey out as soon as they open the lid.</p>
              <p>The ribbed sides give you a grip while the flat front and back panels leave room for your branding.</p>
            </section>
            <section><h3>Key Benefits</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section>
              <h3>Approximately 340 g / 12 oz Honey Fill</h3>
              <p>The bottle holds about 240 mL of water. We recommend using 340 g (12 oz) as a starting point for a honey filling trial.</p>
              <p>Fill a sample at your usual temperature and check the net weight and space under the cap. The final weight depends on honey density and the fill line you choose.</p>
            </section>
            <section>
              <h3>Clear PET Cap-Down Bottle</h3>
              <p>The rounded shoulder and side ribs frame the rectangular label panels. Clear PET lets customers see how much honey is left.</p>
              <p>Send us your label dimensions and batch code position. We’ll check that the artwork stays clear of the ribs and curves.</p>
            </section>
            <section>
              <h3>Yellow Stand-Up Flip-Top Cap</h3>
              <p>Lift the hinged lid and squeeze the bottle to dispense honey. Close the lid before placing the bottle back on its cap.</p>
              <p>We’ll help you check the seal with your honey. Try several pours, then check how cleanly the flow stops and whether the closed cap leaks when the bottle stands upside down.</p>
            </section>
            <section>
              <h3>Wholesale Supply and Samples</h3>
              <p>Tell us if you need a different outlet size or cap color. We’ll confirm the options for your order quantity and plan protective packing for shipment.</p>
              <p>To request a sample and quote, share your target fill weight, filling temperature, order quantity and delivery destination.</p>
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
