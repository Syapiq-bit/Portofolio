import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BlurText from './components/Blurtext';
import Hero from './components/Hero';
import AnimatedContent from './components/AnimatedContent';
import pict1 from '../src/assets/frend.jpg'



function App() {


  return ( 
    <>
    <div className="min-h-screen  font-sans">
      <AnimatedContent/>
    <Hero/>
    </div>
    {/* Tentang */}
    <div className="tentang mt-32 py-10 px-4 md:px-8">
      <div className="max-w-4xl mx-auto p-8 bg-zinc-200 rounded-xl shadow-2xl">
      <p className="text-3xl mb-8 font-extrabold text-zinc-800 border-b-2 border-zinc-400 pb-2">
       Tentang Saya
      </p>
      <div className="flex flex-col sm:flex-row items-start gap-10">
        <div className="flex-shrink-0 w-full sm:w-48">
          <img src={pict1} alt="Syafiq" className="w-48 h-48 rounded-xl object-cover shadow-lg mx-auto sm:mx-0 transition-transform duration-300 hover:scale-[1.02]"
           />
           </div>
              <div className="flex flex-col gap-4 text-zinc-700 w-full mt-4 sm:mt-0">
          <p className="text-lg md:text-xl font-medium">
            <span className="font-bold text-zinc-800 w-24 inline-block">Nama:</span> Syafiq labib
          </p>
          <p className="text-lg md:text-xl font-medium">
            <span className="font-bold text-zinc-800 w-24 inline-block">TTL:</span> Pasuruan, 29 Januari 2009
          </p>
          <p className="text-lg md:text-xl font-medium">
            <span className="font-bold text-zinc-800 w-24 inline-block">Alamat:</span> Tenggulunan, Tunggulwulung Pandaan
          </p>
        </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default App;
