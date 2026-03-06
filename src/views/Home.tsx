'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { insertInquirySchema, insertSubscriberSchema, type InsertInquiry, type InsertSubscriber } from "@shared/schema";
import { useContact } from "@/hooks/use-contact";
import { useNewsletter } from "@/hooks/use-newsletter";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import {
  Network,
  ArrowRight,
  BarChart3,
  MessageSquare,
  Layers,
  Target,
  Zap,
  Users,
  CheckCircle2,
  Linkedin
} from "lucide-react";

import _logo1 from "@/assets/trusted-logos/PathCheck_Foundation_color_s -1-.png";
import _logo2 from "@/assets/trusted-logos/TeknoPoint.png";
import _logo3 from "@/assets/trusted-logos/Travelpack_Black-removebg-preview.png";
import _logo4 from "@/assets/trusted-logos/WGS_Logo.png";
import _logo5 from "@/assets/trusted-logos/dun-bradstreet-vector-logo.png";
import _logo6 from "@/assets/trusted-logos/gen-logo-300x133-removebg-preview.png";
import _logo7 from "@/assets/trusted-logos/horizontal-pink-500px.png";
import _logo8 from "@/assets/trusted-logos/bharatforge.png";
import _logo9 from "@/assets/trusted-logos/dept.jpg";
import _logo10 from "@/assets/trusted-logos/devi-sansthan.png";
import _logo11 from "@/assets/trusted-logos/download-removebg-preview-1.png";
import _logo12 from "@/assets/trusted-logos/garware-technical.png";
const logo1 = _logo1.src; const logo2 = _logo2.src; const logo3 = _logo3.src;
const logo4 = _logo4.src; const logo5 = _logo5.src; const logo6 = _logo6.src;
const logo7 = _logo7.src; const logo8 = _logo8.src; const logo9 = _logo9.src;
const logo10 = _logo10.src; const logo11 = _logo11.src; const logo12 = _logo12.src;

import _ceoImage from "@/assets/ceo.png";
import _davidImage from "@/assets/david.jpeg";
import _santoshImage from "@/assets/santosh.jpeg";
import _karanImage from "@/assets/karan.jpeg";
import _parthImage from "@/assets/parth.jpeg";
import _spandanaImage from "@/assets/spandana.png";
const ceoImage = _ceoImage.src; const davidImage = _davidImage.src;
const santoshImage = _santoshImage.src; const karanImage = _karanImage.src;
const parthImage = _parthImage.src; const spandanaImage = _spandanaImage.src;

