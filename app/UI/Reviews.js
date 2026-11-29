"use client";
import SlickModule from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Stars from "../UI/Stars";

// react-slick to pakiet CommonJS – przy "type": "module" import domyślny
// zwraca cały moduł, a komponent siedzi w .default
const Slider = SlickModule.default ?? SlickModule;

// data – „Strona główna → Opinie” z CMS
export default function Reviews({ data }) {

  const reviews = data.items ?? [];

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
          {data.before} <span className="text-customBlue">{data.count}</span>{" "}
          {data.after} <span className="text-customBlue">{data.rating}</span>
        </h2>
        <p className="mt-10 xl:mt-12 2xl:px-16 2xl:mt-16 2xl:mb-24 leading-relaxed  xl:text-xl">
          {data.text}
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
                    &quot;{review.text}&quot;
                  </p>
                  <div className="w-full h-px bg-gray-300 my-4"></div>
                  <p className="font-bold xl:text-xl text-black">
                    {review.name}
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
