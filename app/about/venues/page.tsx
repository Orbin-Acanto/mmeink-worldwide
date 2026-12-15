"use client";

import { Suspense } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import WorkHero from "@/components/work/WorkHero";
import VenueGrid, { VenueGridView } from "@/components/venues/VenueGrid";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import { FaqJsonLd } from "@/components/seo/JsonLd";
import { locations, venues, venuesFaqs, venuesPage } from "@/data";
import HomeCTA from "@/sections/HomeCTA";

export default function VenuesPage() {
  const { intro, hubs, venuesSection } = venuesPage;

  return (
    <div className="min-h-screen bg-white">
      <WorkHero
        posterSrc={venuesPage.heroImage}
        kicker="Event Venues in New York & Miami"
        title={venuesPage.title}
        highlightedWord={venuesPage.titleHighlight}
        subtitle={venuesPage.subtitle}
      />

      {/* Intro */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label">{intro.label}</p>
            <h2 className="section-heading">
              {intro.title}
              <span className="section-heading-highlight">
                {intro.titleHighlight}
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="section-body-center"
          >
            {intro.description}
          </motion.p>
        </div>
      </section>

      {/* Production hubs, same markup as Our Locations on the About page */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 bg-black">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="cta-heading">
            {hubs.title}{" "}
            <span className="gradient-text">{hubs.titleHighlight}</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 max-w-7xl mx-auto text-left">
          {locations.map((location, index) => (
            <motion.div
              key={location.city}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative overflow-hidden bg-gray-900 border-2 border-gray-700 hover:border-purple/50 transition-all duration-300 hover:shadow-2xl ${
                index < 2 ? "lg:col-span-3" : "lg:col-span-2"
              }`}
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={location.image}
                  alt={location.city}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-5 h-5 text-purple-light" />
                  <h3 className="text-lg sm:text-xl font-bold uppercase">
                    {location.city}
                  </h3>
                </div>
                <p className="text-sm text-gray-300">{location.address}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* The grid reads the open venue from the URL, which needs a Suspense boundary to prerender. */}
      <Suspense
        fallback={
          <VenueGridView
            label={venuesSection.label}
            title={venuesSection.title}
            titleHighlight={venuesSection.titleHighlight}
            venues={venues}
            venueFromUrl={null}
          />
        }
      >
        <VenueGrid
          label={venuesSection.label}
          title={venuesSection.title}
          titleHighlight={venuesSection.titleHighlight}
          venues={venues}
        />
      </Suspense>

      <CTASection
        primaryButton={{
          href: "/contact",
          text: "Let's Create Together",
        }}
      />
      <FaqJsonLd faqs={venuesFaqs} />
      <FAQ title="Event Venue Questions" faqs={venuesFaqs} />
    </div>
  );
}