const trustedLogos = [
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

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  // Viewport tracking for parallax to prevent overlapping on mobile
  const [isDesktop, setIsDesktop] = useState(true);
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    handleResize(); // trigger on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Rotating Tagline State
  const taglines = ["Your Growth Partner", "The Future of B2B Growth", "Scalable Systems"];
  const [currentTagline, setCurrentTagline] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Forms
  const contactForm = useForm<InsertInquiry>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: { name: "", email: "", message: "", phone: "" }
  });

  const newsletterForm = useForm<InsertSubscriber>({
    resolver: zodResolver(insertSubscriberSchema),
    defaultValues: { email: "" }
  });

  const contactMutation = useContact();
  const newsletterMutation = useNewsletter();

  const onContactSubmit = (data: InsertInquiry) => {
    contactMutation.mutate(data, {
      onSuccess: () => contactForm.reset()
    });
  };

  const onNewsletterSubmit = (data: InsertSubscriber) => {
    newsletterMutation.mutate(data, {
      onSuccess: () => newsletterForm.reset()
    });
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "10xGrowth",
    "url": "https://10xgrowth.com",
    "logo": "https://10xgrowth.com/favicon.png",
    "description": "B2B Growth & Innovation Consulting — 50+ domain experts helping ambitious businesses scale with strategy, innovation, and execution.",
    "contactPoint": { "@type": "ContactPoint", "email": "hello@10xgrowth.com" },
    "sameAs": ["https://www.linkedin.com/company/10xgrowth"]
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden selection:bg-[hsl(var(--green-growth))/20]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Navigation />

      {/* Floating Background Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-[hsl(var(--blue-tech))/5] rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 100, 0],
            rotate: [360, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[40%] -right-[10%] w-[50%] h-[50%] bg-[hsl(var(--green-growth))/5] rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -100, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[10%] left-[20%] w-[45%] h-[45%] bg-[hsl(var(--orange-action))/5] rounded-full blur-[120px]"
        />
      </div>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative min-h-screen flex items-center pt-20 overflow-hidden z-10"
      >
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-2/3 h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[hsl(var(--green-growth))] rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
          <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-[hsl(var(--blue-tech))] rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[hsl(var(--orange-action))] rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="h-8 mb-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentTagline}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  className="text-[hsl(var(--orange-action))] font-semibold uppercase tracking-widest text-sm"
                >
                  {taglines[currentTagline]}
                </motion.p>
              </AnimatePresence>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-8 text-foreground">
              Where Vision <br />
              <span className="text-gradient">Meets Execution</span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed"
            >
              <span className="italic font-medium text-foreground">What if scaling felt less like a leap and more like a system?</span>
              <br />
              We connect vision to real outcomes — integrating strategy, technology, and growth into one system built to scale.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="h-14 px-8 rounded-full text-lg bg-[hsl(var(--blue-tech))] hover:bg-[hsl(var(--blue-tech))/90] shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95"
              >
                Start Growing
              </Button>
              <Button
                variant="outline"
                onClick={() => document.getElementById('why-us')?.scrollIntoView({ behavior: 'smooth' })}
                className="h-14 px-8 rounded-full text-lg border-2 hover:bg-muted transition-all hover:border-[hsl(var(--blue-tech))] active:scale-95"
              >
                Learn More
              </Button>
            </motion.div>
          </motion.div>

          {/* 3D Visualization Placeholder */}
          {/* 3D Visualization Placeholder */}
          <motion.div
            style={{ y: isDesktop ? y1 : 0 }}
            className="flex justify-center items-center relative mt-16 md:mt-20 lg:mt-0 pb-16 lg:pb-0"
          >
            {/* Using CSS/SVG to create an abstract "Nature-Tech" visual */}
            <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px]">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-dashed border-gray-300 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-6 sm:inset-8 lg:inset-10 border border-dashed border-[hsl(var(--green-growth))/30] rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Center Core */}
                <div className="relative w-36 h-36 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-gradient-to-br from-white to-gray-50 rounded-full shadow-2xl flex items-center justify-center border border-white/50 backdrop-blur-sm">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[hsl(var(--blue-tech))/10] to-[hsl(var(--green-growth))/10] rounded-full animate-pulse" />
                  <img src="/favicon.png" alt="Favicon" className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 object-contain" />
                </div>

                {/* Floating Orbiting Elements */}
                <div className="absolute w-full h-full">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute w-full h-full"
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 sm:-translate-y-5 lg:-translate-y-6">
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="bg-white/90 backdrop-blur-sm w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full shadow-lg border-2 border-blue-500 flex flex-col items-center justify-center p-2 lg:p-3 text-center"
                      >
                        <p className="text-[9px] sm:text-[10px] lg:text-[11px] font-bold text-blue-600 leading-tight">Entrepreneurs &<br />Founders</p>
                      </motion.div>
                    </div>

                    <div className="absolute top-1/2 right-0 translate-x-4 sm:translate-x-5 lg:translate-x-6 -translate-y-1/2">
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="bg-white/90 backdrop-blur-sm w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full shadow-lg border-2 border-red-500 flex flex-col items-center justify-center p-2 lg:p-3 text-center"
                      >
                        <p className="text-[9px] sm:text-[10px] lg:text-[11px] font-bold text-red-600 leading-tight">Professionals &<br />CXOs</p>
                      </motion.div>
                    </div>

                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4 sm:translate-y-5 lg:translate-y-6">
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="bg-white/90 backdrop-blur-sm w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full shadow-lg border-2 border-green-500 flex flex-col items-center justify-center p-2 lg:p-3 text-center"
                      >
                        <p className="text-[9px] sm:text-[10px] lg:text-[11px] font-bold text-green-600 leading-tight">Investors</p>
                      </motion.div>
                    </div>

                    <div className="absolute top-1/2 left-0 -translate-x-4 sm:-translate-x-5 lg:-translate-x-6 -translate-y-1/2">
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="bg-white/90 backdrop-blur-sm w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full shadow-lg border-2 border-orange-500 flex flex-col items-center justify-center p-2 lg:p-3 text-center"
                      >
                        <p className="text-[9px] sm:text-[10px] lg:text-[11px] font-bold text-orange-600 leading-tight">Experts &<br />Talent</p>
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Trusted By Section */}
      <section className="py-12 bg-white relative overflow-hidden border-y border-gray-100 z-10">
        <div className="max-w-7xl mx-auto px-4 mb-8">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground opacity-70">
            Trusted by Industry Leaders
          </p>
        </div>
        <div className="flex overflow-hidden">
          <motion.div
            animate={{
              x: [0, -1500],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
            className="flex gap-20 items-center whitespace-nowrap px-10"
          >
            {[...trustedLogos, ...trustedLogos, ...trustedLogos].map((logo, i) => (
              <div key={i} className="flex-shrink-0 flex items-center justify-center w-48 h-20 transition-all duration-500 hover:scale-110">
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="max-h-full max-w-full object-contain pointer-events-none"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <motion.section
        id="services"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-32 relative bg-slate-50/50 backdrop-blur-sm z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Our Growth <span className="text-[hsl(var(--green-growth))]">Ecosystem</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              A comprehensive suite of interconnected services designed to amplify your market presence and revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              title="Growth Operating System"
              description="A unified infrastructure that adapts and evolves with your scaling needs."
              icon={Network}
              color="hsl(var(--blue-tech))"
              delay={0.1}
              href="/services/growth-operating-system"
            />
            <ServiceCard
              title="Continuous Innovation Framework (CIF)"
              description="Iterative loops that turn experimentation into predictable, high-value outcomes."
              icon={Zap}
              color="hsl(var(--orange-action))"
              delay={0.2}
              href="/services/continuous-innovation-framework"
            />
            <ServiceCard
              title="Zoho Business Operating System"
              description="Full-stack tech automation to streamline your entire business workflow."
              icon={Users}
              color="hsl(var(--green-growth))"
              delay={0.3}
              href="/services/zoho-business-operating-system"
            />
            <ServiceCard
              title="Whatsapp Growth Engine"
              description="Leverage high-intent conversational channels for exponential reach."
              icon={Layers}
              color="#9C27B0"
              delay={0.4}
              href="/services/whatsapp-growth-engine"
            />
            <ServiceCard
              title="Revenue Focused Digital Marketing"
              description="Performance-led marketing strategies designed for maximum ROI."
              icon={BarChart3}
              color="#E91E63"
              delay={0.5}
              href="/services/performance-marketing"
            />
            <ServiceCard
              title="Instagram Brand Story"
              description="Narrative-driven visual branding that builds deep audience trust."
              icon={MessageSquare}
              color="#00BCD4"
              delay={0.6}
              href="https://spandanareddy.my.canva.site/"
            />
            <ServiceCard
              title="Growth Studio as a Service - GSaaS"
              description="Your dedicated innovation lab for continuous scaling and success."
              icon={Target}
              color="#FF5722"
              delay={0.7}
              href="/services/growth-studio"
            />
          </div>
        </div>
      </motion.section>

      {/* Process Section - Horizontal Timeline */}
      <motion.section
        id="process"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-32 bg-background overflow-hidden relative z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Our <span className="text-[hsl(var(--blue-tech))]">Process</span>
            </h2>
            <p className="text-xl text-muted-foreground uppercase tracking-widest text-sm font-semibold">
              From Vision to Reality
            </p>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent -translate-y-1/2 hidden lg:block" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "Discover", desc: "We deep dive into your business to identify bottlenecks and opportunities.", step: "01" },
                { title: "Strategize", desc: "Developing a custom roadmap tailored to your specific growth goals.", step: "02" },
                { title: "Execute", desc: "Hands-on implementation of technology, teams, and processes.", step: "03" },
                { title: "Optimize", desc: "Continuous data monitoring and refinement for maximum ROI.", step: "04" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{ y: -10, transition: { duration: 0.2 } }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.15,
                    ease: "easeOut"
                  }}
                  className="relative bg-white p-8 rounded-2xl border border-border shadow-lg text-center group transition-all duration-300 hover:shadow-2xl hover:border-[hsl(var(--blue-tech))/30]"
                >
                  <div className="w-16 h-16 bg-[hsl(var(--background))] border-4 border-[hsl(var(--blue-tech))] text-[hsl(var(--blue-tech))] rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6 relative z-10 group-hover:bg-[hsl(var(--blue-tech))] group-hover:text-white transition-colors duration-300">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-4 font-display group-hover:text-[hsl(var(--blue-tech))] transition-colors">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Why Us Section - Parallax & Bio-mimicry */}
      <motion.section
        id="why-us"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="py-32 relative bg-[hsl(var(--foreground))] text-white overflow-hidden z-20"
      >
        <div className="absolute inset-0 opacity-20">
          {/* Abstract leaf patterns or organic mesh */}
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="hsl(var(--green-growth))" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              style={{ y: isDesktop ? y2 : 0 }}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1000&auto=format&fit=crop"
                alt="Nature texture"
                className="rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                Inspired by <span className="text-[hsl(var(--green-growth))]">Nature</span>, <br />
                Powered by <span className="text-[hsl(var(--blue-tech))]">Data</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Nature doesn't rush. It doesn't force. It adapts efficiently to its environment. We apply these same biological principles to business growth.
              </p>

              <ul className="space-y-6">
                {[
                  "Adaptive strategies that evolve with market changes",
                  "Resource-efficient scaling (doing more with less)",
                  "Symbiotic partnerships that create mutual value"
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-1 bg-[hsl(var(--green-growth))] rounded-full p-1">
                      <CheckCircle2 size={16} className="text-white" />
                    </div>
                    <span className="text-lg text-gray-200">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Team Section */}
      <motion.section
        id="team"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-32 bg-slate-50/50 backdrop-blur-sm z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-16 text-center">Meet the <span className="text-gradient">Team</span></h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
            {[
              { name: "Happy Ajay", role: "Strategy Lead", img: ceoImage, linkedin: "https://www.linkedin.com/in/happyajay/" },
              { name: "David Wittenberg", role: "Chief Innovation Officer", img: davidImage, linkedin: "https://www.linkedin.com/in/davidfwittenberg/", profileLink: "/David-Wittenberg" },
              { name: "Santosh Pawaskar", role: "Creative Head", img: santoshImage, linkedin: "#" },
              { name: "Karan Grover", role: "Growth Hacker", img: karanImage, linkedin: "#" },
              { name: "Parth Shah", role: "Operations Lead", img: parthImage, linkedin: "#" },
              { name: "Spandana Reddy", role: "Product Manager", img: spandanaImage, linkedin: "#" }
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group flex flex-col items-center text-center max-w-[180px] mx-auto"
              >
                {member.profileLink ? (
                  <Link href={member.profileLink} className="w-full">
                    <div className="relative w-full aspect-square mb-6 overflow-hidden rounded-3xl cursor-pointer">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                        className="w-full h-full"
                      >
                        <img
                          src={member.img}
                          alt={member.name}
                          className="w-full h-full object-cover object-center transition-all duration-700 ease-in-out"
                        />
                      </motion.div>
                      <div className="absolute inset-0 ring-2 ring-transparent group-hover:ring-[hsl(var(--orange-action))] transition-all duration-300 rounded-3xl pointer-events-none" />
                      <motion.a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        whileHover={{ scale: 1.1 }}
                        className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl text-[#0077b5] shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-10"
                      >
                        <Linkedin size={20} />
                      </motion.a>
                    </div>
                  </Link>
                ) : (
                  <div className="relative w-full aspect-square mb-6 overflow-hidden rounded-3xl">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <img
                        src={member.img}
                        alt={member.name}
                        className="w-full h-full object-cover object-center transition-all duration-700 ease-in-out"
                      />
                    </motion.div>
                    <motion.a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl text-[#0077b5] shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
                    >
                      <Linkedin size={20} />
                    </motion.a>
                  </div>
                )}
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

      {/* Contact Section */}
      <motion.section
        id="contact"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="py-32 bg-white relative z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-display font-bold mb-6">Let's Grow <br /><span className="text-[hsl(var(--orange-action))]">Together</span></h2>
              <p className="text-xl text-muted-foreground mb-10">
                Ready to transform your business? Send us a message and our team will analyze your current ecosystem.
              </p>

              <div className="bg-[hsl(var(--green-growth))/10] p-8 rounded-3xl border border-[hsl(var(--green-growth))/20] shadow-inner">
                <h3 className="text-2xl font-bold mb-4 font-display text-[hsl(var(--green-growth))]">Join our Newsletter</h3>
                <p className="mb-6 text-sm text-foreground/70">Get weekly insights on bio-mimetic growth strategies.</p>

                <Form {...newsletterForm}>
                  <form onSubmit={newsletterForm.handleSubmit(onNewsletterSubmit)} className="flex gap-2">
                    <FormField
                      control={newsletterForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormControl>
                            <Input placeholder="Enter your email" className="bg-white border-transparent h-12 shadow-sm focus:ring-2 ring-[hsl(var(--green-growth))/20]" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      disabled={newsletterMutation.isPending}
                      className="bg-[hsl(var(--green-growth))] hover:bg-[hsl(var(--green-growth))/90] h-12 px-6 shadow-md hover:shadow-lg transition-all"
                    >
                      {newsletterMutation.isPending ? "Joining..." : "Join"}
                    </Button>
                  </form>
                </Form>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-slate-50 p-8 md:p-10 rounded-3xl shadow-2xl border border-border"
            >
              <Form {...contactForm}>
                <form onSubmit={contactForm.handleSubmit(onContactSubmit)} className="space-y-6">
                  <FormField
                    control={contactForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="Your Name" className="h-14 bg-white rounded-xl text-lg px-6 shadow-sm border-transparent focus:border-primary transition-all" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={contactForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input placeholder="Email Address" className="h-14 bg-white rounded-xl text-lg px-6 shadow-sm border-transparent focus:border-primary transition-all" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={contactForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input placeholder="Phone (Optional)" className="h-14 bg-white rounded-xl text-lg px-6 shadow-sm border-transparent focus:border-primary transition-all" {...field} value={field.value || ''} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={contactForm.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us about your goals..."
                            className="min-h-[150px] bg-white rounded-xl text-lg p-6 resize-none shadow-sm border-transparent focus:border-primary transition-all"
                            {...field}
                            value={field.value || ''}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    disabled={contactMutation.isPending}
                    className="w-full h-14 text-lg rounded-xl bg-[hsl(var(--blue-tech))] hover:bg-[hsl(var(--blue-tech))/90] shadow-lg shadow-blue-500/20 hover:shadow-xl transition-all"
                  >
                    {contactMutation.isPending ? (
                      "Sending..."
                    ) : (
                      <span className="flex items-center gap-2">Send Message <ArrowRight size={20} /></span>
                    )}
                  </Button>
                </form>
              </Form>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <Footer />

      {/* Bottom spacer for footer */}
      <div className="h-32"></div>
    </div>
  );
}
