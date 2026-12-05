import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faFacebookF, faInstagram, faLinkedin, faPinterest, faSnapchat, faSnapchatGhost, faSnapchatSquare, faXTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { motion } from "framer-motion";
import { faX } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import Image from 'next/image';


export default function Footer() {
  return (
    <footer className="bg-charcoal block md:hidden z-30">

    <Image
                src="/assets/footerwordmark-removebg-preview.png"
                width={400}
                height={400}
                alt="Ruhava"
                className="w-40 max-w-md mx-auto my-2 scale-y-90 py-28 text-center font-larken font-normal text-[34px] tracking-widest text-ivory"
    />
  
    {/* <h1 className="text-center font-larken font-normal text-[34px] tracking-widest scale-y-85 py-15 text-ivory">
          RUHAVA
    </h1> */}

    <div className='mt-0'>
          
          <nav className='mb-10 mx-5'>
          <h2 className='text-ivory scale-y-85 font-larken tracking-widest text-[13px] py-0.5'>
            EXPLORE RUHAVA
          </h2>
            <ul className="space-x-4 text-grey font-lato text-[14px] space-y-0.5">
             {/* <li><Link href="/the-house" className="hover:underline">The House</Link></li> */}
            <li><Link href="/the-house" className="hover:underline">The Maison</Link></li>
            <li><Link href="/founder" className="hover:underline">The Founder</Link></li>
            <li><Link href="/journal" className="hover:underline">The Journal</Link></li>
            <li><Link href="/ethical-sourcing" className="hover:underline">Sourcing & Ethics</Link></li>
              
            </ul>
          </nav>

          <nav className='mb-10 mx-5'>
          <h2 className='text-ivory scale-y-85 font-larken tracking-widest text-[13px] py-0.5 uppercase'>
            The Collection
          </h2>
            <ul className="space-x-4 text-grey font-lato text-[14px] space-y-0.5">
            <li><Link href="/the-creation" className="hover:underline">La Collection Littéraire</Link></li>
            <li><Link href="/reserve" className="hover:underline">Request Allocation</Link></li>
            <li><Link href="/craftsmanship" className="hover:underline">Art of Gifting</Link></li>
            <li><Link href="/faq" className="hover:underline">Common Inquiries</Link></li>
            {/* <li><Link href="/craftsmanship" className="hover:underline">Art of the Flacon</Link></li> */}
            {/* <li><Link href="/craftsmanship" className="hover:underline">The Hurt Ones</Link></li> */}
            </ul>
          </nav>

          <nav className='mb-10 mx-5'>
          <h2 className='text-ivory scale-y-85 font-larken tracking-widest text-[13px] py-0.5 uppercase'>
            Client Concierge
          </h2>
            <ul className="space-x-4 text-grey font-lato text-[14px] space-y-0.5">
              <li><Link href="/concierge" className="hover:underline">Secure Transactions</Link></li>
            <li><Link href="/shipping" className="hover:underline">Complimentary Delivery</Link></li>
            <li><Link href="/track" className="hover:underline">Track Reservation</Link></li>
            <li><Link href="/returns" className="hover:underline">Returns & Exchanges</Link></li>
            {/* <li><Link href="/faq" className="hover:underline">Common Inquiries</Link></li> */}
            </ul>
          </nav>

          <nav className='mb-10 mx-5 hidden'>
          <h2 className='text-ivory scale-y-90 font-larken tracking-widest text-[13px] py-0.5 uppercase'>
            Private Appointments
          </h2>
            <ul className="space-x-4 text-grey font-lato text-[14px]">
              <li className='py-0.5'>
                <a href="/" className="hover:underline">Find a Boutique</a>
              </li>
              <li className='py-0.5'>
                <a href="/" className="hover:underline">Book an Appointment</a>
              </li>
            </ul>
          </nav>

          <nav className='mb-14 mx-5'>
          <h2 className='text-ivory scale-y-85 font-larken tracking-widest text-[13px] py-0.5 uppercase'>
           Maison Ruhava
          </h2>
            <ul className="space-x-4 text-grey font-lato text-[14px] space-y-0.5">
              
             <li><Link href="/terms" className="hover:underline">Terms of Craft</Link></li>
            <li><Link href="/privacy" className="hover:underline">Privacy Policy</Link></li>
            <li><Link href="/privacy" className="hover:underline">Sustainability</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact Us</Link></li>
              
              
            </ul>
          </nav>

          </div>

          <hr className='border-grey/20 mx-5 my-5 py-[0.2px]' />
      
      
      <div className='mx-auto w-full text-center py-2 mb-2.5'>
      <a href="https://instagram.com/ruhavaofficial" className='text-grey text-[13px] px-2 hover:underline'>Follow the Maison</a>
      {/* <a href="https://instagram.com/ruhavaofficial" className='text-grey text-[12px] px-2'><FontAwesomeIcon icon={faInstagram} /></a> */}
      {/* <a href="/" className='text-grey text-[11px] px-2'><FontAwesomeIcon icon={faFacebookF} /></a>
      <a href="/" className='text-grey text-[12px] px-2'><FontAwesomeIcon icon={faYoutube} /></a> */}
      {/* <a href="/" className='text-grey text-[12px] px-2'><FontAwesomeIcon icon={faLinkedin} /></a> */}
      {/* <a href="/" className='text-grey text-[12px] px-2'><FontAwesomeIcon icon={faXTwitter} /></a>
      <a href="/" className='text-grey text-[12px] px-2'><FontAwesomeIcon icon={faSnapchat} /></a>
      <a href="/" className='text-grey text-[12px] px-2'><FontAwesomeIcon icon={faPinterest} /></a> */}
      </div>
      <div>
      <p className="text-sm text-grey font-lato text-[12px] mx-auto w-full text-center pb-8">
        &copy; {new Date().getFullYear()} RUHAVA. Handcrafted in INDIA.
      </p>
      </div>
      
      
    </footer>
  );
}