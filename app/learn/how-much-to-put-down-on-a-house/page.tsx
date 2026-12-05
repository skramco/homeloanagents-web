import { createLearnGuidePage } from "@/components/marketing/LearnGuidePage";
import { downPaymentGuide } from "@/lib/learnGuideContent";

const { metadata, GuidePage } = createLearnGuidePage(downPaymentGuide);

export { metadata };
export default GuidePage;
