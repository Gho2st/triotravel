// Treść strony: /admin → Strony („Lista wycieczek”); same wycieczki i ich kolejność:
// /admin → Ustawienia sezonu. Szablon: app/UI/Pages/CmsPage.js
import { createCmsPage } from "@/app/UI/Pages/CmsPage";

const { generateMetadata, Page } = createCmsPage("tripsList");

export { generateMetadata };
export default Page;
