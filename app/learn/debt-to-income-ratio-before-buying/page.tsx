import { createLearnGuidePage } from "@/components/marketing/LearnGuidePage";
import { debtToIncomeGuide } from "@/lib/learnGuideContent";

const { metadata, GuidePage } = createLearnGuidePage(debtToIncomeGuide);

export { metadata };
export default GuidePage;
