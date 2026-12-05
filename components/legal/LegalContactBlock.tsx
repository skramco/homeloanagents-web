import {
  HLA_CONSUMER_PHONE,
  HLA_CONSUMER_PHONE_TEL,
  UFF_PRINCIPAL_OFFICE,
} from "@/lib/constants";

type LegalContactBlockProps = {
  mailAttn: "Privacy" | "Terms";
};

export function LegalContactBlock({ mailAttn }: LegalContactBlockProps) {
  return (
    <ul>
      <li>
        Email: <a href="mailto:support@homeloanagents.com">support@homeloanagents.com</a>
      </li>
      <li>
        Call or text: <a href={HLA_CONSUMER_PHONE_TEL}>{HLA_CONSUMER_PHONE}</a>
      </li>
      <li>
        Mail: United Fidelity Funding Corp., Attn: {mailAttn}, {UFF_PRINCIPAL_OFFICE}
      </li>
    </ul>
  );
}
