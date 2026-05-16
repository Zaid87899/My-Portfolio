import { motion } from "framer-motion";
import { useMemo } from "react";
import React from "react";
import{ FaGithub , FaLinkedin , FaTwitter} from "react-icons/fa6";
import avator from "../assets/avator.png";


const socials = [
  {Icon : FaGithub, lable : "Github" , href : "https://github.com/Zaid87899"},
  {Icon : FaLinkedin, lable : "LinkedIn" , href : "https://www.linkedin.com/in/mdzaid26/"},
  {Icon : FaTwitter, lable : "Twitter" , href : "https://twitter.com"},
]


const glowVariants = {
  initial : {scale:1 , y:0, filter : "drop-shadow(0 0 0 rgba(0,0,0,0,))"},
  hover : {
    scale : 1.2 , y : -3,
    filter : "drop-shadow(0 0 8px rgba(13,88,204,0.9)) drop-shadow(0 0 18px rgba(16,185,129,0.8))",
    transition : {type : "spring" , stiffness : 300, damping : 15}
  },
  tap : {scale : 0.9 , y : 0 , transition : {duration : 0.08}}
}


export default function Home(){
  const roles = useMemo(()=>["FRONTEND DEVELOPER","SOFTWARE ENGINEER"],[])

  const [index,setIndex]=React.useState(0);
  const[subIndex,setSubIndex]=React.useState(0);
  const[deleting,setDeleting]=React.useState(false);

  
  React.useEffect(()=>{
    const current=roles[index];
    const timeout = setTimeout(() => {
      if(!deleting && subIndex < current.length) setSubIndex( v => v+1);
      else if(!deleting && subIndex === current.length) setTimeout(() => setDeleting(true),1200);
      else if(deleting && subIndex > 0) setSubIndex(v => v-1);
      else if(deleting && subIndex === 0){setDeleting(false); setIndex(p => (p + 1) % roles.length);}
    
    } , deleting ? 40: 60)
    
    return() => clearTimeout(timeout);

  } , [subIndex , index , deleting , roles])

  return(
    <section id="home" className="w-full h-screen relative  overflow-hidden">
    <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2">
     <div className="flex flex-col justify-center h-full text-center lg:text-left relative">
      <div className="w-full lg:pr-24 mx-auto max-w-[48rem]">
        <motion.div 
        className=" mb-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-wide min-h-[1.6em]"
        initial = {{opacity:0 , y: 12}}
        animate = {{opacity:1 , y:0}}
        transition={{duration:0.6}}
        
        
        
        >

          <span>
            {roles[index].substring(0,subIndex)}
          </span >
          <span className="inline-block w-[2px] ml-1 bg-white animate-pulse align-middle"
          style={{height:"1em"}}>

          </span>
        </motion.div>

        <motion.h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text
        bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] drop-shadow-lg" 
        initial = {{opacity:0 , y: 40}}
        animate = {{opacity:1 , y:0}}
        transition={{duration:1}}
        >
          Hello I am 
          < br />
          <span className="text-white font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl lg:whitespace-nowrap">
            MD ZAID
          </span>
        </motion.h1>

        <motion.p className="mt-6 text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0"
        initial = {{opacity:0 , y: 20}}
        animate = {{opacity:1 , y:0}}
        transition={{duration:0.8 , delay:0.4}}
        >
          As a Front-end developer skilled in the HTML,CSS,JavaScript and React. I am currently expanding my skills in Full-Stak Web Development to create complete and scalable web application.
        </motion.p>

        <motion.div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-10"
        initial = {{opacity:0 }}
        animate = {{opacity:1}}
        transition={{duration:0.8 , delay:0.8}}
        
        >
          <a href="#projects"
          className="px-6 py-3 rounded-full font-medium text-lg text-white
          bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63]
          shadow-lg hover:scale-105 transition-all">View My Work</a>
          <a href="/my resume.pdf"
          download
          className="px-6 py-3 rounded-full font-medium text-lg text-black bg-white 
          hover:bg-gray-200
          shadow-lg hover:scale-105 transition-all">My Resume</a>
        </motion.div>

        <div className="mt-10 flex - gap-5 text-3xl justufy-center lg:justify-start">
          {socials.map(({Icon , lable , href}) => (
            <motion.a 
            href={href}
            key={lable}
            target="_blank"
            aria-label={lable}
            rel="noopener noreferrer"
            variants={glowVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              className="text-gray-300"
            
            
            >
              <Icon/>
            </motion.a>

          ))}
        </div>
      </div>

     </div>



     <div className="relative hidden lg:block">

      <motion.img src={avator} alt="MD ZAID " 
      className="absolute top-1/2 -translate-y-1/2 object-contain select-none pointer-events-none"
      style={{
        right :"-30px", width: "min(45vw , 780px)", maxHeight : "90vh"
      }}

      initial = {{opacity:0 , y: 40 , scale : 0.98}}
      animate = {{opacity:1 , y:0 , scale : 1}}
      transition={{duration:0.8 , delay:0.2}}
      
      
      />
     </div>
    </div>
    </section>
  )
}