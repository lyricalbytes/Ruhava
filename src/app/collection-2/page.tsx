"use client";

import { useState, useEffect, useRef, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, User, Star, ShoppingBag, ChevronDown } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

import DesktopHeader from "@/components/DesktopHeader";
import MobileHeader from "@/components/MobileHeader";
import DesktopFooter from "@/components/DesktopFooter";
import MobileFooter from "@/components/MobileFooter";
import ContactWidget from "@/components/ContactWidgetDesktop";
import ContactWidgetMobile from "@/components/ContactWidgetMobile";

import Pounce from "@/components/pounce/Pounce";





// interface AccordionProps {
//   title: string;
//   children: React.ReactNode;
// }

// const AccordionItem = ({ title, children }: AccordionProps) => {
//   const [isOpen, setIsOpen] = useState(false);
//   return (
//     <div className="border-b border-grey/20 mx-5">
//       <button 
//         onClick={() => setIsOpen(!isOpen)}
//         className="w-full flex justify-between items-center py-4 cursor-pointer"
//       >
//         <span className="font-larken tracking-widest text-[13px] uppercase text-charcoal scale-y-85 py-0.5">
//           {title}
//         </span>
//         <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} size={16}/>
//       </button>
//       {isOpen && <div className="pb-6 font-lato text-sm text-grey">{children}</div>}
//     </div>
//   );
// };

// const AccordionItem2 = ({ title, children }: AccordionProps) => {
//   const [isClosed, setIsOpen] = useState(true);
//   return (
//     <div className="border-b border-grey/20 mx-5">
//       <button 
//         onClick={() => setIsOpen(!isClosed)}
//         className="w-full flex justify-between items-center py-4 cursor-pointer"
//       >
//         <span className="font-larken tracking-widest text-[13px] uppercase text-charcoal scale-y-85 py-0.5">
//           {title}
//         </span>
//         <ChevronDown className={`transition-transform duration-300 ${isClosed ? 'rotate-180' : ''}`} size={16}/>
//       </button>
//       {isClosed && <div className="pb-6 font-lato text-sm text-grey">{children}</div>}
//     </div>
//   );
// };

// interface ProductGalleryProps {
//   images: { src: string; alt: string }[];
// }

// function MobileProductGallery({ images }: ProductGalleryProps) {
//   const scrollContainerRef = useRef<HTMLDivElement>(null);
//   const [activeIndex, setActiveIndex] = useState(0);

//   useEffect(() => {
//     const container = scrollContainerRef.current;
//     if (!container) return;

//     const handleScroll = () => {
//       const { scrollLeft, clientWidth } = container;
//       if (clientWidth > 0) {
//         const index = Math.round(scrollLeft / clientWidth);
//         setActiveIndex(index);
//       }
//     };

//     container.addEventListener('scroll', handleScroll, { passive: true });
//     return () => container.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <div className="relative w-full max-w-md mx-auto bg-transparent block lg:hidden">
//       {/* Horizontal Snap Scroll Track */}
//       <div
//         ref={scrollContainerRef}
//         className="flex w-full overflow-x-auto snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
//         style={{ WebkitOverflowScrolling: 'touch' }}
//       >
//         {images.map((image, index) => (
//           <div
//             key={index}
//             className="w-full shrink-0 snap-start snap-always relative aspect-square"
//           >
//             <Image
//               src={image.src}
//               alt={image.alt}
//               fill
//               sizes="(max-width: 768px) 100vw, 450px"
//               priority={index === 0}
//               className="object-cover"
//             />
//           </div>
//         ))}
//       </div>

//       {/* Pagination Dots */}
//       <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 bg-transparent px-3 py-1.5 rounded-full backdrop-blur-sm pointer-events-none">
//         {images.map((_, index) => (
//           <span
//             key={index}
//             className={`h-2 rounded-full transition-all duration-300 ${
//               activeIndex === index ? 'bg-black w-2' : 'bg-white/50 border border-black w-2'
//             }`}
//           />
//         ))}
//       </div>

//       {/* Counter Badge */}
//       <div className="absolute top-4 right-4 bg-black/60 text-white text-xs px-2.5 py-1 rounded-md font-medium pointer-events-none hidden">
//         {activeIndex + 1} / {images.length}
//       </div>
//     </div>
//   );
// }

