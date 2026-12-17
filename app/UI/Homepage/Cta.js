import Button from "../Buttons/Button";
import { photoBackground } from "@/lib/images";

// data – „Strona główna → Sekcja Kasprowy” z CMS; background – zdjęcie wycieczki „Kasprowy”
// (letnie/zimowe), oba przekazywane z app/[locale]/page.js
export default function Cta({ data, background }) {
  return (
    <section
      className="photo-bg flex justify-center items-center h-screen min-h-screen overflow-x-hidden"
      style={photoBackground(background)}
    >
      <div className=" z-10 text-white text-center px-4 py-8">
        <h2 className="text-4xl md:text-7xl font-bold mb-8">{data.heading}</h2>
        <Button text={data.button} link={data.link || "/bilety-na-kasprowy-wierch"} />
      </div>
    </section>
  );
}
