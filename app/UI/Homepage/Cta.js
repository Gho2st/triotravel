import Button from "../Buttons/Button";

// data – „Strona główna → Sekcja Kasprowy” z CMS; background – zdjęcie wycieczki „Kasprowy”
// (letnie/zimowe), oba przekazywane z app/[locale]/page.js
export default function Cta({ data, background }) {
  return (
    <section
      className="bg-img flex justify-center items-center min-h-screen overflow-x-hidden "
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${background})`,
      }}
    >
      <div className=" z-10 text-white text-center px-4 py-8">
        <h2 className="text-4xl md:text-7xl font-bold mb-8">{data.heading}</h2>
        <Button text={data.button} link={data.link || "/bilety-na-kasprowy-wierch"} />
      </div>
    </section>
  );
}
