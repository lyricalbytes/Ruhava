"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Link from 'next/link';
import Lenis from 'lenis';

import DesktopHeader from "@/components/DesktopHeader";
import MobileHeader from "@/components/MobileHeader";
import DesktopFooter from "@/components/DesktopFooter";
import MobileFooter from "@/components/MobileFooter";
import ContactWidget from "@/components/ContactWidgetDesktop";
import ContactWidgetMobile from "@/components/ContactWidgetMobile";
import Pounce from "@/components/pounce/Pounce";
import { div } from "framer-motion/client";

import BestSellers from "@/components/BestSellers";
import StoreStatusPlaque from "@/components/StoreStatusPlaque";
import AnnouncementBar from "@/components/AnnouncementBar";
import FirstSoulLayeringBalm from "@/components/HeroProduct";
import MadeSlowly from "@/components/MadeSlowly";
import { Festive } from "next/font/google";
import FestiveEdit from "@/components/festiveedit";
import FinalCTA from "@/components/FinalCTA";
import RuhavaGazette from "@/components/Gazette";




/** 
 * 1. LUXURY PRE-LOADER
 * Building the "Ritual" of entry.
 */
const LuxuryLoader = () => (
  <motion.div 
    initial={{ opacity: 1 }}
    animate={{ opacity: 0 }}
    transition={{ duration: 1.5, delay: 2.5, ease: [0.19, 1, 0.22, 1] }}
    className="fixed inset-0 z-200 bg-charcoal flex flex-col items-center justify-center pointer-events-none"
  >
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="text-ivory font-larken text-3xl tracking-[0.6em] mb-4"
    >
      RUHAVA
    </motion.div>
    <div className="w-12 h-px bg-ivory/20 overflow-hidden">
      <motion.div 
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="w-full h-full bg-ivory"
      />
    </div>
  </motion.div>
);

/**
 * 2. EDITORIAL PARALLAX SECTION
 * High-definition imagery with architectural text reveals.
 */
interface ParallaxSectionProps {
  image: string;
  subtitle: string;
  title: React.ReactNode;
  cta: string;
  href: string;
  scroll?: boolean; // Add this optional prop
}

const ParallaxSection = ({ image, subtitle, title, cta, href,scroll = true }: ParallaxSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.1]);

const { scrollY } = useScroll();
const footerOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);
const footerScale = useTransform(scrollYProgress, [0.8, 1], [0.95, 1]);

  return (
    <div ref={sectionRef} className="relative z-20 -mt-px bg-charcoal h-[78vh] w-full overflow-hidden border-ivory/5">
      <Link href={href} scroll={scroll} passHref>
        <section className="relative h-full w-full flex items-center justify-center cursor-pointer overflow-hidden px-8">
          
          <motion.div
            style={{ 
              backgroundImage: `url(${image})`,
              y: y,
              scale: scale,
            }}
            className="absolute inset-0 bg-center bg-cover bg-no-repeat will-change-transform"
          />
          
          <div className="absolute inset-0 bg-black/20 z-0" />

          <div className="relative z-10 flex flex-col items-center w-full px-8 mt-90 lg:mt-90 text-center max-w-5xl">
            <motion.span 
              //  initial={{ opacity: 0, y: 10 }}
              //  whileInView={{ opacity: 0.8, y: 0 }}
              //  transition={{ duration: 1.2 }}
              //  viewport={{ once: true }}
               className="text-[12px] lg:text-[12.5px] md:text-[11.5px] text-ivory mb-2 font-normal uppercase tracking-[0.2em] font-lato scale-y-85"
            >
              {subtitle}
            </motion.span>
            
            <motion.h2 
              //  initial={{ opacity: 0, y: 30 }}
              //  whileInView={{ opacity: 1, y: 0 }}
              //  transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
              //  viewport={{ once: true }}
                className="text-[26px] lg:text-[32px] scale-y-90  font-larken tracking-tight font-normal  text-ivory mb-5 leading-[1.1]"
              // className="text-[22px] lg:text-[28px] scale-y-85 tracking-widest font-larken uppercase font-medium  text-ivory mb-5 leading-[1.1]"
            >
              {title}
            </motion.h2>

            <motion.div
              // initial={{ opacity: 0 }}
              // whileInView={{ opacity: 1 }}
              // transition={{ duration: 1, delay: 0.5 }}
              // viewport={{ once: true }}
            >
              <button className="group relative border border-ivory/30 px-6 pt-3 pb-4 text-charcoal bg-ivory cursor-pointer hover:brightness-90 overflow-hidden transition-all duration-700 scale-y-85">
                <span className="relative z-10 text-[12px] lg:text-[12.5px] scale-y-85 tracking-widest font-lato uppercase group-hover:text-charcoal transition-colors duration-500 font-medium">
                  {cta}
                </span>
                
              </button>
            </motion.div>
          </div>
        </section>
      </Link>
    </div>
  );
};

