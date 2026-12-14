"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface Celebration {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
}

interface CelebrationsSectionProps {
  label: string;
  title: string;
  titleHighlight: string;
  description: string;
  items: Celebration[];
}

// Large stacked names with a photo beside them. On desktop the photo follows
// whichever name is hovered or focused; below lg there is no hover, so each
// row carries its own small photo instead.
export default function CelebrationsSection({
  label,
  title,
  titleHighlight,
  description,
  items,
}: CelebrationsSectionProps) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const active = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto text-center mb-12 lg:mb-16"
        >
          <p className="section-label">{label}</p>
          <h2 className="section-heading">
            {title}{" "}
            <span className="section-heading-highlight">{titleHighlight}</span>
          </h2>
          <p className="section-body-center">{description}</p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 items-center">
          <ul className="lg:col-span-7 border-t border-gray-200">
            {items.map((item, index) => {
              const isActive = item.id === active?.id;

              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="border-b border-gray-200"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    aria-pressed={isActive}
                    className="group flex w-full items-center gap-4 sm:gap-6 py-4 sm:py-5 lg:py-4 xl:py-5 text-left"
                  >
                    <span className="text-xs sm:text-sm font-semibold tracking-widest text-purple">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold uppercase leading-tight tracking-tight transition-colors duration-300 ${
                        isActive
                          ? "text-gray-900"
                          : "text-gray-900 lg:text-gray-300 lg:group-hover:text-gray-900"
                      }`}
                    >
                      {item.name}
                    </span>
                    <ArrowRight
                      className={`hidden lg:block h-6 w-6 shrink-0 text-purple transition-all duration-300 ${
                        isActive
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-4"
                      }`}
                    />
                    <span className="relative h-14 w-20 sm:h-16 sm:w-24 shrink-0 overflow-hidden lg:hidden">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          <div className="hidden lg:block lg:col-span-5">
            <div className="relative aspect-square w-full overflow-hidden bg-neutral-200">
              <AnimatePresence initial={false}>
                {active && (
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.image}
                      alt={active.imageAlt}
                      fill
                      sizes="(max-width: 1280px) 40vw, 512px"
                      className="object-cover"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
