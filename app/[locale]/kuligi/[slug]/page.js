import { createTripRoute } from "@/app/UI/Trips/TripPage";

// Podstrona kuligu – treść z CMS (/admin → Wycieczki, rodzaj „Kulig”).
// Nowe kuligi dodane w CMS działają od razu (dynamicParams).
const route = createTripRoute("sleigh");

export const dynamicParams = true;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
