"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import {
  Utensils,
  Home,
  Droplet,
  Car,
  ShoppingBag,
  Building2,
  Feather
} from "lucide-react";

/**
 * A simple horizontal scroller for partner logos or names.  It uses the
 * `marquee` keyframe defined in tailwind.config.js to animate the list
 * of partners from right to left.  Duplicate content creates an
 * infinite loop.  Hovering pauses the scroll.
 */
export default function PartnersCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const stop = () => el.classList.remove("animate-marquee");
    const play = () => el.classList.add("animate-marquee");
    el.addEventListener("mouseenter", stop);
    el.addEventListener("mouseleave", play);
    el.classList.add("animate-marquee");
    return () => {
      el.removeEventListener("mouseenter", stop);
      el.removeEventListener("mouseleave", play);
    };
  }, []);

  // List of partner names.  In a real project these could be SVG logos.
  // Build an array of partner items. When a brand logo is available we
  // reference it from the /public/partners folder. Otherwise we fall back to a
  // representative Lucide icon. Using objects allows us to conditionally
  // render either an <Image> or an icon component.
  const partners: { type: "image" | "icon"; src?: string; alt?: string; icon?: any }[] = [
    { type: "icon", icon: Utensils }, // Enjoy Tacos
    { type: "icon", icon: Home }, // Chez L'Ancien
    { type: "icon", icon: Droplet }, // Musc Intime (parfum)
    { type: "icon", icon: Car }, // Luxury Car
    { type: "icon", icon: ShoppingBag }, // The One Store
    { type: "icon", icon: Building2 }, // Oslow (boutique)
    { type: "image", src: "/partners/dior.svg", alt: "Dior" },
    { type: "image", src: "/partners/chanel.svg", alt: "Chanel" },
    { type: "image", src: "/partners/louis_vuitton.svg", alt: "Louis Vuitton" },
    { type: "icon", icon: Feather }, // Coco (générique)
    { type: "icon", icon: ShoppingBag }, // Chez Vict'Or
    { type: "image", src: "/partners/rituals.png", alt: "Rituals" },
  ];
  const items = [...partners, ...partners];

  return (
    <div className="overflow-hidden py-12 bg-white/[0.02]">
      <h2 className="container text-2xl md:text-3xl font-playfair font-bold text-white mb-6">
        <span className="italic">Ils</span> nous font confiance
      </h2>
      <div
        ref={containerRef}
        className="flex gap-10 whitespace-nowrap items-center justify-start will-change-transform"
      >
        {items.map((partner, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center px-6 py-3 rounded-2xl border border-white/15 bg-white/[0.03] backdrop-blur-md"
          >
            {partner.type === "image" && partner.src ? (
              <Image
                src={partner.src}
                alt={partner.alt ?? "partner"}
                width={80}
                height={40}
                className="h-6 w-auto grayscale opacity-80"
              />
            ) : partner.icon ? (
              <partner.icon className="h-6 w-6 text-white opacity-70" />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}