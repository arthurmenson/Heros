'use client'

import Container from "@/components/system/Container";
import Header from "@/components/system/Header";
import Footer from "@/components/system/Footer";
import Image from "next/image";
import First from "@/components/system/hair-regrowth/First";
import Ingredients from "@/components/system/hair-regrowth/Ingredients";
import HIW from "@/components/system/hair-regrowth/HIW";
import Results from "@/components/system/hair-regrowth/Results";
import Showcase from "@/components/system/hair-regrowth/Showcase";
import { motion } from "framer-motion"
import { scaleIn, slideIn } from "@/components/system/weight-loss/First";
import { CmsMainProps } from "@/var/cms";

export default function Hg({ data, global }: CmsMainProps) {
  return (
    <div>
     <Header header={global?.data?.Header} />
      <Container>
         <First />
         <div className="mt-20 w-full">
                   <motion.h2
              variants={slideIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
             className="text-3xl md:text-5xl font-extrabold px-5 md:px-10 leading-tight">
              Hair loss treatments
            </motion.h2>

            <div className="w-full mt-10">
              <div className="grid grid-cols-1 md:grid-cols-10 gap-3 md:gap-4 w-full">

                {/* ============================
                    CARD 1 — 30% (col-span-3)
                    ============================ 
                */}
                 
<motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="
                  relative 
                  w-full
                  col-span-1 md:col-span-3
                  bg-[#F8F3ED] 
                  h-[410px] md:h-[460px] lg:h-[500px]     /* <<< increased height on mobile */
                  overflow-hidden 
                  rounded-3xl
                ">
                  <Image src="/hg1.jpg" alt="hair product" fill className="object-cover" />

                  <div className="absolute inset-0 flex flex-col items-center justify-end p-6">
                    <div>
                      <h2 className="text-center text-lg md:text-xl font-bold leading-tight">
                        Topical Finasteride <br /> & Minoxidil Spray
                      </h2>

                      <p className="text-center mt-3 font-medium text-gray-600 text-xs md:text-sm">
                        Starting at <span className="ml-1 text-red-600 outline p-2 rounded-md font-extrabold">$159</span>
                      </p>

                      <button className="
                        mt-5 bg-black text-white text-xs md:text-sm
                        font-semibold py-2.5 px-4 rounded-full w-fit
                        transition-all
                        hover:opacity-50               /* <<< transparent hover */
                      ">
                        Start Hair Loss Assessment
                      </button>
                    </div>
                  </div>
                </motion.div>

                {/* ============================
                    CARD 2 — 70% (col-span-7)
                    ============================ 
                */}
                
<motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="
                  relative 
                  w-full
                  col-span-1 md:col-span-7
                  h-[480px] md:h-[600px] lg:h-[680px]
                  overflow-hidden 
                  rounded-3xl
                ">
                  <Image src="/hg2.svg" alt="handsome man" fill className="object-cover" />
                </motion.div>

              </div>

              {/* ============================
                  DISCLAIMER — full width on mobile,
                  BUT matches image 2 width on desktop
              ============================ */}
              <div className="flex justify-center md:justify-end">
                
<motion.p
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
  className="
                  mt-5 text-center md:text-center
                  text-[11px] md:text-xs text-gray-500 
                  px-3 leading-relaxed
                  md:w-[70%]                        /* <<< same width as card 2 */
                ">
                  Compounded medications are prepared by state-licensed pharmacies when clinically appropriate. 
                  Compounded drugs are not FDA-approved, and the FDA does not verify their safety, 
                  effectiveness, or quality.
                </motion.p>
              </div>
            </div>


        </div>
        <Ingredients />
        <HIW />
        <Results />
        <Showcase />
         {/* =======================
            MILLIONS OF pEOPLE LOVE HEROS
             ======================= 
        */}
        <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="w-full mt-28 mb-30"
          >
           <motion.h2
             variants={{
             hidden: { opacity: 0, y: 20 },
             show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
            className="text-3xl md:text-5xl text-center font-semibold md:font-extrabold leading-tight"
          >See why millions of people love heros</motion.h2>

          <motion.div
            variants={{
            show: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } }
            }}
           className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 px-4"
          >
         {[
            {
              src:"/skinshowoff1.svg",
              name: "Mayank Patel",
              desc: "32, Client",
              text: `"I started noticing thinning hair in my late 20s and was really self-conscious about it. Hero's hair regrowth spray has been a game-changer! After 4 months, I can see new growth and my hairline looks fuller. So grateful for this treatment!"`
            },
            {
              src: "/skinshowoff2.svg",
              name: "George Brown",
              desc: "29, Client",
              text: "I was skeptical about hair regrowth treatments, but Hero's finasteride and minoxidil spray really works! My crown area is noticeably thicker after 3 months, and I feel so much more confident. The application is easy and fits into my daily routine perfectly."
            },
            {
              src: "/skinshowoff4.svg",
              name: "Yassin Abdallah",
              desc: "35, Client",
              text: "After years of hair loss, I finally found something that works! Hero's treatment stopped my hair from falling out and I'm seeing new growth along my temples. The best part is no side effects and it's so convenient to use at home."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.96 },
                show: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.55, ease: "easeOut" }
                 }
              }}
              className="bg-[#FAFAFA] rounded-3xl border border-gray-200 p-7 text-center">
                <Image 
                  src={item.src} 
                  alt={"skinshowoff" + String(i)} 
                  width={100} 
                  height={100}
                  className='mx-auto mb-5'
                />
                <p className="font-bold text-lg">{item.name}</p>
                <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                <div className="mt-4 mb-4 flex justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#A9C8C1] flex items-center justify-center">
                    <span className="text-2xl text-black">“</span>
                  </div>
                </div>
                <p className="text-sm leading-relaxed font-medium">{item.text}</p>
              </motion.div>
              ))}
           </motion.div>
        </motion.div>          
        <Footer 
          showForm={true} 
                  footer={global?.data?.Footer}     
                  faq={global?.data?.Faqs}             
          data={{ title: 'Start Your Hair Regrowth Journey Today', 
          desc: 'Personalized treatment plans from board- certified doctors to help you regain thicker, healthier hair.' }} 
        />
      </Container>
    </div>
  );
}
