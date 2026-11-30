// Treść strony: /admin → Strony. Szablon: app/UI/Pages/CmsPage.js
import { createCmsPage } from "@/app/UI/Pages/CmsPage";

const { generateMetadata, Page } = createCmsPage("partners");

export { generateMetadata };
export default Page;
