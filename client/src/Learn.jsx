import AnimatedDetails from './AnimatedDetails'
import { SiteFooter } from './SiteLayout'
import { ArrowIcon } from './GuideUI'
import './Learn.css'

const sources = {
  types: 'https://afdc.energy.gov/vehicles/electric',
  basics: 'https://www.epa.gov/greenvehicles/electric-plug-hybrid-electric-vehicles',
  charging: 'https://www.epa.gov/greenvehicles/plug-electric-vehicle-charging-basics',
  benefits: 'https://afdc.energy.gov/fuels/electricity-benefits',
  grid: 'https://www.eia.gov/energyexplained/electricity/delivery-to-consumers.php',
  modernization: 'https://www.energy.gov/oe/grid-modernization-and-smart-grid',
  managedCharging: 'https://www.energy.gov/cmei/femp/managed-ev-charging-federal-fleets',
}

export default function Learn() {
  return <main className="app-shell learn-page reading-page">
    <header className="learn-hero hero page-intro reading-hero">
      <h1 id="learn-title" tabIndex={-1}>Electric vehicles,<br /><em>explained.</em></h1>
      <p>What happens when you plug in an electric car?</p>
      <div className="learn-hero-actions">
        <a className="problem-link" href="#basics">Start with the basics <ArrowIcon direction="down" /></a>
      </div>
    </header>

    <section className="learn-intro" id="basics" aria-labelledby="learn-basics-title">
      <div>
        <h2 id="learn-basics-title">What turns the wheels?</h2>
        <p>A battery electric vehicle stores electricity in a rechargeable battery and uses an electric motor to turn the wheels. Plug it in to recharge instead of filling a gas tank.</p>
        <p>When you slow down, regenerative braking can recover some energy and send it back to the battery.</p>
      </div>
      <div className="learn-energy" aria-label="Electricity is stored in the battery, then powers the motor and wheels. Braking recovers some energy.">
        <div className="learn-energy-flow" aria-hidden="true">
          <div><svg viewBox="0 0 48 48"><rect x="7" y="14" width="32" height="22" rx="4" /><path d="M39 21h3v8h-3M24 18l-6 9h7l-2 6 8-10h-8l1-5Z" /></svg><strong>Battery</strong><small>Stores energy</small></div>
          <span>→</span>
          <div><svg viewBox="0 0 48 48"><circle cx="24" cy="25" r="13" /><path d="M24 12V7m-5 0h10M11 25H6m31 0h5M24 18l-5 8h7l-2 7 7-10h-7l2-5" /></svg><strong>Motor</strong><small>Creates motion</small></div>
          <span>→</span>
          <div><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="16" /><circle cx="24" cy="24" r="5" /><path d="m24 8 0 11m0 10v11M8 24h11m10 0h11" /></svg><strong>Wheels</strong><small>Take you there</small></div>
        </div>
        <div className="learn-energy-return"><span aria-hidden="true">↶</span> Braking can send some energy back.</div>
      </div>
    </section>

    <section className="learn-section" id="vehicle-types" aria-labelledby="learn-types-title">
      <div className="learn-section-heading"><h2 id="learn-types-title">Types of electric</h2><p>Two quick questions help here. Does it have a gas tank? Does it have a plug?</p></div>
      <div className="learn-comparison">
        <article className="learn-type"><div><span className="learn-tag">BEV</span><h3>All electric</h3></div><p>Runs entirely on a battery and electric motor. Recharges from a plug and has no gasoline engine.</p><div className="learn-type-note">Plug in<br />No tailpipe emissions</div></article>
        <article className="learn-type"><div><span className="learn-tag">PHEV</span><h3>Plug-in hybrid</h3></div><p>Combines a rechargeable battery with a gasoline engine. Can drive on electricity, with gas available for longer trips.</p><div className="learn-type-note">Plug in<br />Gas backup</div></article>
        <article className="learn-type"><div><span className="learn-tag">HEV</span><h3>Conventional hybrid</h3></div><p>Uses gasoline with help from an electric motor. The engine and braking recharge its battery; you don’t plug it in.</p><div className="learn-type-note">Fill up<br />No charging plug</div></article>
      </div>
    </section>

    <section className="learn-section" id="charging" aria-labelledby="learn-charging-title">
      <div className="learn-section-heading"><h2 id="learn-charging-title">Types of charging</h2><p>At home, at work, or on the road. The right option depends on where you park and how far you drive.</p></div>
      <div className="learn-card-grid learn-charging-grid">
        <article className="learn-card"><h3>Level 1</h3><strong className="learn-charge-label">A standard 120 V outlet</strong><p>The slowest option. Can suit short daily drives when you have plenty of time to recharge.</p></article>
        <article className="learn-card"><h3>Level 2</h3><strong className="learn-charge-label">Dedicated 240 V equipment</strong><p>Faster charging for home, work, or public parking. Often used to recharge overnight.</p></article>
        <article className="learn-card"><h3>DC fast charging</h3><strong className="learn-charge-label">A quicker stop on the road</strong><p>Useful on longer trips. Check your vehicle’s charging capability and connector compatibility.</p></article>
      </div>
    </section>

    <section className="learn-section learn-grid" id="electrical-grid" aria-labelledby="learn-grid-title">
      <div className="learn-section-heading">
        <h2 id="learn-grid-title">Behind the plug</h2>
        <p>Your charger gets power from the same grid as your home.</p>
      </div>
      <ol className="learn-grid-flow" aria-label="How electricity reaches your car">
        <li><strong>Power sources</strong><p>Power plants, wind turbines, and solar panels make electricity.</p><ArrowIcon /></li>
        <li><strong>Long-distance lines</strong><p>High-voltage lines carry power from where it’s made to towns and cities.</p><ArrowIcon /></li>
        <li><strong>Local lines</strong><p>Transformers lower the voltage so local lines can deliver power to homes.</p><ArrowIcon /></li>
        <li><strong>Charging</strong><p>Your car uses that electricity to recharge its battery.</p></li>
      </ol>
      <div className="learn-card-grid">
        <article className="learn-card"><h3>When everyone plugs in</h3><p>Lots of cars charging at once can strain the lines and transformers in your neighborhood. If your utility charges less at night, you can set your car to charge then.</p></article>
        <article className="learn-card"><h3>Power outages</h3><p>Storms can knock out power to chargers. Replacing worn equipment helps prevent some outages.</p></article>
        <article className="learn-card"><h3>Adding wind and solar</h3><p>New wind and solar projects may need power lines to reach homes. Approving and building those lines takes time.</p></article>
      </div>
    </section>

    <section className="learn-section learn-faq" id="questions" aria-labelledby="learn-faq-title">
      <div className="learn-section-heading"><h2 id="learn-faq-title">A few things you might be wondering.</h2></div>
      <div className="learn-faq-list">
      <AnimatedDetails><summary>What affects an EV’s range?</summary><p>Speed, temperature, cabin heating or cooling, and driving conditions all affect how far you can go. Treat rated range as a comparison point and plan a buffer for your actual trip.</p></AnimatedDetails>
      <AnimatedDetails><summary>Will an EV always cost less to drive?</summary><p>Energy costs depend on electricity and gas prices and vehicle efficiency. Public fast charging can cost more than charging at home. Purchase price, insurance, repairs, and charger installation also affect total ownership cost.</p></AnimatedDetails>
      <AnimatedDetails><summary>Do I need a charger at home?</summary><p>Home charging is convenient, but workplace or public charging may work for your routine. Check nearby locations, availability, compatibility, and pricing before relying on them.</p></AnimatedDetails>
      <AnimatedDetails><summary>What should I know about the battery?</summary><p>Batteries age over time, and climate and charging habits matter. Several manufacturers offer an eight-year or 100,000-mile battery warranty, but coverage varies. Check the specific vehicle’s terms.</p></AnimatedDetails>
      </div>
    </section>

    <div className="learn-next"><a className="problem-link" href="/info">Explore the EV guide <ArrowIcon /></a></div>
    <AnimatedDetails className="guide-sources">
      <summary>Sources</summary>
      <ol>
        <li><a href={sources.types} target="_blank" rel="noreferrer">US DOE · Electric Vehicles <ArrowIcon direction="external" /></a><span>EV basics, regenerative braking, and vehicle types.</span></li>
        <li><a href={sources.basics} target="_blank" rel="noreferrer">US EPA · Electric &amp; Plug-In Hybrid Electric Vehicles <ArrowIcon direction="external" /></a><span>How electric vehicles work and what affects range.</span></li>
        <li><a href={sources.charging} target="_blank" rel="noreferrer">US EPA · Plug-In Electric Vehicle Charging Basics <ArrowIcon direction="external" /></a><span>Charging levels, home equipment, and public charging options.</span></li>
        <li><a href={sources.grid} target="_blank" rel="noreferrer">EIA · Delivery of Electricity to Consumers <ArrowIcon direction="external" /></a><span>Generation, transmission, and distribution.</span></li>
        <li><a href={sources.modernization} target="_blank" rel="noreferrer">US DOE · Grid Modernization and the Smart Grid <ArrowIcon direction="external" /></a><span>Grid infrastructure, reliability, and modernization.</span></li>
        <li><a href={sources.managedCharging} target="_blank" rel="noreferrer">US DOE · Managed EV Charging for Federal Fleets <ArrowIcon direction="external" /></a><span>Coordinating charging with available capacity and reducing peak demand.</span></li>
        <li><a href={sources.benefits} target="_blank" rel="noreferrer">US DOE · Electric Vehicle Benefits and Considerations <ArrowIcon direction="external" /></a><span>Ownership costs, charging access, and battery considerations.</span></li>
      </ol>
    </AnimatedDetails>
    <SiteFooter />
  </main>
}
