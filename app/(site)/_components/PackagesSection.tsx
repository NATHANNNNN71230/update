"use client";

import CTAButton from "./CTAButton";
import { CheckCircle } from "lucide-react";
import TiltedCard from "@/components/ui/TiltedCard";

/**
 * Presents a selection of service packs for prospective clients.  Each
 * package highlights what is included and can optionally display a
 * starting price.  CTA buttons are included to encourage contact.
 */
export default function PackagesSection() {
  const packages = [
    {
      title: "Pack Business", 
      subtitle: "Création de boutique & commerce", 
      price: "Sur devis",
      features: [
        "Création du logo et de l'identité visuelle",
        "Site vitrine ou e‑commerce optimisé IA",
        "Automatisation des tâches marketing",
        "Cartes NFC, Google Business et signalétique",
        "Community management & influenceurs",
        "Enseigne néon et devanture de magasin",
      ],
    },
    {
      title: "Pack Événementiel", 
      subtitle: "Photo, vidéo et expérience", 
      price: "Sur devis",
      features: [
        "Prises de vue photo, vidéo et drone",
        "Location de photobooth et machine à fumée",
        "Montage vidéo et retouches photo", 
        "Aftermovie professionnel et diffusion réseaux",
        "Studio shooting personnalisé",
        "Conception de teaser animés",
      ],
    },
    {
      title: "Pack Growth", 
      subtitle: "Marketing & automation", 
      price: "Sur devis",
      features: [
        "Stratégie éditoriale & contenus premium",
        "Gestion des réseaux sociaux & publicités", 
        "Automatisation des campagnes e‑mail & CRM",
        "Collaboration avec influenceurs ciblés",
        "Reporting et analyse de conversion",
        "Accompagnement long terme",
      ],
    },
  ];
  return (
    <section className="container py-16">
      <h2 className="text-2xl md:text-4xl font-playfair font-bold text-white mb-4">
        <span className="italic">Nos</span> offres sur‑mesure
      </h2>
      <p className="max-w-2xl text-zinc-300 mb-10">
        Choisissez le pack adapté à vos ambitions.  Chaque formule est
        personnalisable pour répondre à vos besoins spécifiques.
      </p>
      <div className="grid gap-8 md:grid-cols-3">
        {packages.map((pack) => (
          <TiltedCard key={pack.title} className="flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-playfair font-semibold text-white">{pack.title}</h3>
              <p className="text-sm text-brand-300 mb-4 italic">{pack.subtitle}</p>
              <ul className="space-y-2 text-sm text-zinc-300">
                {pack.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 text-brand-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <CTAButton href="/contact">Choisir ce pack</CTAButton>
            </div>
          </TiltedCard>
        ))}
      </div>
    </section>
  );
}