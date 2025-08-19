"use client";

import { useRef, useEffect } from "react";

/**
 * A horizontally scrolling carousel for client testimonials.  It uses CSS
 * marquee animations defined in tailwind.config.js to continuously slide
 * testimonial cards from right to left.  Duplicate content is rendered
 * twice to create a seamless loop.  Hovering pauses the animation.
 */
export default function TestimonialsCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Pause animation on hover by toggling a CSS class on the container
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleEnter = () => {
      el.classList.remove("animate-marquee");
    };
    const handleLeave = () => {
      el.classList.add("animate-marquee");
    };
    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);
    // ensure animation starts
    el.classList.add("animate-marquee");
    return () => {
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  // Define a small collection of testimonials.  These can be expanded or
  // replaced with real client feedback later.
  const testimonials = [
    {
      quote: "Wave Agency nous a accompagné de A à Z. Un partenaire créatif et réactif pour la refonte de notre identité et de notre e‑commerce.",
      author: "Julien, CEO de Musc Intime",
    },
    {
      quote: "Grâce à leur expertise en automatisation IA et marketing digital, nous avons doublé notre chiffre d'affaires en trois mois.",
      author: "Sarah, Fondatrice de The One Store",
    },
    {
      quote: "Une équipe passionnée qui maîtrise autant le branding que l'événementiel. Nos clients ont été bluffés.",
      author: "Omar, Manager de Luxury Car",
    },
    {
      quote: "Design, performance et accompagnement humain : Wave Agency coche toutes les cases pour booster votre business.",
      author: "Léa, Responsable Marketing chez Chez Vict'Or",
    },
  ];

  // Duplicate array to allow seamless looping of marquee content
  const items = [...testimonials, ...testimonials];

  return (
    <div className="overflow-hidden py-12">
      <h2 className="container text-2xl md:text-4xl font-playfair font-bold text-white mb-6">
        Ce qu'ils disent de nous
      </h2>
      <div
        ref={containerRef}
        className="whitespace-nowrap flex gap-6 will-change-transform"
      >
        {items.map((t, idx) => (
          <div
            key={idx}
            className="min-w-[320px] md:min-w-[420px] rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm text-left text-sm md:text-base text-zinc-300"
          >
            <p className="mb-3 italic text-white/90 leading-relaxed">“{t.quote}”</p>
            <p className="font-semibold text-brand-400">{t.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}