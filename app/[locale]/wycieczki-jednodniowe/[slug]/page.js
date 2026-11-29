import { createTripRoute } from "@/app/UI/Trips/TripPage";

// Podstrona wycieczki jednodniowej – treść z CMS (/admin → Wycieczki, rodzaj „Wycieczka jednodniowa”).
// Nowe wycieczki dodane w CMS działają od razu (dynamicParams).
const route = createTripRoute("trip");

export const dynamicParams = true;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
