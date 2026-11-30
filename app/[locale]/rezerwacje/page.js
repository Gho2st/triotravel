// Treść strony: /admin → Strony („Rezerwacje”). Szablon: app/UI/Pages/CmsPage.js
import { createCmsPage } from "@/app/UI/Pages/CmsPage";

const { generateMetadata, Page } = createCmsPage("booking");

export { generateMetadata };
export default Page;
