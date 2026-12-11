import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowRight, ShieldCheck, Stethoscope, Clock, HeartHandshake } from 'lucide-react';
import { HERO_IMAGE } from '../data/clinicData';
import {
  BoneIllustration,
  PawPrintPattern,
  ToyBallIllustration,
  WaveDivider,
} from './ClinicIllustrations';
import { ClinicImage } from './ClinicImage';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onOpenPortal: () => void;
}

function AnimatedStat({
  target,
  suffix,
  label,
}: {
  target: number;
  suffix: string;
  label: string;
}) {
  const [count, setCount] = useState(target);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }
    let start = 0;
    const duration = 900;
    const stepTime = 24;
    const totalSteps = Math.max(1, Math.floor(duration / stepTime));
    const increment = target / totalSteps;
    const timer = window.setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        window.clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);
    return () => window.clearInterval(timer);
  }, [target]);

  return (
    <div className="px-5 py-4 flex flex-col">
      <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#193B50] tabular-nums">
        {count.toLocaleString()}
        <span className="text-[#087F8C]">{suffix}</span>
      </span>
      <span className="text-sm text-[#193B50]/75 mt-1">{label}</span>
    </div>
  );
}

export function HeroSection({ onOpenBooking, onOpenPortal }: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-[#FFF9EF] pt-8 sm:pt-12 lg:pt-16">
      {/* Organic Background Shapes */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#E8F5EF] opacity-80 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-20 right-[-80px] w-[380px] h-[380px] rounded-full bg-[#FFE5D6]/85 blur-2xl"
        aria-hidden="true"
      />

      {/* Subtle Floating Pet Graphics */}
      <div className="pointer-events-none absolute top-12 left-[6%] text-[#64B66B]/25 rotate-[-14deg]" aria-hidden="true">
        <PawPrintPattern className="w-10 h-10" />
      </div>
      <div className="pointer-events-none absolute bottom-32 left-[42%] text-[#FFC857]/45 rotate-[18deg] hidden lg:block" aria-hidden="true">
        <PawPrintPattern className="w-8 h-8" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6"
          >
            <p className="text-sm font-medium text-[#087F8C] mb-3 tracking-wide">
              AAHA-Accredited Animal Hospital · Fear-Free Certified Care
            </p>

            <h1 className="font-display font-extrabold text-[clamp(2.25rem,4.1vw,3.65rem)] leading-[1.1] tracking-tight text-[#193B50] max-w-xl">
              Because Every Pet Deserves a{' '}
              <span className="relative inline-block text-[#087F8C]">
                Healthy &amp; Happy
                <svg
                  viewBox="0 0 260 14"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10C65 3 175 2 257 9"
                    stroke="#FFC857"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              Life!
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#193B50]/80 leading-relaxed max-w-xl">
              Compassionate veterinary care, expert guidance, and complete wellness solutions for your
              beloved pets.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#087F8C] hover:bg-[#066974] text-white font-display font-semibold text-base shadow-md shadow-[#087F8C]/20 transition-all duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F8C]"
              >
                <Calendar className="w-4 h-4" />
                Book an Appointment
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#FFC857] hover:bg-[#f5bc44] text-[#193B50] font-display font-semibold text-base transition-all duration-150 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#193B50]"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Quiet Trust Row & Patient Portal Shortcut */}
            <div className="mt-8 pt-6 border-t border-[#193B50]/10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#193B50]/80">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#64B66B]" />
                Separate Dog &amp; Cat Wings
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#087F8C]" />
                Same-Day Urgent Visits
              </span>
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex items-center gap-1.5 font-semibold text-[#087F8C] hover:underline underline-offset-4 cursor-pointer"
              >
                Access Patient Portal
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Right Photographic Composition Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center"
          >
            <div className="relative w-full h-full min-h-[340px] sm:min-h-[420px]">
              {/* Organic Masked Hero Frame */}
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden border-4 border-white shadow-xl bg-[#E8F5EF]">
                <ClinicImage
                  src={HERO_IMAGE}
                  alt="Smiling CloverPaws veterinarian examining a happy golden retriever and calm ginger tabby cat in a sunlit clinic room"
                  className="w-full h-full object-cover aspect-[16/10] lg:aspect-auto lg:h-full"
                  fallbackTitle="Compassionate Care for Dogs & Cats"
                  fallbackIconId="consultation"
                />
              </div>

              {/* Creative Floating Illustrations around frame */}
              <div
                className="hidden sm:block absolute -top-5 -right-4 bg-white p-2.5 rounded-2xl shadow-md border border-[#193B50]/10 rotate-6"
                aria-hidden="true"
              >
                <ToyBallIllustration className="w-10 h-10" />
              </div>

              <div
                className="hidden sm:block absolute -bottom-4 -left-5 bg-white px-3 py-2 rounded-2xl shadow-md border border-[#193B50]/10 -rotate-6"
                aria-hidden="true"
              >
                <BoneIllustration className="w-14 h-7" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Clinic Proof Strip Below Hero */}
        <div className="mt-10 sm:mt-14 bg-white rounded-3xl border border-[#193B50]/10 shadow-sm grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#193B50]/10">
          <AnimatedStat target={14500} suffix="+" label="Happy Pets Treated Since 2012" />
          <AnimatedStat target={18} suffix="+" label="Years Combined Vet Leadership" />
          <div className="px-5 py-4 flex flex-col">
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#193B50] tabular-nums inline-flex items-center gap-2">
              4.9<span className="text-[#FFC857]">★</span>
            </span>
            <span className="text-sm text-[#193B50]/75 mt-1">1,240+ Verified Pet Parent Reviews</span>
          </div>
          <div className="px-5 py-4 flex flex-col">
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#087F8C] inline-flex items-center gap-2">
              <Stethoscope className="w-6 h-6 text-[#64B66B]" />
              24/7
            </span>
            <span className="text-sm text-[#193B50]/75 mt-1 inline-flex items-center gap-1.5">
              <HeartHandshake className="w-3.5 h-3.5 text-[#64B66B]" />
              On-Call Urgent Pet Triage
            </span>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <WaveDivider fillColor="#FFFFFF" />
      </div>
    </section>
  );
}
