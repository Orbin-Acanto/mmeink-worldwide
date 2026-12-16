"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import {
  BrandActivationImageGallery,
  ConferenceImageGallery,
  ExhibitsTradeShowsImageGallery,
  GalasImageGallery,
  ProductLaunchesImageGallery,
  SeasonalEventsImageGallery,
  ThemedEventsImageGallery,
  VirtualHyrbidImageGallery,
  projects,
} from "@/data";

type Photo = { src: string; alt: string };

// Same layout as the 48 Wall Street gallery: one tab per event type, photos shown uncropped.
const TABS: { id: string; name: string; photos: Photo[] }[] = [
  { id: "corporate", name: "Corporate Events", photos: ConferenceImageGallery },
  { id: "galas", name: "Galas", photos: GalasImageGallery },
  { id: "brand-activations", name: "Brand Activations", photos: BrandActivationImageGallery },
  { id: "product-launches", name: "Product Launches", photos: ProductLaunchesImageGallery },
  { id: "trade-shows", name: "Exhibitions & Trade Shows", photos: ExhibitsTradeShowsImageGallery },
  { id: "themed-events", name: "Themed Events", photos: ThemedEventsImageGallery },
  { id: "seasonal-events", name: "Seasonal Events", photos: SeasonalEventsImageGallery },
  { id: "virtual-hybrid", name: "Virtual & Hybrid", photos: VirtualHyrbidImageGallery },
  { id: "projects", name: "Featured Projects", photos: projects.map((p) => ({ src: p.image, alt: p.title })) },
];

// Columns per screen width, matching the old columns-1 sm:2 lg:3 xl:4 layout.
const COLUMN_QUERIES: [string, number][] = [
  ["(min-width: 1280px)", 4],
  ["(min-width: 1024px)", 3],
  ["(min-width: 640px)", 2],
];

const subscribeToWidth = (onChange: () => void) => {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
};

const columnsForWidth = () =>
  COLUMN_QUERIES.find(([query]) => window.matchMedia(query).matches)?.[1] ?? 1;

/** How many gallery columns fit the screen. The server assumes four. */
function useColumnCount() {
  return useSyncExternalStore(subscribeToWidth, columnsForWidth, () => 4);
}

export default function WorkGallery() {
  return <WorkGalleryView tabFromUrl={useSearchParams().get("tab")} />;
}

/** The gallery without the URL read, so the server can send it in the HTML. */
export function WorkGalleryView({ tabFromUrl }: { tabFromUrl: string | null }) {
  const router = useRouter();
  const active = TABS.find((tab) => tab.id === tabFromUrl) ?? TABS[0];
  const photos = active.photos;
  const [selected, setSelected] = useState<number | null>(null);

  // Deal the photos out across the columns like cards (1st to column 1, 2nd to
  // column 2, ...), so photos from the same project read across a row rather
  // than stacking down one column. Each keeps its index for the viewer.
  const columnCount = useColumnCount();
  const columns: { photo: Photo; index: number }[][] = Array.from(
    { length: columnCount },
    () => []
  );
  photos.forEach((photo, index) => {
    columns[index % columnCount].push({ photo, index });
  });

  const open = (index: number) => {
    setSelected(index);
    document.body.style.overflow = "hidden";
  };

  const close = useCallback(() => {
    setSelected(null);
    document.body.style.overflow = "unset";
  }, []);

  const step = useCallback(
    (by: number) =>
      setSelected((current) =>
        current === null ? null : (current + by + photos.length) % photos.length
      ),
    [photos.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selected === null) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, close, step]);

  const changeTab = (id: string) => {
    close();
    router.push(`/work?tab=${id}`, { scroll: false });
  };

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1800px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase text-neutral-900 mb-10 text-center tracking-tight">
          Photo <span className="text-purple">Gallery</span>
        </h2>

        <div
          className="mb-12 flex flex-wrap justify-center border-b border-neutral-300"
          role="tablist"
          aria-label="Gallery categories"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active.id === tab.id}
              onClick={() => changeTab(tab.id)}
              className={`relative px-4 py-4 text-xs md:px-6 md:text-sm lg:px-8 uppercase tracking-wider transition-colors ${
                active.id === tab.id
                  ? "text-neutral-900 font-semibold"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {tab.name}
              {active.id === tab.id && (
                <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-md bg-purple" />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex items-start gap-4"
          >
            {columns.map((column, columnIndex) => (
              <div key={columnIndex} className="flex min-w-0 flex-1 flex-col gap-4">
                {column.map(({ photo, index }) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => open(index)}
                    aria-label={`View ${photo.alt}`}
                    className="group relative block w-full overflow-hidden bg-neutral-200 shadow-lg"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={1200}
                      height={900}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <p className="absolute inset-x-4 bottom-4 text-left text-sm font-medium text-white drop-shadow-lg opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      {photo.alt}
                    </p>
                  </button>
                ))}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selected !== null && photos[selected] && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <button
              onClick={close}
              className="absolute top-6 right-6 z-10 rounded-full bg-white/10 p-3 hover:bg-white/20"
              aria-label="Close"
            >
              <X className="h-7 w-7 text-white" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/20 md:left-8"
              aria-label="Previous"
            >
              <ChevronLeft className="h-7 w-7 text-white" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/20 md:right-8"
              aria-label="Next"
            >
              <ChevronRight className="h-7 w-7 text-white" />
            </button>
            <motion.div
              key={selected}
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative h-[80vh] w-[90vw] max-w-6xl"
            >
              <Image
                src={photos[selected].src}
                alt={photos[selected].alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </motion.div>
            <p className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-6 py-3 text-sm text-white">
              {selected + 1} / {photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
