"use client";
import SlickModule from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Stars from "../UI/Stars";
import { useTranslations } from "next-intl";

// react-slick to pakiet CommonJS – przy "type": "module" import domyślny
// zwraca cały moduł, a komponent siedzi w .default
const Slider = SlickModule.default ?? SlickModule;

export default function Reviews() {
  const t = useTranslations("reviews");

  // Tablica recenzji
  const reviews = [
    { text: "cards.1.text", nameKey: "cards.1.name" },
    { text: "cards.2.text", nameKey: "cards.2.name" },
    { text: "cards.3.text", nameKey: "cards.3.name" },
    { text: "cards.4.text", nameKey: "cards.4.name" },
    { text: "cards.5.text", nameKey: "cards.5.name" },
    { text: "cards.6.text", nameKey: "cards.6.name" },
    { text: "cards.7.text", nameKey: "cards.7.name" },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    cssEase: "linear",
    dots: true,
    responsive: [
      {
        breakpoint: 1224,
        settings: { slidesToShow: 2, slidesToScroll: 2 },
      },
      {
        breakpoint: 800,
        settings: { slidesToShow: 1, slidesToScroll: 1, arrows: false },
      },
    ],
  };

  return (
    <section
      className="py-16 xl:py-32  px-6 xl:px-32 2xl:px-[16%] overflow-x-hidden"
      id="opinie"
    >
      <div className="mx-auto text-center">
        <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold">
          {t("header2")} <span className="text-customBlue">564</span>{" "}
          {t("header")} <span className="text-customBlue">4.6/5!</span>
        </h2>
        <p className="mt-10 xl:mt-12 2xl:px-16 2xl:mt-16 2xl:mb-24 leading-relaxed  xl:text-xl">
          {t("text")}
        </p>

        <div className="mt-0 md:mt-6 2xl:mt-14">
          <Slider {...settings} className="w-[100%] mx-auto">
            {reviews.map((review, index) => (
              <div key={index} className="">
                <div className="bg-white p-6 shadow-lg 2xl:shadow-xl rounded-xl text-center flex flex-col items-center">
                  <div className="flex">
                    <Stars />
                  </div>
                  <p className="mt-4 xl:text-lg text-gray-700">
                    &quot;{t(review.text)}&quot;
                  </p>
                  <div className="w-full h-px bg-gray-300 my-4"></div>
                  <p className="font-bold xl:text-xl text-black">
                    {t(review.nameKey)}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
