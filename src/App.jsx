import React, { useState } from 'react'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import 'remixicon/fonts/remixicon.css'

const App = () => {
let [showContent, setShowContent] = useState(false)
useGSAP(()=>{
  const tl = gsap.timeline()

  tl.to(".vi-mask-group", {
    rotate: 10,
    duration:2,
    ease:"Power4.easeInOut",
    transformOrigin: "50% 50%"
  })
  .to(".vi-mask-group",{
    scale:10,
    duration:2,
    delay:-1.8,
    ease:"Expo.easeInOut",
    transformOrigin:"50% 50%",
    opacity:0,
    onUpdate: function(){
      if(this.progress() >= .9) {
        document.querySelector(".svg").remove();
        setShowContent(true);
        this.kill();
      }
    }
  })
});

useGSAP(()=>{

  
  const main = document.querySelector(".main");

  main?.addEventListener("mousemove", function(e){
    const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
    gsap.to(".main .text",{
      x: `${xMove * 0.4}%`,
    });
    gsap.to(".sky",{
      x: xMove,
    });
     gsap.to(".bg",{
      x: xMove,
    });
  });
},[showContent]);

  return (
    <>
    <div className='svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-[#000]'>
      <svg viewBox='0 0 800 600' preserveAspectRatio='xMidYMid slice'>
        <defs>
          <mask id='viMask'>
            <rect width="100%" height="100%" fill="black" />
            <g className='vi-mask-group'>
              <text
               x="50%"
               y="50%"
               fontSize="250"
               textAnchor='middle'
               fill='white'
               dominantBaseline='middle'
               fontFamily='Arial Black'
               >
                VI
               </text>
            </g>
          </mask>
        </defs>
        <image
        href='./bg.png'
        width="100%"
        height="100%"
        preserveAspectRatio='xMidYmid slice'
        mask='url(#viMask)'
        />
      </svg>
    </div>
    {showContent && (
      <div className='main w-full'>
        <div className='landing w-full h-screen bg-black'>
          <div className='navbar absolute top-0 left-0 z-[10] w-full py-5 px-5'>
            <div className='logo flex gap-8'>
              <div className='lines flex flex-col gap-[5px] '>
                <div className='line w-15 h-2 bg-white'></div>
                <div className='line w-8 h-2 bg-white'></div>
                <div className='line w-5 h-2 bg-white'></div>
              </div>
              <h3 className='text-4xl -mt-[5px] leading-none text-white'>Rockstar</h3>
            </div>
          </div>
          
          <div className='imagesdiv relative overflow-hidden w-full h-screen'>
            <img 
            className='absolute sky scale-[1.2] top-0 left-0 w-full h-full object-cover' 
            src="./sky.png" 
            alt="" 
            />
            <img 
            className='absolute bg scale-[1.2] top-0 left-0 w-full h-full object-cover' 
            src="./bg.png" 
            alt="" 
            />
             <div className='text text-white flex flex-col absolute top-4 font-bold left-1/2 -translate-x-1/2'>
              <h1 className='text-7xl leading-none -ml-20'>grand</h1>
              <h1 className='text-7xl leading-none ml-10'>theft</h1>
              <h1 className='text-7xl leading-none -ml-20'>auto</h1>
           </div>
            <img 
            className='absolute character -bottom-[62%] left-1/2 -translate-x-1/2 scale-[0.9]' 
            src="./girlbg.png" 
            alt="" 
            />
           
          </div>
          <div className='btmbar text-white absolute bottom-0 left-0 w-full py-10 px-10 bg-gradient-to-t from-black to-transparent'>
            <div className='flex gap-4 items-center'>
              <i className="text-3xl ri-arrow-down-line"></i>
              <h3 className='text-2xl font-[helvetica_Now_Display]'>Scroll Down</h3>
            </div>
            <img className='absolute h-[55px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[65px]' src="./ps5.png" alt="" />
          </div>
        </div>
        <div className='w-full h-screen px-10 flex items-center justify-center bg-black'>
          <div className='cntnr flex text-white w-full h-[80%] py-15'>
             <div className='limg relative w-1/2 h-full'>
            <img className='absolute scale=[1.3] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' 
            src="./imag.png" 
            alt="" />
          </div>
          <div className='rg'>
            <h1 className='text-8xl font-bold'>Still Running</h1>
            <h1 className='text-8xl font-bold'>Not Hunting</h1>
            <p>
              <p className='mt-3'>Lorem ipsum dolor, sit t eius numquam reprehenderit veritatis quas dolor voluptate animi in ipsa facilis, ad doloremque doloribus laboriosam, dolores quo dolorem ratione, tempora magnam!</p>
            </p>
            <p>
              <p className='mt-3'>Lorem ipsum dolor, sit amet consectetur adumquam reprehenderit veritatis quas dolor voluptate animi in ipsa facilis, ad doloremque doloribus laboriosam, dolores quo dolorem ratione, tempora magnam!</p>
            </p>
            <p>
              <p className='mt-3'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit eiam reprehenderit veritatis quas dolor voluptate animi in ipsa facilis, ad doloremque doloribus laboriosam, dolores quo dolorem ratione, tempora magnam!</p>
            </p>
            <button className='bg-yellow-500 px-10 py-10 text-black text-3xl mt-10'>Download Now</button>
          </div>
          </div>
        </div>
      </div>
      )}
    </>
  );
}

export default App
