import { createProgramPage } from "@/components/marketing/ProgramTrustPage";
import { WhoOnYourFile } from "@/components/marketing/WhoOnYourFile";
import { howItWorksProcessTrust } from "@/lib/processTrustContent";

const { metadata, ProgramPage } = createProgramPage(howItWorksProcessTrust, { afterTeam: <WhoOnYourFile /> });

export { metadata };
export default ProgramPage;
