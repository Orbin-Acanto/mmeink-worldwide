"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";
import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(
    null
  );
  const pathname = usePathname();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setNotice(null);
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          website: honeypot,
          page: pathname,
          test:
            new URLSearchParams(window.location.search).get("fidi_test") ===
            "1",
        }),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.success) {
        track("newsletter_subscribed");
        setSubmitted(true);
        setEmail("");
        setNotice({ ok: true, text: result.message });
        setTimeout(() => setSubmitted(false), 4000);
      } else {
        setNotice({
          ok: false,
          text: result?.message || "We couldn't sign you up. Please try again.",
        });
      }
    } catch {
      setNotice({
        ok: false,
        text: "We couldn't reach the server. Please check your connection.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const eventTypes = [
    { name: "Brand Activations", href: "/events/brand-activations" },
    { name: "Product Launches", href: "/events/product-launches" },
    { name: "Exhibitions", href: "/events/exhibits-trade-shows" },
    { name: "Corporate Events", href: "/events/corporate-events" },
    { name: "Galas", href: "/events/galas" },
    { name: "Themed Events", href: "/events/themed-events" },
    { name: "Seasonal Events", href: "/events/seasonal-events" },
    { name: "Social Events", href: "/events/social-events" },
    { name: "Virtual & Hybrid Events", href: "/events/virtual-hybrid-events" },
  ];

  const services = [
    { name: "Custom Fabrication", href: "/services/custom-fabrication" },
    { name: "Printing", href: "/services/printing" },
    { name: "Audio Visual", href: "/services/audio-visual" },
    { name: "Lighting", href: "/services/lighting" },
    { name: "Staging", href: "/services/staging" },
    { name: "Design & Decor", href: "/services/design-decor" },
    { name: "Themes", href: "/services/themes" },
    { name: "Props", href: "/services/props" },
    { name: "Rentals", href: "/services/rentals" },
    { name: "Musical Entertainment", href: "/services/musical-entertainment" },
    { name: "Entertainment", href: "/services/entertainment" },
    { name: "Specialty Entertainment", href: "/services/specialty-entertainment" },
    { name: "Logistics", href: "/services/logistics" },
  ];

  const company = [
    { name: "Our Work", href: "/work" },
    { name: "About Us", href: "/about" },
    { name: "Our Hospitality Partners", href: "https://www.fidihospitality.com/" },
    { name: "Sizzle Reel", href: "/about/sizzle-reel" },
    { name: "Brochure", href: "/about/brochure" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="relative bg-black text-white overflow-hidden">
      <div className="h-1 bg-linear-to-r from-purple via-cyan to-purple-light" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 border-b border-white/10">
          {/* Left - Newsletter */}
          <div className="space-y-6">
            <h3 className="text-3xl md:text-4xl font-bold uppercase tracking-tight">
              Stay in the <span className="text-purple">Loop</span>
            </h3>
            <p className="text-gray-400 text-sm md:text-base max-w-md">
              Get the latest updates on events, trends, and exclusive insights
              delivered straight to your inbox.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <input
                type="email"
                name="email"
                aria-label="Email address"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setNotice(null);
                }}
                placeholder="ENTER YOUR EMAIL"
                required
                className="flex-1 px-6 py-3 bg-transparent border-2 border-white/20 text-white placeholder:text-gray-500 focus:border-purple focus:outline-none transition-colors uppercase text-sm tracking-wider"
              />
              <button
                type="submit"
                disabled={isSubmitting || submitted}
                className="px-8 py-3 bg-purple text-white font-semibold uppercase tracking-wider hover:bg-purple-dark transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitted
                  ? "✓ SUBSCRIBED"
                  : isSubmitting
                    ? "..."
                    : "SUBSCRIBE"}
              </button>
            </form>
            <p
              role="status"
              aria-live="polite"
              className={`min-h-5 text-sm ${notice?.ok ? "text-cyan" : "text-red-400"}`}
            >
              {notice?.text}
            </p>
          </div>

          <div className="flex flex-col justify-center items-start lg:items-end text-left lg:text-right">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-none mb-4">
              Experience is
              <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple via-cyan to-purple-light">
                Everything
              </span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-12 lg:gap-8 xl:gap-12 mb-16">
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-purple mb-4">
              Events
            </h4>
            <ul className="space-y-3">
              {eventTypes.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-purple mb-4">
              Services
            </h4>
            <ul className="space-y-3 lg:space-y-0 lg:grid lg:grid-flow-col lg:grid-rows-7 lg:auto-cols-fr lg:gap-x-6 lg:gap-y-3">
              {services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-purple mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    {...(item.href.startsWith("http") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-purple mb-4">
              Get in Touch With Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+18778850705"
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <Phone className="w-4 h-4 mt-0.5 group-hover:text-purple transition-colors" />
                  <span className="text-sm">1-877-885-0705</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@mmeink.com"
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <Mail className="w-4 h-4 mt-0.5 group-hover:text-purple transition-colors" />
                  <span className="text-sm">info@mmeink.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400">
                  <MapPin className="w-4 h-4 mt-0.5 text-purple" />
                  <span className="text-sm">
                    140 Florida St
                    <br />
                    Farmingdale, NY 11735
                  </span>
                </div>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center px-8 py-3 bg-purple text-white font-medium text-sm tracking-wider uppercase transition-all duration-300 shadow-lg hover:bg-purple/70 hover:shadow-2xl"
            >
              Let&apos;s Connect
            </Link>
          </div>
        </div>

        <div className="h-px w-full bg-linear-to-r from-transparent via-purple/60 to-transparent my-6" />
        <div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="relative w-32 h-18">
                <Image
                  src="/shared/brand/logo.png"
                  alt="MMEink"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="https://www.instagram.com/mmeink"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
                aria-label="Instagram"
              >
                <div className="w-10 h-10 rounded-full border-2 border-white/20 flex items-center justify-center group-hover:border-purple group-hover:bg-purple/10 transition-all duration-300">
                  <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </div>
              </a>
              <a
                href="https://www.facebook.com/mmeink"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
                aria-label="Facebook"
              >
                <div className="w-10 h-10 rounded-full border-2 border-white/20 flex items-center justify-center group-hover:border-purple group-hover:bg-purple/10 transition-all duration-300">
                  <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </div>
              </a>
            </div>

            <div className="text-gray-500 text-sm text-center md:text-right">
              <p>
                © {new Date().getFullYear()} MME Worldwide.
                <br />
                All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
