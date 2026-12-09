import { SampleFileFeed } from "@/components/marketing/SampleFileFeed";
import { BORROWER_CONTACT_CHANNELS } from "@/lib/constants";

const MLO_NMLS_URL = "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/1192984";

/** AI agents vs. people on a loan file. Lives on /how-it-works (moved from the home page). */
export function WhoOnYourFile() {
  return (
    <section className="section section-warm" id="who">
      <div className="wrap">
        <div className="section-head center">
          <span className="eyebrow">AI agents + human oversight</span>
          <h2 className="h2">Who&apos;s on your file, and who decides.</h2>
          <p className="lead">
            Agents handle the repetitive work so people can spend their time on judgment. Every hand-off from an agent
            goes through a licensed or trained person.
          </p>
        </div>
        <div className="who-grid">
          <WhoColumns />
        </div>
        <div className="who-sample">
          <SampleFileFeed />
        </div>
        <div className="never card">
          <h3>What AI agents don&apos;t do here</h3>
          <ul className="x-list">
            <li>Approve or deny your loan</li>
            <li>Issue your Loan Estimate or Closing Disclosure</li>
            <li>Replace your licensed loan officer</li>
            <li>Contact you for marketing without your separate opt-in</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function WhoColumns() {
  return (
    <>
      <div className="who-col">
        <div className="who-col-h">
          <span className="pill-ai mono">AI agents</span>
          <p>Organize, check and draft. Never decide.</p>
        </div>
        {[
          ["IN", "Intake agent", "Turns your application into a clean, complete file and flags anything a person should ask you about."],
          ["DC", "Document agent", "Matches each upload to your checklist, spots missing pages and tells you exactly what's still needed."],
          ["IA", "Income & asset agent", "Drafts income and asset worksheets from your documents for a mortgage pro to verify."],
          [
            "ST",
            "Status agent",
            "Keeps you updated in simple terms, any time of day, on what's done and what's next.",
          ],
        ].map(([av, title, body]) => (
          <div className="role" key={title}>
            <div className="who">
              <span className="avatar ai">{av}</span>
              <div>
                <span className="kind">Agent</span>
                <h3>{title}</h3>
              </div>
            </div>
            <p>{body}</p>
          </div>
        ))}
      </div>
      <div className="who-mid" aria-hidden>
        <span>Human checkpoint</span>
      </div>
      <div className="who-col">
        <div className="who-col-h">
          <span className="pill-hu mono">People</span>
          <p>Verify, advise and make the decisions.</p>
        </div>
        <div className="role">
          <div className="who">
            <span className="avatar hu">MR</span>
            <div>
              <span className="kind">Licensed loan officer</span>
              <h3>Mark Ramirez</h3>
            </div>
          </div>
          <p>
            Your licensed mortgage loan originator,{" "}
            <a href={MLO_NMLS_URL} target="_blank" rel="noopener noreferrer">
              NMLS #1192984
            </a>
            . Reviews your options and Loan Estimate; updates by {BORROWER_CONTACT_CHANNELS}.
          </p>
        </div>
        <div className="role">
          <div className="who">
            <span className="avatar hu">MP</span>
            <div>
              <span className="kind">Mortgage professional</span>
              <h3>Processing team</h3>
            </div>
          </div>
          <p>Verifies what the agents prepared, follows up on conditions and keeps the file moving.</p>
        </div>
        <div className="role">
          <div className="who">
            <span className="avatar hu">UW</span>
            <div>
              <span className="kind">Underwriter</span>
              <h3>Human underwriter</h3>
            </div>
          </div>
          <p>Reviews the complete file against the loan program&apos;s guidelines and makes the credit decision.</p>
          <span className="decides">Makes the credit decision</span>
        </div>
      </div>
    </>
  );
}
