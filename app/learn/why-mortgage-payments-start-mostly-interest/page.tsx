import { createLearnGuidePage } from "@/components/marketing/LearnGuidePage";
import { amortizationGuide } from "@/lib/learnGuideContent";

const { metadata, GuidePage } = createLearnGuidePage(amortizationGuide);

export { metadata };
export default GuidePage;
