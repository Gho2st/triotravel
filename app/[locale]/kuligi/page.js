// Treść strony: /admin → Strony („Lista kuligów”); same kuligi i ich kolejność:
// /admin → Ustawienia sezonu → Kuligi. Szablon: app/UI/Pages/CmsPage.js
import { createCmsPage } from "@/app/UI/Pages/CmsPage";

const { generateMetadata, Page } = createCmsPage("sleighsList");

export { generateMetadata };
export default Page;
