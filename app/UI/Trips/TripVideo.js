"use client";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Play } from "lucide-react";

// Film z YouTube: najpierw samo zdjęcie z przyciskiem, odtwarzacz wczytuje się po kliknięciu
// (szybsza strona i żadnych plików cookie YouTube, dopóki ktoś nie włączy filmu).
export default function TripVideo({ src, poster, title }) {
  const t = useTranslations("trip");
  const [playing, setPlaying] = useState(false);

  if (playing || !poster?.url) {
    return (
      <iframe
        className="absolute inset-0 h-full w-full"
        src={playing ? `${src}&autoplay=1` : src}
        title={title}
        allowFullScreen
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${t("play")}: ${title}`}
      className="group absolute inset-0 h-full w-full cursor-pointer"
    >
      <Image
        src={poster.url}
        alt={poster.alt ?? ""}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 55vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-black/20" />
      <span className="absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-customRed text-white shadow-xl transition-transform group-hover:scale-110">
        <Play className="ms-1 h-9 w-9 fill-current" aria-hidden="true" />
      </span>
    </button>
  );
}
