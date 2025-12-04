
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";


const fadePop = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1 }
};


const slideIn: Variants = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

const scaleIn : Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

const MotionImage = motion(Image);

export default function DesktopOnly() {
  return (
    <div className="w-full hidden md:block">
      <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
        src="/indicatorgraph.svg" 
        alt="indicatorgraph" 
        width={500} 
        height={100} 
        className='w-full h-auto mt-25' 
      />

      <div className="mt-22 hidden md:flex items-start justify-between gap-20 shadow-md p-10 rounded-3xl border-t">
        <div className="flex-1 max-w-[550px]">
                 <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="mt-5 leading-[1.2] text-shadow-lg text-4xl font-semibold">
            Revive Your Hair Naturally Effective Hair Regrowth Solutions
          </motion.h2>

          <p className="text-normal font-bold text-shadow-md mt-5">
            Clinically Proven Ingredients to Stop Hair Loss & Stimulate Growth in Just 90 Days
          </p>

          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.2 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.ul variants={fadePop} className="mt-5 space-y-3 text-shadow-md text-sm">
              {[
                "FDA-approved ingredients",
                "90-day money-back guarantee",
                "Telehealth consultation included"
              ].map((text, index) => (
                <li key={index} className="flex items-center gap-2 opacity-90 font-semibold">
                  <span className="text-[#22C55E] text-[13px]">
                    ✓
                  </span>
                  <span className="opacity-90">{text}</span>
                </li>
              ))}
            </motion.ul>
 
            <div className="inline-flex flex-wrap justify-center items-center gap-2 text-sm rounded-md mt-5">
               <Image src="/star.svg" alt="star" width={70} height={70} />
               <span className="text-shadow-md font-medium opacity-60">Trusted by 50,000+ patients</span>
            </div>

            {/* Buttons */}
            <div className="w-auto mt-5">
              <div className="text-sm ml-3 text-shadow-md font-bold opacity-60 mb-4">Free consultation • No commitment</div>
              <Link
                href="https://intake.heroshealth.com/start-online-visit/ed"
                target="_blank"
                className="bg-black text-white px-5 py-3 text-sm rounded-full font-bold w-auto "
              >Start Your Hair Journey</Link>
              <div className="mt-4 ml-3 text-sm text-shadow-md font-bold opacity-60">Limited spots available this week</div>
            </div>
          </motion.div>
          
        </div>
<div className="flex items-center gap-0">

  {/* Left bottle */}
 <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
    src="/hairgrowthbdesktop.png"
    alt="hairgrowth_syrup"
    width={180}
    height={180}
    className="
      shrink-0

      w-[180px]        /* default */
      xl:w-[160px]     /* <1280 */
      lg:w-[140px]     /* <1024 */
      md:w-[120px]     /* <768 */
      sm:w-[100px]     /* <640 */

      translate-x-1/2
    "
  />

  {/* Right main model image */}
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
    src="/hairgrowthadesktop.svg"
    alt="man_hair_growth"
    width={550}
    height={550}
    className="
      shrink-0

      w-[550px]        /* default */
      xl:w-[480px]     /* <1280 */
      lg:w-[420px]     /* <1024 */
      md:w-[360px]     /* <768 */
      sm:w-[300px]     /* <640 */
    "
  />

</div>  
      </div>


      <div className="hidden md:flex items-start justify-between gap-15 md:gap-25 lg:gap-45 px-3 mt-30">
        <div className='pr-15'>
          <span className="inline-flex justify-center items-center gap-2 text-[#70978F] bg-[#70978F1A] text-xs p-3 rounded-md font-bold">
            <span className="inline-block bg-[#70978F] w-2 h-2 rounded-full"></span>
            2.5M+ patients treated successfully
          </span>

                 <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="mt-5 leading-[1.2] text-5xl font-semibold">
            Real Results, Real People
          </motion.h2>

          <p className="text-normal font-medium mt-5 opacity-80">
            Join thousands who{"'"}ve transformed their health with personalized treatments. See
            measurable improvements in 2-4 weeks with our proven protocols.
          </p>

          <p className="text-normal p-4 rounded-xl border-l-4 border-[#70978F] font-sm mt-7 opacity-80 bg-[#70978F1A]">
            <span className='italic text-gray-700 font-medium'>
              {'"'}I saw dramatic improvements in just 3 weeks. 
              My confidence is back and the process was incredibly easy.{'"'}
            </span>  
            <span className='block mt-4 font-xs text-gray-500 font-bold'>— Sarah M., verified patient</span>
          </p>          

          {/* Stagger Content Below */}
          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.2 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="flex flex-wrap gap-3 mt-7">
              <Link
                className="flex items-center gap-2 bg-[#70978F] font-bold text-white text-xs md:text-sm px-4 py-2 rounded-full hover:bg-[#e6b591] hover:-translate-y-0.5 transition-colors duration-200"
                target="_blank"
                href="https://intake.heroshealth.com/start-online-visit/sematirzintake"
              >
                See My Results
              </Link>

              <Link
                className="
                  flex items-center gap-2 text-[#70978F] font-bold text-xs md:text-sm px-4 py-2 rounded-full 
                  transition-transform duration-200 hover:-translate-y-0.5
                  border-2 border-[#70978F]
                "
                target="_blank"
                href="https://intake.heroshealth.com/start-online-visit/sematirzintake"
              >View Stories</Link>
            </div>

            <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-5">
              <span className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
                <Image src="/star.svg" alt="star" width={70} height={70} />
                <span className="opacity-50 font-bold">Trusted by 50,000+ patients nationwide</span>
              </span>
            </motion.div>
          </motion.div>
        </div>

        <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
          src="/realresultrealpeople.png"
          alt="realresultrealpeople"
          width={550}
          height={550}
           className="
           mr-3
    w-[650px]            /* default */
    max-w-full
    h-auto

    xl:w-[580px]         /* screens < 1280px */
    lg:w-[520px]         /* screens < 1024px */
    md:w-[460px]         /* screens < 768px */
    sm:w-[400px]         /* screens < 640px */
  " 
        />
      </div>      
    </div>
  ) 
}