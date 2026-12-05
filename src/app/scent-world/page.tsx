"use client";
import DesktopHeader from "@/components/DesktopHeader";
import MobileHeader from "@/components/MobileHeader";
import DesktopFooter from "@/components/DesktopFooter";
import MobileFooter from "@/components/MobileFooter";
import ContactWidget from "@/components/ContactWidgetDesktop";
import Image from "next/image";
import { Span } from "next/dist/trace";
import { Search, User, Star, ShoppingBag, Handbag} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import ContactWidgetMobile from "@/components/ContactWidgetMobile";
import Lenis from 'lenis';
import { useLayoutEffect } from "react"; // Add this import
import Link from "next/link";





export default function Creation() {

const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const item = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

const { scrollY } = useScroll();
const { scrollYProgress } = useScroll(); // Use progress for the footer fade
const y = useTransform(scrollY, [0, 800], [-14, 120]); // Moves image down as you scroll
const footerOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);
const footerScale = useTransform(scrollYProgress, [0.8, 1], [0.95, 1]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isOpen, setIsOpen] = useState(false);

  
  



// Inside your Reserve component in reserve.tsx

useLayoutEffect(() => {
  // 1. Force the browser to stop trying to restore scroll position
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  // 2. Instant reset before the page paints
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}, []);

// useEffect(() => {
//   const lenis = new Lenis({
//     duration: 1.2,
//     easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
//     smoothWheel: true,
//   });

//   // 3. THE RESET: Force Lenis to the top on every mount
//   // We wrap this in a frame request to ensure the DOM is ready
//   requestAnimationFrame(() => {
//     lenis.scrollTo(0, { immediate: true });
//   });

//   const raf = (time: number) => {
//     lenis.raf(time);
//     requestAnimationFrame(raf);
//   };
//   requestAnimationFrame(raf);

//   return () => {
//     lenis.destroy();
//     // Optional: Re-enable auto restoration when leaving
//     if ('scrollRestoration' in history) {
//       history.scrollRestoration = 'auto';
//     }
//   };
// }, []);

  return (
    <main className="bg-ivory text-charcoal font-lato relative  flex flex-col">
      <DesktopHeader />
      <MobileHeader />
  
    <div className="bg-ivory z-20 relative">
    

    {/* SCENT WORLD — FIRST SOUL */}
    <section
      id="scent-world"
      className="relative bg-pastel px-0 pb-15 sm:px-8 sm:py-28 lg:px-0 lg:py-0 "
    >
      <div className="mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-12 sm:gap-16 lg:grid-cols-[1.21fr_1fr] lg:gap-24 xl:gap-32 pb-10 lg:pb-0">
    
        {/* IMAGE */}
        <div className="order-1 mx-auto w-full max-w-[720px] lg:mx-0">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/assets/Golden-Hour Terrace Retreat.webp"
              alt="A warm golden-hour scene evoking the feeling of First Soul"
              fill
              sizes="
                (min-width: 1280px) 43vw,
                (min-width: 1024px) 47vw,
                92vw
              "
              className="object-cover"
            />
          </div>
        </div>
    
        {/* COPY */}
        <div className="order-2 max-w-[500px] lg:pl-2 px-5 lg:px-0 lg:ml-15 pb-50">
    
          <p className="hidden font-lato text-[9px] uppercase tracking-[0.28em] text-[#777168]">
            First Soul
          </p>
    
          <h2
            className="
              mt-5
              max-w-[460px]
              
              
              scale-y-90 font-larken text-[1.45rem] leading-[1.1] tracking-[-0.02em] text-[#25231F] sm:text-[1.62rem]
            "
          >
            Bright at first.
            <br />
            Warm at heart.
            <br />
            Unforgettable in memory.
          </h2>
    
          <div className="hidden my-7 h-px w-10 bg-[#25231F]/20 sm:my-8" />
    
          <p
            className="
              max-w-[430px]
              
              mt-7
              scale-y-90
      font-lato
      text-[0.81rem]
      leading-[1.55]
      sm:text-[1.2rem]
      lg:text-[1rem]
                  text-[#777168]
                  lg:mr-38
                  mr-20
            "
          >
            {/* A luminous fragrance that lingers close, revealing something deeper
            with time. */}
            Bold and confident, the unexpected coffee-vanilla fragrance trail of the FIRST 
        SOUL blends the intoxicating notes of Jasmine with a Gourmand heart of black coffee. 
          </p>
    
          <div className="mt-8 sm:mt-10">
            <a
              href="/reserve-solid-2"
              className="
                inline-flex
                items-center
                font-lato
                text-[0.58rem]
                font-bold
                uppercase
                tracking-[0.18em]
                text-[#25231F]
                underline
                decoration-[#25231F]/30
                underline-offset-[6px]
                transition-colors
                duration-300
                hover:decoration-[#25231F]
              "
            >
              Discover First Soul
              <span className="hidden ml-3 text-[0.8rem]">→</span>
            </a>
          </div>
    
        </div>
      </div>
    </section>

    

    

    </div>


      <ContactWidget />
      <ContactWidgetMobile />
  
  
     

     <div className="z-100 block md:hidden">
                 <MobileFooter />
               </div>

      <footer className="sticky bottom-0 left-0 w-full z-10">
  <DesktopFooter />
  
</footer>

    </main>
  );
}