export default function Collection() {

  

//   const { scrollY, scrollYProgress } = useScroll();
//   const y = useTransform(scrollY, [0, 800], [-14, 120]);
//   const footerOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);
//   const footerScale = useTransform(scrollYProgress, [0.8, 1], [0.95, 1]);

//   const [isOpen, setIsOpen] = useState(false);

//   const productImages = [
//     {
//       src: "/assets/ChatGPT Image Jul 19, 2026 at 05_27_00 PM.webp",
//       alt: "The First Soul - Front View"
//     },
//     {
//       src: "/assets/ChatGPT Image Jul 19, 2026 at 05_36_27 PM.webp",
//       alt: "The First Soul - Angle View"
//     }

    
//   ];

//   useLayoutEffect(() => {
//     if ('scrollRestoration' in history) {
//       history.scrollRestoration = 'manual';
//     }
//     window.scrollTo(0, 0);
//     document.documentElement.scrollTop = 0;
//     document.body.scrollTop = 0;
//   }, []);



  
 

  return (
    <main className="bg-ivory text-charcoal font-lato relative flex flex-col min-h-screen ">
      
      <header className="fixed top-0 left-0 w-full z-100">
      <div className="py-1 bg-charcoal "></div>
      <DesktopHeader />
      <MobileHeader />
      </header>
      

<div className=" z-20 bg-ivory relative shadow-[0_20px_50px_rgba(0,0,0,0.1)] top-20">
    
      <div className="relative w-full max-w-8xl mx-auto aspect-10/16 hidden lg:block -mt-px  md:aspect-13/5 lg:w-full mb-12">
              <Image 
              src="/assets/Hanok-Sunset-Over-Seoul-Cityscape.webp"
              alt="The First Soul"
              fill
              sizes="100vw"
              quality={75}
              className="object-cover " 
              />
              <div className="absolute flex flex-col p-4 inset-0 top-20  text-ivory text-center lg:mr-160 justify-center ">
             
        
        <p className="mt-2 text-[12.5px] scale-y-90 tracking-widest text-charcoal font-lato uppercase">
            {/* La Collection Littéraire */}
            Demi-Fine Jewellery
            </p>
      <h1 className="text-[32px] scale-y-90 font-medium tracking-tight font-larken text-charcoal">
        Seoul Soul
        </h1>

    <Link href='/scent-world'>
      <button className="group relative  border mx-80 my-5  border-charcoal/90 px-6 pt-3 pb-4 text-charcoal hover:border-transparent  cursor-pointer hover:brightness-90 overflow-hidden transition-all duration-700 scale-y-85">
                <span className="relative z-10 text-[12px] lg:text-[12.5px] scale-y-85 tracking-widest font-lato uppercase  transition-colors duration-500 font-medium">
                  Discover
                </span>
                
              </button>
              </Link>

      </div>

      

      
      
            </div>

            <div className="relative w-full max-w-4xl mx-auto aspect-4/5 -top-5 lg:w-full mb-0 lg:hidden block ">
        <Image 
              src="/assets/Golden-Sunset-at-an-East-Asian-Temple.webp"
              alt="The First Soul"
              fill
              sizes="100vw"
              quality={75}
              className="object-cover " 
              />
        
      </div>

      <div className="relative flex flex-col p-4 inset-0  text-charcoal text-center justify-center lg:hidden">
             
        
        <p className="mt-2 text-[12.5px] scale-y-90 tracking-widest text-charcoal-200 font-lato uppercase">
            {/* La Collection Littéraire */}
            Demi-Fine Jewellery
            </p>
      <h1 className="text-[22px] scale-y-90 font-medium tracking-tight font-larken">
        Seoul Soul
        </h1>

    <Link href='/scent-world'>
      <button className="group relative  border mx-10 my-5  border-charcoal/90 px-6 pt-3 pb-4 text-charcoal hover:border-transparent  cursor-pointer hover:brightness-90 overflow-hidden transition-all duration-700 scale-y-85">
                <span className="relative z-10 text-[12px] lg:text-[12.5px] scale-y-85 tracking-widest font-lato uppercase  transition-colors duration-500 font-medium">
                  Discover
                </span>
                
              </button>
              </Link>

      </div>
            
            <section className="relative w-full px-6 lg:px-16 pt-0 lg:pt-0 pb-12 lg:pb-16 flex justify-center">
  <p className="mb-10 max-w-3xl mx-auto text-center font-lato text-[14.5px] leading-relaxed tracking-wide opacity-80 scale-y-90 text-charcoal/85">
   {/* FIRST SOUL. A luminous, electrifying and spellbinding new fragrance, from LA COLLECTION LITTÉRAIRE. A pocket-sized aromatic treasure leaves a coffee-vanilla fragrance trail that is modern and energetic. */}

   Quietly luminous in 18k gold plate with a tarnish-resistant finish, Seoul Soul captures an unhurried grace. Curated earrings and bracelets reflect a soft, architectural poise: refined lines meant to stay bright against the skin. Seoul Soul is shaped as a singular, quiet study in Korean demi-fine craft.
   {/* of the signature RUHAVA perfume. */}
   
  </p>
            </section>

            
{/* PRODUCT GRID */}
<section className="hidden relative z-10 w-full px-5 md:px-10 lg:px-30 pt-0 pb-12 md:pt-0 md:pb-0">

  <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-3 sm:gap-x-6 lg:gap-x-8 gap-y-10">

    {[
        
        {
        name: "quiet chapter",
        type: "Solid Perfume",
        price: "₹ 650",
        image: "/assets/19.png",
        href: "/reserve-solid-3",
         tag: "coming soon",
      },
      {
        name: "first soul",
        type: "Solid Perfume",
        price: "₹ 650",
        image: "/assets/17.png",
        href: "/reserve-solid-2",
        tag: "5 of 6 remaining",
      },
      
      {
        name: "velvet verse",
        type: "Solid Perfume",
        price: "₹ 650",
        image: "/assets/18.png",
        href: "/reserve-solid-4",
        tag: "coming soon",
      },
    ].map((product) => (

      <div key={product.name} className="group min-w-0">

        {/* PRODUCT IMAGE */}
        <a
          href={product.href}
          className="relative block overflow-hidden aspect-4/5 bg-[#F9F8F3]"
        >

            
           {/* PRODUCT TAG */}
<div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center bg-[#E5E3DE] text-[#25231F] px-4 py-1">
  <span className="font-lato text-[9px] tracking-[0.18em] uppercase whitespace-nowrap">
    {product.tag}
  </span>
</div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out "
          />

          {/* HOVER ADD TO BAG BAR */}
          <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-transform duration-100 ease-out">
            <div className="bg-[#25231F] text-[#F9F8F3] text-center py-0.5">
              <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase">
                
              </span>
            </div>
          </div>
        </a>

        {/* PRODUCT DETAILS */}
        {/* PRODUCT DETAILS */}
<div className="pt-4 text-center">

  <h3 className="cursor-pointer font-serif text-[14px] md:text-[14px] text-[#25231F]">
    {product.name}
  </h3>

  <p className="cursor-pointer mt-1 font-lato text-[14px]  tracking-wider scale-y-90 uppercase text-charcoal/85">
    {product.type}
  </p>

  <p className="mt-2 text-[14px] text-[#25231F] scale-y-90">
    {product.price}
  </p>

  <button
    type="button"
    className="cursor-pointer mt-3 scale-y-90 font-bold text-[10px] tracking-[0.18em] uppercase text-[#25231F] border-b border-charcoal/80 pb-1 hover:border-transparent transition-colors duration-300"
    onClick={() => {
      window.location.href = product.href;
    }}
  >
    {/* Add to Bag */}
    {/* Reserve your pot */}
    Acquire
  </button>

</div>

        

      </div>
    ))}

  </div>
</section>

<section className="pb-12 hidden">
<Pounce variant="hero" />
</section>

   
{/* PRODUCT GRID */}
<section className="hidden relative z-10 w-full px-5 md:px-10 lg:px-30 pt-0 pb-12 md:pt-0 md:pb-20">

  <div className=" grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-3 sm:gap-x-6 lg:gap-x-8 gap-y-10">

    {[
        {
        name: "quiet chapter",
        type: "Eau de Toilette Spray",
        price: "₹ 1720",
        image: "/assets/Quiet-Chapter-Cream-Label-Bottle.png",
        href: "/products/quiet-chapter",
         tag: "1 of 2 available",
      },
      {
        name: "first soul",
        type: "Eau de Toilette Spray",
        price: "₹ 1720",
        image: "/assets/First-Soul-Perfume-Bottle-2.png",
        href: "/products/first-soul",
        tag: "Signature Scent",
      },
      
      {
        name: "velvet verse",
        type: "Eau de Toilette Spray",
        price: "₹ 1720",
        image: "/assets/Velvet-Verse-Perfume-Editorial-Shot.png",
        href: "/products/velvet-verse",
        tag: "only 2 poured",
      },
    ].map((product) => (

      <div key={product.name} className="group min-w-0">

        {/* PRODUCT IMAGE */}
        <a
          href={product.href}
          className="relative block overflow-hidden aspect-4/5 bg-[#F9F8F3]"
        >

            
           {/* PRODUCT TAG */}
{/* <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center bg-[#E5E3DE] text-[#25231F] px-4 py-1">
  <span className="font-lato font-bold text-[9px] tracking-[0.18em] uppercase whitespace-nowrap">
    {product.tag}
  </span>
</div> */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out "
          />

          {/* HOVER ADD TO BAG BAR */}
          <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-transform duration-100 ease-out">
            <div className="bg-[#25231F] text-[#F9F8F3] text-center py-0.5">
              <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase">
                
              </span>
            </div>
          </div>
        </a>

        {/* PRODUCT DETAILS */}
        {/* PRODUCT DETAILS */}
<div className="pt-4 text-center">

  <h3 className="cursor-pointer font-serif text-[14px] md:text-[14px] text-[#25231F]">
    {product.name}
  </h3>

  <p className="cursor-pointer mt-1 font-lato text-[14px] mx-2 lg:mx-0 tracking-wider scale-y-90 uppercase text-charcoal/85">
    {product.type}
  </p>

  <p className="mt-2 text-[14px] text-[#25231F] scale-y-90">
    {product.price}
  </p>

  <button
    type="button"
    className="cursor-pointer mt-3 scale-y-90 font-bold text-[10px] tracking-[0.18em] uppercase text-[#25231F] border-b border-charcoal/80 pb-1 hover:border-transparent transition-colors duration-300"
    // onClick={() => {
    //   window.location.href = product.href;
    // }}
  >
    {/* Add to Bag */}
    {/* Request Allocation */}
    Reserve
  </button>

</div>

        

      </div>
    ))}

  </div>
</section>


<section className="hidden w-full bg-[#F9F8F3] px-5 pb-26 md:px-10 lg:px-75 lg:pb-20">
      <div className=" grid max-w-7xl grid-cols-1 items-center gap-0 md:gap-0 lg:grid-cols-2 lg:gap-0">

        {/* IMAGE — top on mobile, right on desktop */}
        <div className="relative order-1 aspect-4/5 lg:w-full w-84 mx-4 lg:mx-0  overflow-hidden bg-[#EAE4D9] lg:order-2 ">
          <Image
            src="/assets/ruhava-solid-product-images-7.png"
            alt="Ruhava Discovery Set luxury perfume gift box"
            fill
            priority={false}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition-transform duration-700"
          />
        </div>

        {/* CONTENT — below image on mobile, left on desktop */}
        <div className="order-2 flex flex-col items-center scale-y-90 text-center lg:order-1 lg:py-10 w-85 ml-2">

          <p className="hidden mb-5 font-lato text-[10px] tracking-[0.3em] uppercase text-[#A9957E]">
            A Little World of Ruhava
          </p>

          <h2 className="max-w-lg font-larken text-2xl mt-4 lgg:mt-0 leading-[1.15] tracking-[-0.02em] text-[#25231F] md:text-5xl lg:text-[32px] mb-4">
            {/* The Discovery */}
            {/* Discovery Set */}
            Discovery Coffret
          </h2>

          <div className="hidden my-7 h-px w-14 bg-[#A9957E]" />

          <p className="max-w-md font-lato text-[14.5px] leading-[1.8] text-[#625B52] ">
            Three fragrances. Three stories waiting to become yours.
            Thoughtfully gathered in a keepsake gift box, wrapped in
            little details and made to be discovered slowly.
            Find the scent that feels like you, or gift someone
            a world of their own.
          </p>

          <Link
            href="/discovery-set"
            className="group mt-5 inline-flex items-center justify-center gap-8 border border-[#25231F] px-5.5 py-4 text-[11.5px] tracking-widest uppercase text-[#25231F] transition-all duration-300 hover:bg-grey/5 hover:border-transparent "
          >
            {/* <span>Discover the Set</span> */}
            {/* <span>Shop Now</span> */}
            <span>Explore</span>
            <span className="text-base transition-transform duration-300 group-hover:translate-x-1 hidden">
              →
            </span>
          </Link>

        </div>
      </div>
    </section>

       
{/* PRODUCT GRID */}
<section className="hidden relative z-10 w-full px-5 md:px-10 lg:px-30 pt-0 pb-12 md:pt-0 md:pb-40 ">

  <div className=" grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-3 sm:gap-x-6 lg:gap-x-8 gap-y-10">

    {[
        {
        name: "quiet chapter",
        type: "Eau de Toilette Spray",
        price: "₹ 410",
        image: "/assets/Golden-Ruhava-Perfume-Bottle.png",
        href: "/products/quiet-chapter",
         tag: "1 of 2 available",
      },
      {
        name: "first soul",
        type: "Eau de Toilette Spray",
        price: "₹ 410",
        image: "/assets/RUHAVA-First-Soul-Perfume-Bottle-2.png",
        href: "/products/first-soul",
        tag: "Signature Scent",
      },
      
      {
        name: "velvet verse",
        type: "Eau de Toilette Spray",
        price: "₹ 410",
        image: "/assets/Velvet-verse-Perfume-Bottle.png",
        href: "/products/velvet-verse",
        tag: "only 2 poured",
      },
    ].map((product) => (

      <div key={product.name} className="group min-w-0">

        {/* PRODUCT IMAGE */}
        <a
          href={product.href}
          className="relative block overflow-hidden aspect-4/5 bg-[#F9F8F3]"
        >

            
           {/* PRODUCT TAG */}
{/* <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center bg-[#E5E3DE] text-[#25231F] px-4 py-1">
  <span className="font-lato font-bold text-[9px] tracking-[0.18em] uppercase whitespace-nowrap">
    {product.tag}
  </span>
</div> */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out "
          />

          {/* HOVER ADD TO BAG BAR */}
          <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-transform duration-100 ease-out">
            <div className="bg-[#25231F] text-[#F9F8F3] text-center py-0.5">
              <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase">
                
              </span>
            </div>
          </div>
        </a>

        {/* PRODUCT DETAILS */}
        {/* PRODUCT DETAILS */}
<div className="pt-4 text-center">

  <h3 className="cursor-pointer font-serif text-[14px] md:text-[14px] text-[#25231F]">
    {product.name}
  </h3>

  <p className="cursor-pointer mt-1 font-lato text-[14px] mx-2 lg:mx-0 tracking-wider scale-y-90 uppercase text-charcoal/85">
    {product.type}
  </p>

  <p className="mt-2 text-[14px] text-[#25231F] scale-y-90">
    {product.price}
  </p>

  <button
    type="button"
    className="cursor-pointer mt-3 scale-y-90 font-bold text-[10px] tracking-[0.18em] uppercase text-[#25231F] border-b border-charcoal/80 pb-1 hover:border-transparent transition-colors duration-300"
    // onClick={() => {
    //   window.location.href = product.href;
    // }}
  >
    {/* Add to Bag */}
    Reserve
  </button>

</div>

        

      </div>
    ))}

  </div>
</section>

<section className="hidden w-full bg-[#F9F8F3] px-5 pb-26 md:px-10 lg:px-75 lg:pb-20">
      <div className=" grid max-w-7xl grid-cols-1 items-center gap-0 md:gap-0 lg:grid-cols-2 lg:gap-0">

        {/* IMAGE — top on mobile, right on desktop */}
        <div className="relative order-1 aspect-4/5 lg:w-full w-84 mx-4 lg:mx-0  overflow-hidden bg-[#EAE4D9] lg:order-1 ">
          <Image
            src="/assets/Laser-Engraved-UH-Silver-Compact.png"
            alt="Ruhava Discovery Set luxury perfume gift box"
            fill
            priority={false}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition-transform duration-700"
          />
        </div>

        {/* CONTENT — below image on mobile, left on desktop */}
        <div className="order-2 flex flex-col items-center scale-y-90 text-center lg:order-1 lg:py-10 w-85 lg:ml-15">

          <p className="hidden mb-5 font-lato text-[10px] tracking-[0.3em] uppercase text-[#A9957E]">
            A Little World of Ruhava
          </p>

          <h2 className="max-w-lg font-larken text-2xl mt-4 lgg:mt-0 leading-[1.15] tracking-[-0.02em] text-[#25231F] md:text-5xl lg:text-[32px] mb-4">
            {/* The Discovery */}
            {/* Discovery Set */}
            Objet d'art
          </h2>

          <div className="hidden my-7 h-px w-14 bg-[#A9957E]" />

          <p className="max-w-md font-lato text-[14.5px] leading-[1.8] text-[#625B52] ">
            A cool whisper of brushed silver, etched with a quiet signature. Weighted in the palm, drawn together by unseen gravity. Within its sculptural stillness lives an intimate ritual—endlessly renewed, softly lingering on the skin like an unspoken memory.
          </p>

          <Link
            href="/compact-1"
            className="group mt-5 inline-flex items-center justify-center gap-8 border border-[#25231F] px-5.5 py-4 text-[11.5px] tracking-widest uppercase text-[#25231F] transition-all duration-300 hover:bg-grey/5 hover:border-transparent "
          >
            {/* <span>Discover the Set</span> */}
            {/* <span>Shop Now</span> */}
            <span>Explore</span>
            <span className="text-base transition-transform duration-300 group-hover:translate-x-1 hidden">
              →
            </span>
          </Link>

        </div>
      </div>
    </section>

           
{/* PRODUCT GRID */}
<section className="hidden relative z-10 w-full px-5 md:px-10 lg:px-30 pt-0 pb-12 md:pt-0 md:pb-40 ">

  <div className=" grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-3 sm:gap-x-6 lg:gap-x-8 gap-y-10">

    {[
        {
        name: "quiet chapter",
        type: "Solid Perfume Refill",
        price: "₹ 620",
        image: "/assets/Minimal-Ruhava-Solid-Perfume-Tin.png",
        href: "/products/quiet-chapter",
         tag: "1 of 2 available",
      },
      {
        name: "first soul",
        type: "Solid Perfume Refill",
        price: "₹ 620",
        image: "/assets/RUHAVA-First-Soul-Tin-Lid.png",
        href: "/products/first-soul",
        tag: "Signature Scent",
      },
      
      {
        name: "velvet verse",
        type: "Solid Perfume Refill",
        price: "₹ 620",
        image: "/assets/Minimalist-Ruhava-Velvet-Verse-Perfume-Tin.png",
        href: "/products/velvet-verse",
        tag: "only 2 poured",
      },
    ].map((product) => (

      <div key={product.name} className="group min-w-0">

        {/* PRODUCT IMAGE */}
        <a
          href={product.href}
          className="relative block overflow-hidden aspect-4/5 bg-[#F9F8F3]"
        >

            
           {/* PRODUCT TAG */}
{/* <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center bg-[#E5E3DE] text-[#25231F] px-4 py-1">
  <span className="font-lato font-bold text-[9px] tracking-[0.18em] uppercase whitespace-nowrap">
    {product.tag}
  </span>
</div> */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out "
          />

          {/* HOVER ADD TO BAG BAR */}
          <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-transform duration-100 ease-out">
            <div className="bg-[#25231F] text-[#F9F8F3] text-center py-0.5">
              <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase">
                
              </span>
            </div>
          </div>
        </a>

        {/* PRODUCT DETAILS */}
        {/* PRODUCT DETAILS */}
<div className="pt-4 text-center">

  <h3 className="cursor-pointer font-serif text-[14px] md:text-[14px] text-[#25231F]">
    {product.name}
  </h3>

  <p className="cursor-pointer mt-1 font-lato text-[14px] mx-2 lg:mx-0 tracking-wider scale-y-90 uppercase text-charcoal/85">
    {product.type}
  </p>

  <p className="mt-2 text-[14px] text-[#25231F] scale-y-90">
    {product.price}
  </p>

  <button
    type="button"
    className="cursor-pointer mt-3 scale-y-90 font-bold text-[10px] tracking-[0.18em] uppercase text-[#25231F] border-b border-charcoal/80 pb-1 hover:border-transparent transition-colors duration-300"
    // onClick={() => {
    //   window.location.href = product.href;
    // }}
  >
    {/* Add to Bag */}
    Coming Soon
  </button>

</div>

        

      </div>
    ))}

  </div>
</section>


            </div>



      

      <ContactWidget />
      <ContactWidgetMobile />

     
      {/* </AnimatePresence> */}

      <div className="z-100 block md:hidden">
        <MobileFooter />
      </div>

      <footer className="sticky bottom-0 left-0 w-full z-10 hidden md:block">
        <DesktopFooter />
      </footer>
    </main>
  ); 
}

