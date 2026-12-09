import { FeeGate } from "@/components/marketing/FeeDisclosure";

/** "Built to be checked" comparison. Lives on /pricing (moved from the home page). */
export function TransparencyTable() {
  const rows = [
    ["Contact details required before you see anything personal or useful", "See our fee, our process and who reviews your file first. No form needed to read any of it."],
    ['Consent to autodialed or AI marketing calls bundled into the "Continue" button', "Marketing consent is its own unchecked box. Saying no doesn't stop your application."],
    ["Headline rates that quietly assume discount points", "No teaser rates on this site. If you choose to buy points, they're itemized on your Loan Estimate as your choice."],
    ["Origination charges that rise with your loan amount", ""],
    ['A hand-off to an unnamed "loan expert"', "A named, licensed loan officer with a verifiable NMLS ID, and a human underwriter on every file."],
  ];
  return (
    <section className="section section-warm" id="transparency">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Transparency by design</span>
          <h2 className="h2">Built to be checked, not just trusted.</h2>
          <p className="lead muted">
            We walked through the public sites of eight large online lenders in November 2026. These are the patterns we
            designed against.
          </p>
        </div>
        <div className="vs">
          <div className="vs-head">
            <span>What we often saw</span>
            <span>How HomeLoanAgents is designed</span>
          </div>
          {rows.map(([left, right]) => (
            <div className="vs-row" key={left}>
              <p>{left}</p>
              <p>{right ? <b>{right}</b> : <FeeGate mode="vs-fee" />}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
