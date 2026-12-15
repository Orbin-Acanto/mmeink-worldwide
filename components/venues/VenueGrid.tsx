"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin } from "lucide-react";
import { Venue } from "@/types";
import VenueModal from "./VenueModal";

interface VenueGridProps {
  label: string;
  title: string;
  titleHighlight: string;
  venues: Venue[];
}

// New York first, then out of the city. An area not listed here still gets a
// tab, placed after these in the order it first appears in the data.
const AREA_ORDER = [
  "Lower Manhattan",
  "Midtown",
  "Long Island",
  "Hudson Valley",
  "Miami",
];

const areaRank = (area: string) => {
  const index = AREA_ORDER.indexOf(area);
  return index === -1 ? AREA_ORDER.length : index;
};

/**
 * Filterable venue cards. The tabs are built from each venue's `area`, so a
 * venue in a new area adds its own tab. The open venue is kept in the URL
 * (?venue=60-pine), so a single venue can be linked to directly.
 */
export default function VenueGrid(props: VenueGridProps) {
  return (
    <VenueGridView {...props} venueFromUrl={useSearchParams().get("venue")} />
  );
}

/** The grid without the URL read, so the server can send every venue in the HTML. */
export function VenueGridView({
  label,
  title,
  titleHighlight,
  venues,
  venueFromUrl,
}: VenueGridProps & { venueFromUrl: string | null }) {
  const router = useRouter();
  const pathname = usePathname();
  const [area, setArea] = useState("All");

  const areas = useMemo(
    () => [
      "All",
      ...[...new Set(venues.map((venue) => venue.area))].sort(
        (a, b) => areaRank(a) - areaRank(b)
      ),
    ],
    [venues]
  );
  const shown =
    area === "All" ? venues : venues.filter((venue) => venue.area === area);

  const found = shown.findIndex((venue) => venue.id === venueFromUrl);
  const selected = found === -1 ? null : found;

  const open = useCallback(
    (id: string) =>
      router.replace(`${pathname}?venue=${id}`, { scroll: false }),
    [router, pathname]
  );

  const close = useCallback(
    () => router.replace(pathname, { scroll: false }),
    [router, pathname]
  );

  const step = useCallback(
    (by: number) => {
      if (selected === null) return;
      open(shown[(selected + by + shown.length) % shown.length].id);
    },
    [selected, shown, open]
  );

  useEffect(() => {
    document.body.style.overflow = selected === null ? "unset" : "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selected]);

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

  const changeArea = (next: string) => {
    close();
    setArea(next);
  };

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="section-label">{label}</p>
          <h2 className="section-heading">
            {title}
            <span className="section-heading-highlight">{titleHighlight}</span>
          </h2>
        </motion.div>

        <div
          className="mt-10 mb-12 flex flex-wrap justify-center border-b border-neutral-300"
          role="tablist"
          aria-label="Venue areas"
        >
          {areas.map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={area === name}
              onClick={() => changeArea(name)}
              className={`relative px-4 py-4 text-xs md:px-6 md:text-sm lg:px-8 uppercase tracking-wider transition-colors ${
                area === name
                  ? "text-neutral-900 font-semibold"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {name}
              {area === name && (
                <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-md bg-purple" />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={area}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {shown.map((venue) => (
              <button
                key={venue.id}
                type="button"
                onClick={() => open(venue.id)}
                aria-label={`View details for ${venue.name}`}
                className="group block w-full overflow-hidden border border-gray-200 bg-white text-left transition-colors duration-300 hover:border-purple/50"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={venue.image}
                    alt={venue.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-8 sm:p-10 transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="border-t border-gray-200 p-6">
                  <h3 className="text-lg sm:text-xl font-bold uppercase text-gray-900">
                    {venue.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                    <MapPin className="h-4 w-4 shrink-0 text-purple" />
                    {venue.location}
                  </p>
                </div>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <VenueModal
        venues={shown}
        selected={selected}
        onClose={close}
        onStep={step}
      />
    </section>
  );
}
