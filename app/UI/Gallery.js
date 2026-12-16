"use client";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// Galeria: na telefonie przesuwana palcem, na komputerze siatka; kliknięcie powiększa zdjęcie.
export default function Gallery({ images = [] }) {
  const t = useTranslations("gallery");
  const dialog = useRef(null);
  const touchX = useRef(null);
  const [open, setOpen] = useState(null); // numer powiększonego zdjęcia
  const count = images.length;

  const move = useCallback((step) => setOpen((i) => (i === null ? i : (i + step + count) % count)), [count]);

  useEffect(() => {
    const el = dialog.current;
    if (open !== null && !el.open) el.showModal();
    document.documentElement.classList.toggle("overflow-hidden", open !== null);
    return () => document.documentElement.classList.remove("overflow-hidden");
  }, [open]);

  if (count === 0) return null;

  const onKeyDown = (e) => {
    // w arabskim strona jest lustrzana, więc strzałki też
    const dir = document.documentElement.dir === "rtl" ? -1 : 1;
    if (e.key === "ArrowRight") move(dir);
    if (e.key === "ArrowLeft") move(-dir);
  };
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - (touchX.current ?? e.changedTouches[0].clientX);
    const dir = document.documentElement.dir === "rtl" ? -1 : 1;
    if (Math.abs(dx) > 40) move(dx < 0 ? dir : -dir);
  };

  const cols = count === 1 ? "" : count === 2 || count === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  const round = "flex items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/30 hover:bg-black/80 transition cursor-pointer";

  return (
    <section id="galeria" aria-label={t("title")} className="scroll-mt-24 bg-slate-50 py-12 md:py-16">
      <div className="mx-auto max-w-6xl md:px-10">
        <ul
          className={`flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-3 md:grid md:gap-4 md:overflow-visible md:p-0 ${cols}`}
        >
          {images.map((image, i) => (
            <li key={i} className={count === 1 ? "w-full" : "w-[82%] shrink-0 snap-center md:w-auto"}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={t("enlarge")}
                className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl bg-slate-200"
              >
                <Image
                  src={image.url}
                  alt={image.alt || ""}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 82vw, (max-width: 1024px) 50vw, 33vw"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onKeyDown={onKeyDown}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
        onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
        aria-label={t("title")}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 backdrop:bg-transparent"
      >
        {open !== null && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[open].url}
              alt={images[open].alt || ""}
              className="pointer-events-none absolute inset-0 m-auto max-h-[86dvh] max-w-[94vw] rounded-lg object-contain md:max-w-[84vw]"
            />
            <button
              type="button"
              onClick={() => dialog.current.close()}
              aria-label={t("close")}
              className={`${round} absolute end-4 top-4 h-11 w-11`}
            >
              <X className="h-6 w-6" />
            </button>
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label={t("prev")}
                  className={`${round} absolute start-3 top-1/2 h-12 w-12 -translate-y-1/2 md:start-6`}
                >
                  <ChevronLeft className="h-7 w-7 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label={t("next")}
                  className={`${round} absolute end-3 top-1/2 h-12 w-12 -translate-y-1/2 md:end-6`}
                >
                  <ChevronRight className="h-7 w-7 rtl:rotate-180" />
                </button>
                <p className="absolute inset-x-0 bottom-4 text-center text-sm text-white/80" dir="ltr">
                  {open + 1} / {count}
                </p>
              </>
            )}
          </>
        )}
      </dialog>
    </section>
  );
}
