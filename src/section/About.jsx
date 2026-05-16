import {motion} from "framer-motion";
import React from "react";
import p from "../assets/p.jpeg";

export default function About(){

  const stats = [
    {label : "Experience" , value : "Fresher"},
    {label : "Speciality", value : " Frontend Development"},
    {label : "Location", value : "India"},
  ];

  return(
    <section id="about"
    className="min-h-screen w-full flex items-center justify-center relative text-white overflow-hidden">
  

  <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-10 lg:px-12 py-20 flex flex-col gap-12">

  <motion.div className ="flex flex-col md:flex-row items-center md:items-stretch gap-8"
  initial={{ opacity: 0, y: 24 }}
 whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  //viewport={{ once: true , amount: 0.4 }}
  >
<motion.div className="relative w-[160px] h-[160px] md:w-[210px] md:h-[210px]
rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#1cd8d2]/20 to-[#302b63]/20 border-3 border-[#1cd8d2]/20">
  <img src={p} alt="Profile" className="absolute inset-0"/>
</motion.div>
<div></div>
<div className="flex-1 flex flex-col justify-center text-center md:text-left">
  <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent 
bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#1cd8d2]">MD ZAID </h2>

<p className="mt-2 text-lg sm:text-xl text-white/90 font-semibold">
Frontend Developer </p>

<p className="mt-4 text-gray-300 leading-relaxed text-base sm:text-lg max-w-2xl md:max-w-3xl">
  I am a passionate developer with experience in creating dynamic and responsive web applications. I specialize in JavaScript, React, and modern web technologies.
</p>
<div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-xl">
  {stats.map((item , i) => (
    <motion.div key={i} className="rounded-xl border border-white /10 bg-white/5 px-4 py-3 text-center"
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: i * 0.05 }}
    viewport={{ once: true , amount: 0.4 }}
    >
      <div className="text-sm text-gradient-300">{item.label}</div>
      <div className="text-2xl font- semibold">{item.value}</div>
    </motion.div>
  ))}
</div>

<div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
  < a href="#projects" className="inline-flex items-center justify-center rounded-lg bg-white text-black font-semibold px-5 py-3 hover:bg-gray-200 transition ">View Project</a>
  <a href = "#contact" className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white font-semibold px-5 py-3 hover:bg-white/20 transition ">Get in Touch</a>
</div>

</div>
  </motion.div>

  <motion.div className="text-center md:text-left"
  initial={{ opacity: 0, x: -30 }}
 whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true , amount: 0.4 }}
  >
    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3"> 
      About Me
    </h3>

    <p className="text-gray-300 leading-relaxed text-base sm:text-lg ">
      I am a passionate developer  in creating dynamic and responsive web applications. I specialize in JavaScript, React, and modern web technologies.
    </p>
  </motion.div>
  
</div>
  </section>
  )
}