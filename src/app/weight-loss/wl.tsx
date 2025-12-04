'use client'

import Header from "@/components/system/Header";
import Footer from "@/components/system/Footer";
import First, { fadePop, MotionImage, scaleIn, slideIn } from "@/components/system/weight-loss/First";
import Solutions from "@/components/system/weight-loss/Solutions";
import { ReactNode } from "react";
import Transform from "@/components/system/weight-loss/Transform";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import SuccessStories from "@/components/system/weight-loss/SuccessStories";
import RealCustomers from "@/components/system/weight-loss/RealCustomers";
import { CmsMainProps } from "@/var/cms";

interface ContainerProps {
  children: ReactNode;
}

function Container({ children }: ContainerProps) {
  return (
    <main className="mx-auto max-w-7xl w-full px-4 md:px-6 lg:px-8">
      {children}
    </main>
  );
}

export default function Wl({ data, global }: CmsMainProps) {
  return (
    <div>
      <Header header={global?.data?.Header} />
      <Container><First /></Container>    
      <div className='bg-[#F8F9FA] mt-25 mb-25'>
        <Container><SuccessStories /></Container>
      </div>      
      <Container><Solutions /> </Container>
      <div className='bg-[linear-gradient(101.03deg,#1A1A1A_0%,#2C2C2C_100%)] mt-25'>
        <Container><Transform /></Container>
      </div>
      <Container>
         <div className='mt-20 px-1 md:px-10'>
                  <motion.h4
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="text-3xl md:text-5xl font-semibold leading-tight">
              How It Works
            </motion.h4>
            <motion.div   variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="text-sm md:text-base mt-5 mb-4">
                Our advanced formula targets multiple weight loss barriers:
            </motion.div>  
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-9">
              {[
                {
                  title: 'Reduces hunger',
                  desc: 'Helps control calorie intake.',
                  src: '/htpw1.avif'
                },
                {
                  title: 'Enhances fat breakdown',
                  desc: 'Helps control calorie intake.',
                  src: '/htpw2.avif'
                },
                {
                  title: 'Reduces hunger',
                  desc: 'Helps control calorie intake.',
                  src: '/htpw3.avif'
                },                
                {
                  title: 'Reduces hunger',
                  desc: 'Helps control calorie intake.',
                  src: '/htpw4.avif'
                }

              ].map((k, i)=> (
                 <div key={i} className='flex flex-col justify-between bg-[#F7F7F7] outline p-4 rounded-2xl outline-gray-200'>
                    <div>
                      <motion.h5
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className='font-bold text-lg'>{k.title}</motion.h5>
                      <motion.p
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className='font-base'>{k.desc}</motion.p>
                    </div>
                    <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}

                      width={200}
                      height={200}
                      src={k.src}
                      alt={k.src.split('.')[0].slice(1)}
                      className='w-full h-auto mx-auto mt-5'
                    />  
                 </div>
              ))}
            </div>
         </div>
      </Container>
      <Container><RealCustomers /></Container>
      <Container>
        
        <Footer 
          footer={global?.data?.Footer}     
          faq={global?.data?.Faqs}        
          showForm={true} 
          data={{ title: 'Start Your Weight Loss Journey Today', 
          desc: `Join 25,000+ people who've lost weight with our doctor-supervised program. Get started in under 5 minutes.` }} 
        />
      </Container>  
    </div>
  );
}
