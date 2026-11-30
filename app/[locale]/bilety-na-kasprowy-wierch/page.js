// Treść strony: /admin → Strony. Szablon: app/UI/Pages/CmsPage.js
import { createCmsPage } from "@/app/UI/Pages/CmsPage";

const { generateMetadata, Page } = createCmsPage("kasprowy");

export { generateMetadata };
export default Page;
