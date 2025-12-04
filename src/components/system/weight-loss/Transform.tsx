
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { scaleIn, slideIn } from "./First";

export const fadePop = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1 }
};

export default function Transform() {
   return (
     <div className='py-15 w-[90%] md:w-[45%] mx-auto'>
       <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="text-3xl text-white font-semibold leading-tight text-center">
          Ready to Transform Your Life?
       </motion.h2>    
      
<motion.div
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="text-sm text-white text-center mt-4 opacity-90">
         Join thousands who{"'"}ve already lost weight with our doctor-supervised program. Limited spots available this month.
       </motion.div>        
       
<motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="flex align-items justify-center flex-wrap gap-3 mt-7 mb-5">
            <Link
              className="
                flex items-center gap-2 text-white text-sm md:text-sm px-4 py-3 rounded-lg border border-transparent hover:-translate-y-0.5 transition-colors duration-200
                font-bold bg-[linear-gradient(101.03deg,#22C55E_0%,#16A34A_100%)]
               "
              target="_blank"
              href="https://intake.heroshealth.com/start-online-visit/sematirzintake"
            >Get Started Now</Link>
           <Link
               className="
                  flex items-center gap-2 text-white text-sm md:text-sm px-4 py-3 rounded-lg 
                  transition-transform duration-200 hover:-translate-y-0.5 border border-white
                  font-bold
                "
                target="_blank"
                href="https://intake.heroshealth.com/start-online-visit/sematirzintake"
           >Check Eligibility</Link>
        </motion.div>          
        <div className='flex items-center justify-center flex-wrap gap-3 mt-2'>
          {[
             '✅ 30-Day Money Back Guarantee', 
             '✅ Clinically Proven Medications',
             '✅ Board-Certified Doctors'
            ].map((k, i)=> (
               <span className='text-white text-xs' key={i}>{k}</span>
            ))
          }
        </div>          
     </div>  
   ) 
}