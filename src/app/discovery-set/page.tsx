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


interface AccordionProps {
  title: string;
  children: React.ReactNode;
}

const AccordionItem = ({ title, children }: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-grey/20 mx-5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-4 cursor-pointer"
      >
        <span className="font-larken tracking-widest text-[13px] uppercase text-charcoal scale-y-85 py-0.5">
          {title}
        </span>
        <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} size={16}/>
      </button>
      {isOpen && <div className="pb-6 font-lato text-sm text-grey">{children}</div>}
    </div>
  );
};

const AccordionItem2 = ({ title, children }: AccordionProps) => {
  const [isClosed, setIsOpen] = useState(true);
  return (
    <div className="border-b border-grey/20 mx-5">
      <button 
        onClick={() => setIsOpen(!isClosed)}
        className="w-full flex justify-between items-center py-4 cursor-pointer"
      >
        <span className="font-larken tracking-widest text-[13px] uppercase text-charcoal scale-y-85 py-0.5">
          {title}
        </span>
        <ChevronDown className={`transition-transform duration-300 ${isClosed ? 'rotate-180' : ''}`} size={16}/>
      </button>
      {isClosed && <div className="pb-6 font-lato text-sm text-grey">{children}</div>}
    </div>
  );
};

interface ProductGalleryProps {
  images: { src: string; alt: string }[];
}

