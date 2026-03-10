'use client';

import { motion } from "framer-motion";
import Image, { type StaticImageData } from "next/image";

import logo1 from "@/assets/trusted-logos/PathCheck_Foundation_color_s -1-.png";
import logo2 from "@/assets/trusted-logos/TeknoPoint.png";
import logo3 from "@/assets/trusted-logos/Travelpack_Black-removebg-preview.png";
import logo4 from "@/assets/trusted-logos/WGS_Logo.png";
import logo5 from "@/assets/trusted-logos/dun-bradstreet-vector-logo.png";
import logo6 from "@/assets/trusted-logos/gen-logo-300x133-removebg-preview.png";
import logo7 from "@/assets/trusted-logos/horizontal-pink-500px.png";
import logo8 from "@/assets/trusted-logos/bharatforge.png";
import logo9 from "@/assets/trusted-logos/dept.jpg";
import logo10 from "@/assets/trusted-logos/devi-sansthan.png";
import logo11 from "@/assets/trusted-logos/download-removebg-preview-1.png";
import logo12 from "@/assets/trusted-logos/garware-technical.png";

const trustedLogos: { name: string; src: StaticImageData }[] = [
  { name: "PathCheck", src: logo1 },
  { name: "TeknoPoint", src: logo2 },
  { name: "TravelPack", src: logo3 },
  { name: "WGS", src: logo4 },
  { name: "Dun & Bradstreet", src: logo5 },
  { name: "Gen", src: logo6 },
  { name: "Horizontal", src: logo7 },
  { name: "Bharat Forge", src: logo8 },
  { name: "Dept", src: logo9 },
  { name: "Devi Sansthan", src: logo10 },
  { name: "Client", src: logo11 },
  { name: "Garware Technical", src: logo12 },
];

export function TrustedBySection() {
  return (
    <section className="py-12 bg-white relative overflow-hidden border-y border-gray-100 z-10">
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground opacity-70">
          Trusted by Industry Leaders
        </p>
      </div>
      <div className="flex overflow-hidden">
        <motion.div
          animate={{ x: [0, -1500] }}
          transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" } }}
          className="flex gap-20 items-center whitespace-nowrap px-10"
        >
          {[...trustedLogos, ...trustedLogos, ...trustedLogos].map((logo, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex items-center justify-center w-48 h-20 transition-all duration-500 hover:scale-110"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                height={80}
                className="max-h-full max-w-full object-contain pointer-events-none"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
