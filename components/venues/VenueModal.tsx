"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import Button from "@/components/Button";
import { Venue } from "@/types";

interface VenueModalProps {
  venues: Venue[];
  /** Position of the open venue in `venues`, or null when closed. */
  selected: number | null;
  onClose: () => void;
  onStep: (by: number) => void;
}

/**
 * Venue details shown over the grid. Uses the same controls as the image
 * viewer on the Our Work page. VenueGrid owns the open state and the
 * keyboard handling, so this component only draws what it is given.
 */
export default function VenueModal({
  venues,
  selected,
  onClose,
  onStep,
}: VenueModalProps) {
  const venue = selected === null ? null : venues[selected];

  return (
    <AnimatePresence>
      {venue && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="venue-modal-title"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 rounded-full bg-white/10 p-3 hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-7 w-7 text-white" />
          </button>

          {venues.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onStep(-1);
                }}
                className="absolute left-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/20 md:block md:left-8"
                aria-label="Previous venue"
              >
                <ChevronLeft className="h-7 w-7 text-white" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onStep(1);
                }}
                className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/20 md:block md:right-8"
                aria-label="Next venue"
              >
                <ChevronRight className="h-7 w-7 text-white" />
              </button>
            </>
          )}

          <motion.div
            key={venue.id}
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="relative grid max-h-[85vh] w-full max-w-5xl overflow-y-auto bg-white lg:grid-cols-2"
          >
            <div className="relative h-64 sm:h-80 lg:h-auto lg:min-h-[480px] bg-gray-50">
              <Image
                src={venue.image}
                alt={venue.imageAlt}
                fill
                sizes="(max-width: 1024px) 90vw, 512px"
                className="object-contain p-10 sm:p-14"
                priority
              />
            </div>

            <div className="flex flex-col p-6 sm:p-10">
              <p className="flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
                <MapPin className="h-4 w-4 shrink-0 text-purple" />
                {venue.location}
              </p>

              <h2
                id="venue-modal-title"
                className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-gray-900"
              >
                {venue.name}
              </h2>

              <p className="section-body mt-4">{venue.description}</p>

              {venue.highlights.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {venue.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="border border-purple/20 bg-purple/5 px-4 py-2 rounded-sm text-[0.65rem] uppercase tracking-widest text-gray-900"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-auto lg:pt-8">
                <Button
                  href={venue.website}
                  variant="primary"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                  className="px-4 text-xs whitespace-nowrap"
                >
                  Visit Website
                </Button>
                <Button href="/contact" variant="outline" className="px-4 text-xs whitespace-nowrap">
                  Plan an Event Here
                </Button>
              </div>
            </div>
          </motion.div>

          <p className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 rounded-full bg-white/10 px-6 py-3 text-sm text-white md:block">
            {selected! + 1} / {venues.length}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