function MobileProductGallery({ images }: ProductGalleryProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollLeft, clientWidth } = container;
      if (clientWidth > 0) {
        const index = Math.round(scrollLeft / clientWidth);
        setActiveIndex(index);
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  

  return (
    <div className="relative w-full max-w-md mx-auto bg-transparent block lg:hidden">
      {/* Horizontal Snap Scroll Track */}
      <div
        ref={scrollContainerRef}
        className="flex w-full overflow-x-auto snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className="w-full shrink-0 snap-start snap-always relative aspect-square"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 450px"
              priority={index === 0}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 bg-transparent px-3 py-1.5 rounded-full backdrop-blur-sm pointer-events-none">
        {images.map((_, index) => (
          <span
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === index ? 'bg-black w-2' : 'bg-white/50 border border-black w-2'
            }`}
          />
        ))}
      </div>

      {/* Counter Badge */}
      <div className="absolute top-4 right-4 bg-black/60 text-white text-xs px-2.5 py-1 rounded-md font-medium pointer-events-none hidden">
        {activeIndex + 1} / {images.length}
      </div>
    </div>
  );
}

export default function Reserve() {
  const { scrollY, scrollYProgress } = useScroll();
  const y = useTransform(scrollY, [0, 800], [-14, 120]);
  const footerOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);
  const footerScale = useTransform(scrollYProgress, [0.8, 1], [0.95, 1]);

  const [isOpen, setIsOpen] = useState(false);

  const productImages = [
    // {
    //   src: "/assets/ChatGPT Image Jul 19, 2026 at 05_27_00 PM.webp",
    //   alt: "The First Soul - Front View"
    // },
    {
      src: "/assets/Elegant-Burgundy-Discovery-Coffret-Packaging.webp",
      alt: "The First Soul - Front View"
    },
    // {
    //   src: "/assets/ChatGPT Image Jul 19, 2026 at 05_36_27 PM.webp",
    //   alt: "The First Soul - Angle View"
    // },
    {
      src: "/assets/discovery-set-img-3.webp",
      alt: "The First Soul - Angle View"
    },
    // {
    //   src: "/assets/fs-product-img-4.png",
    //   alt: "The First Soul - Angle View"
    // },
  ];

  useLayoutEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);


  

 

  return (
    <main className="bg-ivory text-charcoal font-lato relative flex flex-col min-h-screen">
      <DesktopHeader />
      <MobileHeader />

      <div className="z-20 bg-ivory relative shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
        <div id="top" className=" md:px-20 lg:px-32 flex flex-col md:flex-row items-start gap-10 mb-16 lg:my-0">
          
          {/* Desktop Stacked Images */}
          <div className="hidden lg:flex lg:flex-col gap-6 lg:pt-30 lg:pb-15 w-full max-w-md mx-auto">
            {productImages.map((img, i) => (
              <Image
                key={i}
                src={img.src}
                width={500}
                height={500}
                alt={img.alt}
                priority={i === 0}
                className="w-full max-w-md mx-auto object-cover pb-24"
              />
            ))}
          </div>

          {/* Mobile Swipe Carousel */}
          <MobileProductGallery images={productImages} />

          {/* Sticky Product Details Sidebar */}
          <div className="w-full max-w-md mx-auto lg:px-7 lg:py-32 lg:sticky lg:top-24 h-fit px-6">
            <div className="lg:text-left text-center">
              <h1 className="font-larken  text-[25px] text-charcoal scale-y-90">
                {/* Bespoke Discovery Coffret */}
                Discovery Coffret
              </h1>
              <hr className="mt-0.5 border-none h-1 bg-charcoal" />
              
              <p className="mt-3 font-thin font-lato text-[14.5px] opacity-90">
                {/* CONCRETE DE PARFUM */}
                EAU DE TOILETTE
              </p>
              <a href="#info">
              <button className="text-sm mt-0.5 font-thin font-lato underline underline-offset-5 cursor-pointer" id="scrl-btn">
                More details
              </button>
              </a>
              <p className="text-[14.5px] text-grey mt-3">
                Curated Exclusively for You.
              </p>
            </div>

            <div className="flex justify-between items-center mt-5">
              <p className="scale-y-90 font-semibold font-lato tracking-wide">
                ₹ 1,030<span className="text-grey">*</span>
              </p>
              <button className="cursor-pointer hidden" aria-label="Favorite">
                <Star size={15} strokeWidth={2.5} />
              </button>
            </div>

            <hr className="mt-5 border-none py-[0.2px] bg-grey px-10" />
            
            <p className="mt-3 tracking-wider font-lato text-[12px] font-semibold scale-y-90">
              1 SIZE AVAILABLE
            </p>
            <p className="text-[14px] font-lato mt-1.5 font-thin tracking-wide">
              3x8 ml
            </p>

            <button
              onClick={() => setIsOpen(true)}
              className="bg-charcoal text-ivory w-full py-5 font-medium text-[11.5px] cursor-pointer tracking-widest scale-y-85 font-lato mt-5 hover:bg-grey transition ease-in uppercase"
            >
              {/* ACQUIRE Your Palette */}
              {/* Reserve your pot */}
              Reserve
            </button>

            <div className="scale-y-95 text-grey font-light text-[14px] mt-3.5">
              *MRP (inclusive of all taxes).{" "}
              <span className="underline underline-offset-5 decoration-charcoal cursor-pointer scale-y-95 text-grey font-light text-[14px]">
                More information
              </span>
            </div>
            
            <div className="mt-4.5 underline underline-offset-5 decoration-charcoal cursor-pointer scale-y-95 font-light text-[14.5px] text-charcoal">
              Client reviews
            </div>
          </div>
        </div>

        {/* Product Information Section */}
        <div className="uppercase text-center lg:text-[26px] text-[20px] scale-y-85 font-normal tracking-widest text-charcoal font-larken" id="info">
          <h1>Product Information</h1>
        </div>

        <div className="bg-ivory py-15 z-40 block lg:px-50">
          <hr className="bg-grey/20 border-none mx-5 py-[0.5px]" />

          <nav>
            <AccordionItem2 title="Description">
              <h2 className="font-larken tracking-widest text-[13px] uppercase text-charcoal scale-y-85 pb-4">
                Product
              </h2>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-3 font-light">
                Immerse yourself in the olfactory narrative of La Collection Littéraire, a bespoke discovery trio of 8ml gourmand elixirs where roasted coffee and velvety French vanilla unfold across the bold awakening of Quiet Chapter, the creamy decadence of Velvet Verse, and the seamless equilibrium of First Soul.
              </p>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-3 font-light">
                Request correspondance for wedding and corporate gifting.
              </p>

              {/* <h2 className="font-larken tracking-widest text-[13px] uppercase text-charcoal/80 scale-y-85">
                Benefits
              </h2>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-3 font-light">
                This rich, gourmand scent wraps you in an indulgent, comforting aura that soothes the senses without overwhelming them. 
                Its velvety, melt on contact balm glides effortlessly over pulse points, leaving a smooth, non-greasy finish.
                Designed for effortless touch-ups throughout the day, it offers a soft, intimate wear that lingers close to the skin.
              </p>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-3 font-light">
                Designed for effortless portability, the spill-proof frosted pot slips discreetly into any pocket or clutch for seamless touchups on the go.
                Layering this warm gourmand balm beneath or over other fragrances deepen their base notes and creates a bespoke signature scent.
              </p>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-3 font-light">
                Formulated without alcohol and crafted with IFRA-compliant fragrance materials, this gentle, skin-safe blend pairs nourishing care with a captivating experience for all the senses.
              </p>
            

              <h2 className="font-larken tracking-widest text-[13px] uppercase text-charcoal scale-y-85">
                Composition
              </h2>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-3 font-light">
                For VELVET VERSE, Harsh, Founder of the Maison, and RUHAVA In-House Perfumer-Creator, created a soft and comforting composition.
              </p>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-3 font-light">
                A decadent, velvety wave of French vanilla—rich with notes of warm custard, sweet cream, and caramelized sugar—forms the lush heart of this blend, enveloping the palate in comforting sweetness. Nestled gently beneath this creamy indulgence is a subtle, grounding roast of Arabica coffee, adding a delicate whisper of toasted cocoa and earthy warmth that balances the richness without overpowering it.
              </p>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-3 font-light">
                A pocket-sized aromatic treasure leaves a coffee-vanilla fragrance trail that is modern and energetic.
              </p> */}

              <h2 className="font-larken tracking-widest text-[13px] uppercase text-charcoal/80 scale-y-85">
                Art of Perfuming
              </h2>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-3 font-light">
                To express the full intensity of the interpretation, apply a generous sweeping spray of RUHAVA Eau de Toilette at the base of the neck, on the right then on the left. The secret touch: apply a touch of fragrance to the nape of the neck, under the hair.
              </p>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-3 font-light">
                Also apply to the inside of clothing to increase the fragrance trail and make your presence felt.
              </p>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-3 font-light">
                &ldquo;When I leave my hoodie behind, everyone knows that it&apos;s mine&rdquo; - Patron, RUHAVA
              </p>
            </AccordionItem2>
          </nav>

          <nav>
            <AccordionItem title="Additional Information">
              <h2 className="font-larken tracking-widest text-[13px] uppercase text-charcoal scale-y-85 pb-4">
                Size
              </h2>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-4 font-light">
                3x8 ml
              </p>

              <h2 className="font-larken tracking-widest text-[13px] uppercase text-charcoal scale-y-85 pb-4">
                Precautions of use
              </h2>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-4 font-light">
                External use only. Patch test before use. Avoid direct contact with eyes. Store in a place away from direct sunlight.
              </p>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-4 font-light">
                Use before: 12 months from the date of manufacturing
              </p>

              <h2 className="font-larken tracking-widest text-[13px] uppercase text-charcoal scale-y-85">
                List of Ingredients
              </h2>
              <p className="uppercase space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-5 font-light">
                {/* Parfum (fragrance) | Tetramethyl Acetyloctahydronaphthalenes | Cera Alba | Prunus Amygdalus Dulcis Oil | Isopropyl Myristate | Tocopherol | Pogostemon Cablin Leaf Oil | Jasminum Sambac Flower Extract | Benzyl Salicylate | Linalool | Hydroxycitronellal | Limonene | Geraniol | Coumarin */}
                {/* Caprylic/Capric Triglyceride, Cera Alba, Fragrance, Tocopherol */}
              </p>
              <p className="space-x-4 text-grey font-lato text-[14px] leading-relaxed pb-1 font-light">
                The list of ingredients is included on all of our product packaging. In case of an allergy, always check the list of ingredients before you use the product.
              </p>
              <p className="space-x-4 text-grey font-lato text-[14px] leading-relaxed pb-4 font-light">
                Country of Origin: India
              </p>
            </AccordionItem>
          </nav>

           <nav>
            <AccordionItem title="Reviews">
              <h2 className="font-larken tracking-widest text-[13px] uppercase text-charcoal scale-y-85 pb-4">
                Write a review
              </h2>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-4 font-light">
                The maison is working on it. You will soon be able to review the products.
              </p>

             
            </AccordionItem>
          </nav>

          <nav>
            <AccordionItem title="The Art of Packaging">
              <div className=" grid max-w-7xl grid-cols-1  gap-0 md:gap-0 lg:grid-cols-2 lg:gap-0">

        {/* IMAGE — top on mobile, right on desktop */}
        <div className="relative order-1 aspect-4/5 w-100 overflow-hidden bg-[#EAE4D9] lg:order-1 my-15 ml-4">
          <Image
            src="/assets/Sepia-Ruhava-Solid-Perfume-Box.webp"
            alt="Ruhava Discovery Set luxury perfume gift box"
            fill
            priority={false}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition-transform duration-700"
          />
        </div>

        {/* CONTENT — below image on mobile, left on desktop */}
        <div className="order-2 flex flex-col  scale-y-90  lg:order-1 lg:py-10 w-85 ml-20 mt-30">

          <p className="hidden mb-5 font-lato text-[10px] tracking-[0.3em] uppercase text-[#A9957E]">
            A Little World of Ruhava
          </p>

          <h2 className="max-w-lg w-40 uppercase font-larken text-2xl scale-y-90 leading-[1.15] tracking-wide text-[#25231F] md:text-2xl lg:text-[18px] mb-2">
            {/* The Discovery */}
            The Signature Presentation
          </h2>

          <div className="hidden my-7 h-px w-14 bg-[#A9957E]" />

          <p className="max-w-md font-lato text-[14.5px] leading-[1.8] text-[#625B52] pb-4">
            Each purchase is thoughtfully wrapped in iconic RUHAVA packaging. <br />
            {/* Redesigned with tomorrow in mind, every element has been optimised to minimise waste. <br /> */}
            
          </p>

          <p className="max-w-md space-x-4 text-[#625B52] font-lato text-[14px] leading-relaxed pb-4 font-light">
            Boxes are made with paper. 
          </p>

          <p className="max-w-md space-x-4 text-[#625B52] font-lato text-[14px] leading-relaxed pb-4 font-light">
            Presented in a charcoal-and-ivory box with batch number and scent name handwritten on it. 
          </p>
          <p className="max-w-md space-x-4 text-[#625B52] font-lato text-[14px] leading-relaxed pb-4 font-light">
            Accompanied with a Soul Note personalised for you, handwritten on handmade cotton paper. 
          </p>

          

        </div>
      </div>

             
            </AccordionItem>
          </nav>

          <nav>
            <AccordionItem title="Online Order">
              <h2 className="font-larken tracking-widest text-[16px] uppercase text-charcoal scale-y-85 pb-4">
                Delivery
              </h2>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-4 font-light">
                All orders placed through the RUHAVA Online Boutique are uniquely packaged by RUHAVA and can be delivered to locations in Madhya Pradesh. 
                {/* We are unable to make deliveries to locations outside of Madhya Pradesh. */}
              </p>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-4 font-light">
                RUHAVA offers complimentary standard delivery on all orders across Madhya Pradesh. Orders are delivered in 2-7 working days depending on the pincode.
              </p>

              <h2 className="font-larken tracking-widest text-[16px] uppercase text-charcoal scale-y-85 pb-4">
                Returns
              </h2>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-4 font-light">
                You can return your order within 14 days from the date of delivery. 
              </p>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-4 font-light">
                Please contact RUHAVA Client Care Department on Monday - Sunday, 10 a.m. - 8 p.m. (except National Holidays) via email at rescuebird18@gmail.com
              </p>
               <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-4 font-light">
                For hygiene and safety reasons, sealed products that have been opened are not eligible for a refund.
              </p>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-4 font-light">
                If the above conditions are met , you will recieve a refund for returned products.
              </p>

              <h2 className="font-larken tracking-widest text-[16px] uppercase text-charcoal scale-y-85 pb-4">
                Payment
              </h2>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-4 font-light">
                The following payment methods are accepted: 
              </p>
              <p className="space-x-4 text-charcoal/80 font-lato text-[14px] leading-relaxed pb-4 font-light">
                • Visa <br />
                • MasterCard <br />
                • American Express <br />
                • Rupay <br />
                • UPI <br />
                • Net Banking
              </p>
               {/* <p className="space-x-4 text-charcoal font-lato text-[14px] leading-relaxed pb-4 font-light">
                Secure Payment: All the information is protected using Secure Sockets Layer (SSL) Technology.
              </p> */}
              

             
            </AccordionItem>
          </nav>


          
        </div>

        

        
{/* WEDDING & CORPORATE GIFTING */}
<section
  id="gifting"
  className="hidden relative w-full bg-[#F9F8F3] px-5 md:px-10 lg:px-30 py-20 md:py-20 scale-y-90"
>
  <div className="max-w-7xl mx-auto">

    {/* SECTION HEADER */}
    <div className="text-center mb-12 md:mb-16">
      <p className="hidden font-lato text-[10px] tracking-[0.25em] uppercase text-[#8A7565] mb-4">
        Made to be shared
      </p>

      <h2 className="font-larken text-[1.5rem]  sm:text-[3.4rem] lg:text-[1.8rem] text-[#25231F] mb-40">
        Gifting, thoughtfully.
      </h2>

      <p className="hidden font-lato text-xs md:text-sm text-[#71675F] mt-4 tracking-wide">
        Memorable gestures for weddings, celebrations and corporate occasions.
      </p>
    </div>

    {/* TWO PRODUCT CARDS */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

      {[
        {
          name: "Eau de Toilette Spray",
          subtitle: "The art of leaving a lasting impression.",
          description: "A curated coffret of three fragrances, presented in 8ml glass flacons.",
          quantity: "3 × 8ml flacons",
          image: "/assets/discovery-coffret-edt-1.png",
          tiers: [
            { label: "for Intimate Parties", quantity: "1–24 sets", price: "₹1,030" },
            { label: "for Wedding & Events", quantity: "25–49 sets", price: "₹880" },
            { label: "for Corporate Gifting", quantity: "50–99 sets", price: "₹770" },
            { label: "for Boutique Hotels", quantity: "100+ sets", price: "₹670" },
          ],
        },
        {
          name: "Solid Perfume",
          subtitle: "A little luxury, made to travel.",
          description: "A curated coffret of three solid fragrances, presented in 10gm vessels.",
          quantity: "3 × 10gm vessels",
          image: "/assets/discovery-coffret-solid.png",
          tiers: [
            { label: "for Intimate Parties", quantity: "1–24 sets", price: "₹1,560" },
            { label: "for Wedding & Events", quantity: "25–49 sets", price: "₹1,170" },
            { label: "for Corporate Gifting", quantity: "50–99 sets", price: "₹1,015" },
            { label: "for Boutique Hotels", quantity: "100+ sets", price: "₹860" },
          ],
        },
      ].map((item) => (

        <div
          key={item.name}
          className="bg-ivory border-0 border-[#E5DED3] p-5 md:p-8"
        >

          {/* PRODUCT IMAGE */}
          <div className="relative aspect-[16/10] overflow-hidden bg-[#E8E1D7] ">
            <img
              src={item.image}
              alt={item.name + " gifting set"}
              className="w-full h-full object-cover"
            />
          </div>

          {/* PRODUCT DETAILS */}
          <div className="text-center pt-7 pb-6">

            <p className="hidden font-lato text-[9px] tracking-[0.22em] uppercase text-[#8A7565]">
              RUHAVA GIFTING COLLECTION
            </p>

            <h3 className="font-lato uppercase tracking-wider text-xl md:text-2xl text-[#25231F] mt-3">
              {item.name}
            </h3>

            <p className="hidden font-serif italic text-sm text-[#71675F] mt-2">
              {item.subtitle}
            </p>

            <p className="font-lato text-sm md:text-sm text-[#71675F] mt-4 leading-relaxed max-w-sm mx-auto">
              {item.description}
            </p>

            <p className="font-lato text-[10px] tracking-[0.15em] uppercase text-charcoal mt-4">
              {item.quantity}
            </p>
          </div>

          {/* TIERED PRICING */}
          <div className="border-t border-grey/20 pt-0 mb-8">

            <h4 className="hidden font-serif text-lg text-[#25231F] mb-5 text-center">
              Volume-based pricing
            </h4>

            <div className="space-y-0">
              {item.tiers.map((tier, index) => (
                <div
                  key={tier.label}
                  className="flex items-center justify-between py-4 border-b border-grey/20"
                >
                  <div>
                    <p className="font-lato text-[9px] uppercase tracking-[0.16em] text-grey">
                      {tier.label}
                    </p>
                    <p className="font-lato text-xs text-[#25231F] mt-1">
                      {tier.quantity}
                    </p>
                  </div>

                  <p className="font-lato text-base text-charcoal">
                    {tier.price}
                    <span className="font-lato text-[9px] text-[#71675F]">
                      {" "} / coffret
                    </span>
                  </p>
                </div>
              ))}
            </div>

            <p className="hidden font-lato text-[10px] text-grey text-center mt-5 leading-relaxed">
              Higher quantities unlock more favourable
              per-set pricing. Custom quotations available.
            </p>
          </div>

        <div className="text-center">
          {/* CTA */}
          <a
            href="#gifting-enquiry"
            className="hidden text-center mt-7 bg-[#621414] text-[#F9F8F3] py-4 px-5 font-lato text-[10px] tracking-[0.2em] uppercase hover:bg-[#471010] transition-colors duration-300"
          >
            Enquire for {item.name}
          </a>
          </div>

        </div>
      ))}
    </div>

    {/* FOOTNOTE */}
    <p className="hidden font-lato text-[10px] text-center text-[#8A7565] mt-10 tracking-wide">
      Thoughtfully curated for wedding favours, guest gifting and corporate celebrations.
    </p>

  </div>
</section>


        {/* -------------------------------------------------- */}
        {/* FIND YOUR LAYER */}
        {/* -------------------------------------------------- */}
        
        <section
          id="scent-finder"
          className="
            relative
            overflow-hidden
            bg-[#F9F8F3]
            px-5
            pt-20
            pb-10
            sm:px-8
            sm:py-28
            lg:px-30
            lg:pb-10
            lg:pt-24
            hidden
          "
        >
          <div className="mx-auto max-w-[1400px]">
        
            {/* HEADING + INTRO */}
            <div className="max-w-[650px]">
              <p
                className="
                  font-lato
                  text-[9px]
                  uppercase
                  tracking-[0.28em]
                  text-[#777168]
                  hidden
                "
              >
                The Scent Finder
              </p>
        
              <h2
                className="
                  mt-2
                  font-larken
                  text-[1.87rem]
                  leading-[0.92]
                  tracking-[-0.04em]
                  text-[#25231F]
                  sm:text-[4rem]
                  lg:text-[2.5rem]
                  scale-y-90
                "
              >
                Find Your Layer.
              </h2>
        
              <div className="hidden mt-7 h-px w-10 bg-[#25231F]/20" />
        
              <p
                className="
                  mt-2.5
                  lg:mt-2.5
                  max-w-[620px]
                  font-lato
                  text-[0.81rem]
                  leading-[1.45]
                  tracking-[-0.015em]
                  text-[#25231F]
                  sm:text-[1.3rem]
                  lg:text-[1rem]
                  pr-10
                "
              >
                Tell us what you already wear. We'll find what to wear beneath it.
              </p>
        
              {/* CTA */}
              <div className="mt-7 lg:mt-[30px] sm:mt-10">
                <button
                        type="button"
                        className="
                        cursor-pointer
                          border border-[#25231F]
                          px-5 py-3
                          text-[10px]
                          font-lato
                          uppercase
                          tracking-[0.2em]
                          text-[#25231F]
                          transition-all
                          duration-600
                          hover:bg-[#25231F]
                          hover:text-[#F9F8F3]
                          disabled:cursor-default
                          disabled:border-[#BEB8AE]
                          disabled:text-[#777168]
                          disabled:hover:bg-transparent
                          disabled:hover:text-[#777168]
                        "
                      >
                        Find Your Match
                      </button>
        
                {/* <button
                  type="button"
                  className="
                    inline-flex
                    items-center
                    font-lato
                    text-[0.62rem]
                    font-bold
                    uppercase
                    tracking-[0.38em]
                    text-[#25231F]
                    underline
                    decoration-[#25231F]/30
                    underline-offset-[6px]
                    transition-colors
                    duration-300
                    hover:decoration-[#25231F]
                  "
                >
                  Find Your Match
                  <span className="hidden ml-3 text-[0.8rem]">
                    →
                  </span>
                </button> */}
        
              </div>
            </div>
        
            {/* SCENT WORLD IMAGES */}
            <div
              className="
                mt-14
                lg:mt-0
                grid
                grid-cols-[0.9fr_1.2fr_0.9fr]
                items-end
                gap-0
                sm:mt-20
                sm:gap-4
                lg:mx-20
                
                lg:gap-6
              "
            >
        
              {/* FRESH */}
              <div className="relative aspect-3/4 overflow-hidden mb-8 lg:mb-20">
                <Image
                  src="/assets/Sunlit Linen Workspace by the Window.webp"
                  alt="A fresh and airy scent world"
                  fill
                  sizes="
                    (min-width: 1024px) 28vw,
                    31vw
                  "
                  className="object-cover"
                />
        
                <div className="pointer-events-none absolute inset-0 bg-black/3" />
        
                <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5">
                  <p
                    className="
                      font-lato
                      text-[7px]
                      uppercase
                      tracking-[0.25em]
                      text-white
                      sm:text-[8px]
                      hidden
                    "
                  >
                    Fresh
                  </p>
                </div>
              </div>
        
              {/* WOODY — HERO */}
              <div
                className="
                  relative
                  aspect-3/4
                  overflow-hidden
                  -translate-y-3
                  sm:-translate-y-5
                "
              >
                <Image
                  src="/assets/Golden Hour Library Study.webp"
                  alt="A warm and grounded woody scent world"
                  fill
                  sizes="
                    (min-width: 1024px) 34vw,
                    37vw
                  "
                  className="object-cover"
                />
        
                <div className="pointer-events-none absolute inset-0 bg-black/3" />
        
                <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5">
                  <p
                    className="
                      font-lato
                      text-[7px]
                      uppercase
                      tracking-[0.25em]
                      text-white
                      sm:text-[8px]
                      hidden
                    "
                  >
                    Woody
                  </p>
                </div>
              </div>
        
              {/* GOURMAND */}
              <div className="relative aspect-3/4 overflow-hidden mb-8 lg:mb-20">
                <Image
                  src="/assets/Candlelit Chocolate Dessert Evening.webp"
                  alt="A warm and comforting gourmand scent world"
                  fill
                  sizes="
                    (min-width: 1024px) 28vw,
                    31vw
                  "
                  className="object-cover"
                />
        
                <div className="pointer-events-none absolute inset-0 bg-black/3" />
        
                <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5">
                  <p
                    className="
                      font-lato
                      text-[7px]
                      uppercase
                      tracking-[0.25em]
                      text-white
                      sm:text-[8px]
                      hidden
                    "
                  >
                    Gourmand
                  </p>
                </div>
              </div>
        
            </div>
        
            {/* OLFACTORY SCALE */}
            <div className="mt-10 sm:mt-14 lg:mx-40">
        
              {/* LABELS */}
              <div className="flex justify-between">
                {["Fresh", "Floral", "Woody", "Amber", "Gourmand"].map((family) => (
                  <span
                    key={family}
                    className="
                      font-lato
                      text-[6.5px]
                      uppercase
                      tracking-[0.16em]
                      text-[#777168]
                      sm:text-[7px]
                      sm:tracking-[0.2em]
                    "
                  >
                    {family}
                  </span>
                ))}
              </div>
        
              {/* GRADIENT */}
              <div
                className="
                  relative
                  mt-3
                  h-[3px]
                  w-full
                  overflow-hidden
                  
                  py-1
                "
              >
                <div
                  className="
                    absolute
                    inset-0
                    bg-linear-to-r
                    from-[#D9E2D5]
                    via-[#D8C3B9]
                    via-55%
                    to-[#D9C1A0]
                  "
                />
              </div>
        
              {/* TICKS */}
              <div className="mt-2 flex justify-between px-px">
                {[0, 1, 2, 3, 4].map((tick) => (
                  <span
                    key={tick}
                    className="h-1 w-px bg-[#25231F]/20"
                  />
                ))}
              </div>
        
            </div>
        
          </div>
        </section>

 {/* -------------------------------------------------- */}
{/* RUHAVA SERVICE — CONSIDERED, FROM HERE TO YOU     */}
{/* -------------------------------------------------- */}

<section
  id="ruhava-service"
  className="
    relative
    border-[#25231F]/10
    bg-[#F9F8F3]
    px-5
    py-16
    sm:px-8
    sm:py-20
    lg:px-12
    lg:py-20
  "
>
  <div className="mx-auto max-w-[1400px]">

    {/* SECTION INTRO */}
    <div className="mb-12 sm:mb-16 lg:mb-20">
      <p
        className="
          font-lato
          text-[8px]
          uppercase
          tracking-[0.3em]
          text-[#777168]
          hidden
        "
      >
        The Ruhava Courtesy
      </p>

      <h2
        className="
          mt-4
          max-w-[1500px]
          font-larken
          text-[1.5rem]
          leading-[0.95]
          tracking-[-0.04em]
          text-[#25231F]
          sm:text-[3.4rem]
          lg:text-[1.8rem]
          text-center
          scale-y-90
          pb-20
          
        "
      >
        Considered,
        
        from here to you.
      </h2>
    </div>


    {/* SERVICE STRIP */}
    <div
      className="
        grid
        grid-cols-1
         border-[#25231F]/10
        lg:grid-cols-3
      "
    >

      {/* ------------------------------------------------ */}
      {/* DELIVERY */}
      {/* ------------------------------------------------ */}

      <div
        className="
          group
          relative
          flex
          items-center
          gap-5
          border-b
          border-[#25231F]/10
          py-7
          sm:py-9
          lg:block
          lg:border-b-0
          lg:border-r
          lg:px-8
          lg:py-10
          lg:first:pl-0
           
           
        "
      >

        {/* SKETCH */}
        <div
          className="
            flex
            h-[72px]
            w-[88px]
            shrink-0
            items-center
            justify-center
            lg:h-[120px]
            lg:w-full
            lg:justify-start
            lg:pb-6
           lg:flex-col lg:items-center lg:text-center
          "
        >
          <img
            src="/assets/Detailed Graphite Bicycle Sketch.png"
            alt=""
            aria-hidden="true"
            className="
              h-[62px]
              w-auto
              object-contain
              opacity-75
              lg:h-[105px]
            "
          />
        </div>

        {/* COPY */}
        <div className="flex min-w-0 flex-1 items-center justify-between lg:block lg:flex-col lg:items-center lg:text-center">

          <h3
            className="
              max-w-[270px]
              font-larken
              
              text-[1rem]
              leading-[1.1]
              tracking-[-0.02em]
              text-[#25231F]
              sm:text-[1.35rem]
              lg:max-w-[500px]
              lg:text-[1rem]
              scale-y-90
            "
          >
            {/* Complimentary delivery
            <br className="hidden lg:block" />
            across Madhya Pradesh */}
            Delivery, on us.
          </h3>

          {/* DESKTOP CTA */}
          <a
            href="#faq"
            className="
              mt-7
              hidden
              items-center
              font-lato
              text-[8.5px]
              font-bold
              uppercase
              tracking-[0.18em]
              text-[#25231F]
              underline
              decoration-[#25231F]/25
              underline-offset-[6px]
              transition-colors
              duration-300
              hover:decoration-[#25231F]
              lg:inline-flex
              
            "
          >
            Discover the details
            <span className="hidden ml-3 text-[0.75rem]">
              →
            </span>
          </a>

          {/* MOBILE ARROW */}
          <span
            aria-hidden="true"
            className="
              pr-1
              font-lato
              text-[1.15rem]
              font-light
              text-[#25231F]/70
              lg:hidden
            "
          >
            {/* → */}
            ⟩
          </span>

        </div>
      </div>


      {/* ------------------------------------------------ */}
      {/* RETURNS */}
      {/* ------------------------------------------------ */}

      <div
        className="
          group
          relative
          flex
          items-center
          gap-5
          border-b
          border-[#25231F]/10
          py-7
          sm:py-9
          lg:block
          lg:border-b-0
          lg:border-r
          lg:px-8
          lg:py-10
          
        "
      >

        {/* SKETCH */}
        <div
          className="
            flex
            h-[72px]
            w-[88px]
            shrink-0
            items-center
            justify-center
            lg:h-[120px]
            lg:w-full
            lg:justify-start
            lg:pb-6
            lg:flex-col lg:items-center lg:text-center
          "
        >
          <img
            src="/assets/Graphite Sketch Gift Box with Twine Bow.png"
            alt=""
            aria-hidden="true"
            className="
              h-[58px]
              w-auto
              object-contain
              opacity-75
              lg:h-[100px]
            "
          />
        </div>

        {/* COPY */}
        <div className="flex min-w-0 flex-1 items-center justify-between lg:block lg:flex-col lg:items-center lg:text-center">

          <h3
            className="
              max-w-[270px]
              font-larken
              text-[1rem]
              leading-[1.1]
              tracking-[-0.02em]
              text-[#25231F]
              sm:text-[1.35rem]
              lg:max-w-[400px]
              lg:text-[1rem]
              scale-y-90
            "
          >
            {/* A 14-day assurance
            <br className="hidden lg:block" />
            on every order */}
            14 days, to be certain.
          </h3>

          {/* DESKTOP CTA */}
          <a
            href="#faq"
            className="
              mt-7
              hidden
              items-center
              font-lato
              text-[8.5px]
              font-bold
              uppercase
              tracking-[0.18em]
              text-[#25231F]
              underline
              decoration-[#25231F]/25
              underline-offset-[6px]
              transition-colors
              duration-300
              hover:decoration-[#25231F]
              lg:inline-flex
              
            "
          >
            Discover the details
            <span className="hidden ml-3 text-[0.75rem]">
              →
            </span>
          </a>

          {/* MOBILE ARROW */}
          <span
            aria-hidden="true"
            className="
              pr-1
              font-lato
              text-[1.15rem]
              font-light
              text-[#25231F]/70
              lg:hidden
            "
          >
            {/* → */}
            ⟩
          </span>

        </div>
      </div>


      {/* ------------------------------------------------ */}
      {/* SECURE CHECKOUT */}
      {/* ------------------------------------------------ */}

      <div
        className="
          group
          relative
          flex
          items-center
          gap-5
          py-7
          sm:py-9
          lg:block
          lg:px-8
          lg:py-10
          lg:last:pr-0
        "
      >

        {/* SKETCH */}
        <div
          className="
            flex
            h-[72px]
            w-[88px]
            shrink-0
            items-center
            justify-center
            lg:h-[120px]
            lg:w-full
            lg:justify-start
            lg:pb-6
            lg:flex-col lg:items-center lg:text-center
          "
        >
          <img
            src="/assets/Antique Graphite Padlock Sketch.png"
            alt=""
            aria-hidden="true"
            className="
              h-[58px]
              w-auto
              object-contain
              opacity-75
              lg:h-[100px]
            "
          />
        </div>

        {/* COPY */}
        <div className="flex min-w-0 flex-1 items-center justify-between lg:block lg:flex-col lg:items-center lg:text-center">

          <h3
            className="
              max-w-[270px]
              font-larken
              text-[1rem]
              leading-[1.1]
              tracking-[-0.02em]
              text-[#25231F]
              sm:text-[1.35rem]
              lg:max-w-[400px]
              lg:text-[1rem]
              scale-y-90
            "
          >
            {/* Secure checkout,
            <br className="hidden lg:block" />
            always */}
            Checkout, securely handled.
          </h3>

          {/* DESKTOP CTA */}
          <a
            href="#faq"
            className="
              mt-7
              hidden
              items-center
              font-lato
              text-[8.5px]
              font-bold
              uppercase
              tracking-[0.18em]
              text-[#25231F]
              underline
              decoration-[#25231F]/25
              underline-offset-[6px]
              transition-colors
              duration-300
              hover:decoration-[#25231F]
              lg:inline-flex
              
            "
          >
            Discover the details
            <span className="hidden ml-3 text-[0.75rem]">
              →
            </span>
          </a>

          {/* MOBILE ARROW */}
          <span
            aria-hidden="true"
            className="
              pr-1
              font-lato
              text-[1.15rem]
              font-light
              text-[#25231F]/70
              lg:hidden
            "
          >
            ⟩
          </span>

        </div>
      </div>

    </div>
  </div>
</section>
        
      </div>

      <ContactWidget />
      <ContactWidgetMobile />

      {/* Reservation Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-100 p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div 
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-ivory p-10 md:p-16 w-full max-w-xl relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-8 right-8 text-charcoal cursor-pointer"
                aria-label="Close modal"
              >
                <span className="text-xl font-light">✕</span>
              </button>

              <h2 className="font-larken text-[18px] lg:text-[20px] mb-2 tracking-widest text-charcoal scale-y-85 uppercase">
                Reserve a Creation
              </h2>
              <p className="text-[14px] lg:text-[14px] text-grey font-lato mb-12">
                Current Drop: First Soul
              </p>

              <form 
                action="https://api.web3forms.com/submit" 
                method="POST" 
                className="flex flex-col gap-10"
              >
                <input type="hidden" name="access_key" value="0ecca714-22c9-4b87-b620-754286bcf0f6" />
                
                {[
                  { label: "Full Name", name: "name", type: "text" },
                  { label: "Email Address", name: "email", type: "email" },
                  { label: "City", name: "city", type: "text" },
                ].map((field) => (
                  <div key={field.name} className="relative group">
                    <input
                      required
                      type={field.type}
                      name={field.name}
                      placeholder=" " 
                      className="peer w-full bg-transparent border-b border-grey/30 py-2 outline-none text-[14px] text-charcoal transition-colors duration-500 focus:border-charcoal group-hover:border-grey scale-y-95 font-lato"
                    />
                    <label className="absolute left-0 top-2 text-grey text-[14px] pointer-events-none transition-all duration-300 scale-y-95 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-charcoal peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] font-lato">
                      {field.label}
                    </label>
                  </div>
                ))}

                <div className="relative group hidden">
  <select
    name="reservation"
    required
    defaultValue="Discovery Coffret — Eau de Toilette"
    className=" w-full bg-transparent border-b border-grey/30 py-2 outline-none text-[14px] text-charcoal transition-colors duration-500 focus:border-charcoal group-hover:border-grey font-lato appearance-none cursor-pointer"
  >
    <option value="Discovery Coffret — Eau de Toilette">
      Discovery Coffret — Eau de Toilette
    </option>
    {/* <option value="Discovery Coffret — Solid Perfume">
      Discovery Coffret — Solid Perfume
    </option> */}
    {/* <option value="Quiet Chapter — Solid Perfume">
      Quiet Chapter — Solid Perfume
    </option> */}
    {/* <option value="Velvet Verse — Solid Perfume">
      Velvet Verse — Solid Perfume
    </option>
    <option value="First Soul — Solid Perfume">
      First Soul — Solid Perfume
    </option> */}
  </select>

  <label className=" absolute left-0 -top-4 text-[10px] text-charcoal font-lato scale-y-95">
    What would you like to reserve?
  </label>

  <span className="absolute right-1 top-3 pointer-events-none text-grey text-xs">
    ↓
  </span>
</div>



                <div className="relative group">
                  <textarea
                    name="message"
                    placeholder=" "
                    className="peer w-full bg-transparent border-b border-grey/30 py-2 outline-none text-[14px] text-charcoal transition-colors duration-500 focus:border-charcoal group-hover:border-grey resize-none h-20 scale-y-95 font-lato"
                  />
                  <label className="absolute left-0 top-2 text-grey text-[14px] pointer-events-none transition-all duration-300 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-charcoal peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] scale-y-95 font-lato">
                    Gift Message (Optional)
                  </label>
                </div>

                <button
                  type="submit"
                  className="bg-charcoal text-ivory py-6 mt-4 text-[11px] tracking-[0.15em] uppercase hover:bg-black transition-all duration-500 shadow-lg group flex items-center justify-center gap-3 cursor-pointer font-lato scale-y-85"
                >
                  <span>Request Allocation</span>
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="z-100 block md:hidden">
        <MobileFooter />
      </div>

      <footer className="sticky bottom-0 left-0 w-full z-10 hidden md:block">
        <DesktopFooter />
      </footer>
    </main>
  );
}