export default function Home() {
  const [loading, setLoading] = useState(true);
  const mainContentRef = useRef<HTMLDivElement>(null);

  // 3. FOOTER REVEAL LOGIC
  const { scrollYProgress: footerScrollProgress } = useScroll({
    target: mainContentRef,
    offset: ["end end", "end start"]
  });

  const footerOpacity = useTransform(footerScrollProgress, [0.2, 1], [0, 1]);
  const footerBlur = useTransform(footerScrollProgress, [0.2, 1], ["10px", "0px"]);

  // useEffect(() => {
  //   const lenis = new Lenis({
  //     duration: 1.8,
  //     easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  //     smoothWheel: true,
  //   });

  //   function raf(time: number) {
  //     lenis.raf(time);
  //     requestAnimationFrame(raf);
  //   }

  //   requestAnimationFrame(raf);
    
  //   const timer = setTimeout(() => setLoading(false), 3500);
  //   return () => {
  //     lenis.destroy();
  //     clearTimeout(timer);
  //   };
  // }, []);

  return (
    <main className="bg-charcoal font-lato min-h-screen flex flex-col selection:bg-ivory selection:text-charcoal overflow-x-hidden relative">
      

     {/* Cinematic Noise Layer */}
<div 
  className="fixed inset-0 z-95 pointer-events-none opacity-[0.03] mix-blend-soft-light" 
  style={{ 
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` 
  }}
/>





      
      {/* 4. HEADER: Lower Z than Widgets */}
      <header className="fixed top-0 left-0 w-full z-100">
        <div className="py-1 bg-charcoal"></div>
        {/* <AnnouncementBar /> */}
        <DesktopHeader />
        <MobileHeader />
      </header>


      

      {/* 6. SCROLLING CONTENT: Slides up over the Footer */}
      <div ref={mainContentRef} className="text-ivory top-6 bg-charcoal flex flex-col relative z-30  shadow-[0_50px_100px_rgba(0,0,0,0.5)] pt-8 lg:pt-18">
        

        
        
        

        <ParallaxSection 
          // image="/assets/s1new.webp"
          // image="/assets/concrete2new.png"
          // image="/assets/navratri-campaign.webp"
          // image="/assets/Celebrations.webp"
          // image="/assets/Quiet-Chapter-Solid-Perfume-Still-Life.png"
          image="/assets/Designer-5-2.webp"
          // subtitle="The First Soul"
          // subtitle="LA COLLECTION LITTÉRAIRE"
          subtitle="FRAGRANCE"
          // subtitle="LITTÉRAIRE"
          // title={<>Wearable Poetry. Carry your Universe <br className="hidden lg:hidden" /> in your pocket.</>}
          // title={<>Carry your Universe <br className="hidden lg:hidden" /> in your pocket.</>}
          title={<>Wear the poetry <br className="hidden lg:hidden" /> you cannot speak.</>}
          cta="Discover"
          href="/collection"
          // href="/reserve-bundle"
          // href="/reserve-solid"
        />

        <ParallaxSection 
          image="/assets/website-banner-image-november.webp"
          // subtitle="The House"
          subtitle="DISCOVERY COFFRET"
          title={<>Bottled memories for <br className="hidden lg:hidden" /> your favourite people.</>}
          cta="Customise"
          href="/discovery-set"
        />

        <ParallaxSection 
          image="/assets/Dreamy-Café-Moments.webp"
          // subtitle="The House"
          subtitle="DEMI-FINE JEWELLERY"
          title={<>Carry delicate petals <br className="hidden lg:hidden" /> through still hours.</>}
          cta="Adorn"
          href="/collection-2"
        />

        <ParallaxSection 
          image="/assets/misty-ranch-morning-hoodie-2.webp"
          // subtitle="The House"
          subtitle="FASHION"
          title={<>Wrap yourself in <br className="hidden lg:hidden" /> unspoken, heavy grace.</>}
          cta="Inhabit"
          href="/"
        />

        
        
 
          
         {/* <Pounce variant="hero"  /> */}
         

          
         {/* <BestSellers /> */}
         

         <FirstSoulLayeringBalm />

         <MadeSlowly />

         <FestiveEdit />

        <RuhavaGazette />
         

        {/* <ParallaxSection 
          
          image="/assets/concrete2.webp"
          
          subtitle="LA COLLECTION LITTÉRAIRE"
          
          title={<>Born from memory. <br className="hidden lg:hidden" /> Made for beginnings.</>}
          cta="Discover"
          href="/the-creation"
          
        /> */}

        <ParallaxSection 
          image="/assets/s2new.webp"
          // subtitle="The House"
          subtitle="The Maison"
          title={<>A House of Scent <br className="hidden lg:hidden" /> and Memory</>}
          cta="Explore"
          href="/the-house"
        />

        

        

        <ParallaxSection 
          image="/assets/s3new.webp"
          subtitle="The Founder"
          title={<>One Soul, <br className="hidden lg:hidden" /> Many Stories.</>}
          cta="Read"
          href="/the-founder"
        />

        <ParallaxSection 
          image="/assets/s4new.webp"
          subtitle="The Archive"
          title={<>For the first <br className="hidden lg:hidden" /> Fifty Souls</>}
          // cta="Claim"
          cta="View"
          href="/reserve"
        />

        <FinalCTA />

        


        {/* <ParallaxSection 
          image="/assets/p2.jpeg"
          subtitle= "The Founder"
          title={<>Where memory becomes scent. <br className="hidden lg:block" /> </>}
          cta="See More"
          href="/journal"
        />

        <ParallaxSection 
          image="/assets/s2.jpeg"
          subtitle="The Reserve"
          title="A Legacy in Fifty Flacons."
          cta="Acquire"
          href="/reserve"
          scroll={false} 
        /> */}
        
      </div>

      {/* 5. HIGHEST LAYER: Contact Widgets */}
      
        <div className="z-110 relative lg:mb-[80vh]">
        <ContactWidget />
        <ContactWidgetMobile />
        </div>

      

         <div className=""></div>

         <div className="z-100 block md:hidden">
            <MobileFooter />
          </div>
      

      {/* 7. THE SECRET: Footer pins to the bottom with a lower z-index */}
      <footer className="fixed bottom-0 left-0 w-full z-10 h-[60vh] lg:h-[80vh] flex flex-col justify-end bg-charcoal">
        {/* We use the motion div to apply the blur/fade effect as it's revealed */}
        <motion.div 
        style={{ 
          opacity: footerOpacity, 
          filter: `blur(${footerBlur})` 
        }}
      >
        <DesktopFooter />

        
        
      </motion.div>
      </footer>

      <StoreStatusPlaque />
    </main>
  );
}