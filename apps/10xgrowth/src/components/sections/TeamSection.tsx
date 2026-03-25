'use client';

import { motion } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Linkedin } from "lucide-react";

import ceoImage from "@/assets/ceo.png";
import davidImage from "@/assets/david.jpeg";
import santoshImage from "@/assets/santosh.jpeg";
import karanImage from "@/assets/karan.jpeg";
import parthImage from "@/assets/parth.jpeg";
import spandanaImage from "@/assets/spandana.png";

interface TeamMember {
  name: string;
  role: string;
  img: StaticImageData;
  linkedin: string;
  profileLink?: string;
}

const teamMembers: TeamMember[] = [
  { name: "Happy Ajay", role: "Growth Accelerator", img: ceoImage, linkedin: "https://www.linkedin.com/in/happyajay/", profileLink: "/Happy-Ajay" },
  { name: "David Wittenberg", role: "Chief Innovation Officer", img: davidImage, linkedin: "https://www.linkedin.com/in/davidfwittenberg/", profileLink: "/David-Wittenberg" },
  { name: "Santosh Pawaskar", role: "Zoho Expert", img: santoshImage, linkedin: "#" },
  { name: "Karan Grover", role: "Zoho & WhatsApp Expert", img: karanImage, linkedin: "https://www.linkedin.com/in/karangrover04/", profileLink: "/Karan-Grover" },
  { name: "Parth Shah", role: "Performance Marketing", img: parthImage, linkedin: "#" },
  { name: "Spandana Reddy", role: "Insta Growth", img: spandanaImage, linkedin: "#", profileLink: "/services/instagram-brand-story" },
];

export function TeamSection() {
  return (
    <motion.section
      id="team"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="py-32 bg-slate-50/50 backdrop-blur-sm z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-16 text-center">
          Meet the <span className="text-gradient">Team</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group flex flex-col items-center text-center max-w-[180px] mx-auto"
            >
              <MemberCard member={member} />
              {member.profileLink ? (
                <Link href={member.profileLink}>
                  <h3 className="text-base font-bold font-display text-foreground mb-1 cursor-pointer hover:text-[hsl(var(--orange-action))] transition-colors">
                    {member.name}
                  </h3>
                </Link>
              ) : (
                <h3 className="text-base font-bold font-display text-foreground mb-1">
                  {member.name}
                </h3>
              )}
              <p className="text-[10px] text-[hsl(var(--blue-tech))] font-semibold uppercase tracking-[0.15em]">
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function MemberCard({ member }: { member: TeamMember }) {
  const content = (
    <div className="relative w-[160px] h-[160px] mb-6 overflow-hidden rounded-3xl mx-auto ring-offset-background transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 overflow-visible group">
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
        className="w-full h-full relative overflow-hidden rounded-3xl"
      >
        <Image
          src={member.img}
          alt={member.name}
          fill
          sizes="160px"
          className="object-cover object-top transition-all duration-700 ease-in-out"
        />
      </motion.div>
      <div className="absolute inset-0 ring-2 ring-transparent group-hover:ring-[hsl(var(--orange-action))] transition-all duration-300 rounded-3xl pointer-events-none" />

      {/* Stretched Link for Profile */}
      {member.profileLink && (
        <Link
          href={member.profileLink}
          className="absolute inset-0 z-0 rounded-3xl"
          aria-label={`View ${member.name}'s profile`}
        />
      )}

      {/* LinkedIn Link on top */}
      <motion.a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm p-2.5 rounded-2xl text-[#0077b5] shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-10"
      >
        <Linkedin size={18} />
      </motion.a>
    </div>
  );

  return content;
}

