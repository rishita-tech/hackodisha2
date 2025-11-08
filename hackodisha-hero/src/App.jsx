//  import React from "react";
// import { motion } from "framer-motion";

// export default function HeroSection() {
//     return (
//         <section className="relative flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gradient-to-br from-white to-[#f5f3ff] overflow-hidden">
//             {/* Background Curves (Optional) */}
//             <div className="absolute top-0 left-0 w-full h-full bg-[url('/assets/bg-shape.svg')] bg-no-repeat bg-cover opacity-10"></div>

//             {/* Logo */}
//             <img
//                 src="/logo.svg"
//                 alt="Hack Odisha 5 Logo"
//                 className="absolute top-6 left-6 w-32 md:w-40"
//             />

//             {/* Navbar (Simple version) */}
//             <nav className="absolute top-6 right-6 flex gap-6 text-gray-700 text-sm md:text-base font-medium">
//                 <a href="#home" className="hover:text-purple-700">Home</a>
//                 <a href="#about" className="hover:text-purple-700">About us</a>
//                 <a href="#contact" className="hover:text-purple-700">Contact us</a>
//                 <a href="#timeline" className="hover:text-purple-700">Timeline</a>
//                 <button className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full border border-purple-300 hover:bg-purple-200 transition">
//                     Join Discord
//                 </button>
//             </nav>

//             {/* Main Text */}
//             <motion.div
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6 }}
//                 className="z-10 mt-24 md:mt-40"
//             >
//                 <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900">
//                     HACK ODISHA
//                 </h1>
//                 <p className="text-lg sm:text-xl text-gray-700 mt-2">
//                     06–07<sup>th</sup>, September 2025
//                 </p>

//                 {/* 5.0 Badge */}
//                 <div className="absolute right-10 top-[45%] bg-gray-100 border border-gray-300 px-3 py-1 rounded-md text-xl font-semibold shadow-sm">
//                     5.0
//                 </div>

//                 {/* Laptop Character (left) */}
//                 <img
//                     src="/laptop.png"
//                     alt="Laptop mascot"
//                     className="absolute left-6 bottom-20 w-28 sm:w-36"
//                 />

//                 {/* Button hand + Devfolio button */}
//                 <div className="mt-10 relative inline-block">
//                     <img
//                         src="/button.png"
//                         alt="Hand icon"
//                         className="absolute -top-16 left-1/2 -translate-x-1/2 w-16 sm:w-20"
//                     />
//                     <button className="bg-yellow-400 hover:bg-yellow-500 transition text-gray-900 font-semibold px-8 py-3 rounded-full shadow-lg flex items-center justify-center">
//                         <img
//                             src="/imadev.png"
//                             alt="Devfolio"
//                             className="w-5 h-5 mr-2"
//                         />
//                         Apply with Devfolio
//                     </button>
//                 </div>

//                 {/* Bottom badge */}
//                 <div className="mt-6">
//                     <span className="bg-purple-100 text-purple-700 font-semibold text-sm px-4 py-1 rounded-full border border-purple-300">
//                         I’M A DEVELOPER
//                     </span>
//                 </div>
//             </motion.div>

//             {/* Bottom-right robot image */}
//             <img
//                 src="/laptop2.png"
//                 alt="Robot mascot"
//                 className="absolute bottom-8 right-8 w-16 sm:w-20"
//             />
//         </section>
//     );
// }
// import React from "react";
// import { motion } from "framer-motion";

// export default function HeroSection() {
//   return (
//     <section className="relative flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gradient-to-br from-white to-[#f5f3ff] overflow-hidden font-sans">
      
//       {/* Background Curve */}
//       <div className="absolute top-0 left-0 w-full h-full bg-[url('/bg-shape.svg')] bg-no-repeat bg-cover opacity-10"></div>

//       {/* Logo */}
//       <img
//         src="/logo.svg"
//         alt="Hack Odisha 5 Logo"
//         className="absolute top-6 left-6 w-32 sm:w-36 md:w-40"
//       />

//       {/* Navbar */}
//       <nav className="absolute top-6 right-6 flex flex-wrap items-center justify-end gap-4 sm:gap-6 text-gray-700 text-sm md:text-base font-medium">
//         <a href="#home" className="hover:text-purple-700 transition">Home</a>
//         <a href="#about" className="hover:text-purple-700 transition">About us</a>
//         <a href="#contact" className="hover:text-purple-700 transition">Contact us</a>
//         <a href="#timeline" className="hover:text-purple-700 transition">Timeline</a>
//         <button className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full border border-purple-300 hover:bg-purple-200 transition">
//           Join Discord
//         </button>
//       </nav>

//       {/* Main Hero Content */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.7 }}
//         className="z-10 mt-28 md:mt-40 relative"
//       >
//         {/* Title */}
//         <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-wide">
//           HACK ODISHA
//         </h1>

//         {/* Date */}
//         <p className="text-lg sm:text-xl text-gray-700 mt-2 font-medium">
//           06–07<sup>th</sup>, September 2025
//         </p>

//         {/* 5.0 Badge */}
//         <div className="absolute right-[-3rem] sm:right-[-4rem] top-1/2 transform -translate-y-1/2 bg-gray-100 border border-gray-300 px-3 py-1 rounded-md text-xl font-semibold shadow-md">
//           5.0
//         </div>

//         {/* Laptop mascot (bottom-left) */}
//         <img
//           src="/laptop.png"
//           alt="Laptop mascot"
//           className="absolute left-[-3rem] sm:left-[-4rem] bottom-10 w-24 sm:w-32 md:w-36"
//         />

//         {/* Button + Hand */}
//         <div className="mt-12 relative inline-block">
//           <img
//             src="/hand.png"
//             alt="Hand icon"
//             className="absolute -top-20 left-1/2 -translate-x-1/2 w-16 sm:w-20"
//           />
//           <button className="bg-yellow-400 hover:bg-yellow-500 transition text-gray-900 font-semibold px-8 py-3 rounded-full shadow-lg flex items-center justify-center">
//             <img
//               src="/devfolio.png"
//               alt="Devfolio icon"
//               className="w-5 h-5 mr-2"
//             />
//             Apply with Devfolio
//           </button>
//         </div>

//         {/* Bottom-left “I’m a Developer” */}
//         <div className="absolute left-[-2rem] sm:left-[-3rem] bottom-[-4rem] rotate-[-10deg]">
//           <span className="bg-purple-100 text-purple-700 font-semibold text-sm px-4 py-1 rounded-full border border-purple-300 shadow-sm">
//             I’M A DEVELOPER
//           </span>
//         </div>
//       </motion.div>

//       {/* Bottom-right robot */}
//       <img
//         src="/laptop2.png"
//         alt="Robot mascot"
//         className="absolute bottom-8 right-8 w-16 sm:w-20"
//       />
//     </section>
//   );
// }
import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gradient-to-br from-[#e0e0ff] via-[#f3e8ff] to-white overflow-hidden font-sans">
      
      {/* Background Shape */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/bg-shape.svg')] bg-no-repeat bg-cover opacity-20 pointer-events-none"></div>

      {/* Logo */}
      <img
        src="/logo.svg"
        alt="Hack Odisha 5 Logo"
        className="absolute top-6 left-6 w-32 sm:w-36 md:w-40"
      />

      {/* Navbar */}
      <nav className="absolute top-6 right-6 flex flex-wrap items-center justify-end gap-4 sm:gap-6 text-gray-700 text-sm md:text-base font-medium">
        <a href="#home" className="hover:text-purple-700 transition">Home</a>
        <a href="#about" className="hover:text-purple-700 transition">About us</a>
        <a href="#contact" className="hover:text-purple-700 transition">Contact us</a>
        <a href="#timeline" className="hover:text-purple-700 transition">Timeline</a>
        <button className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full border border-purple-300 hover:bg-purple-200 transition">
          Join Discord
        </button>
      </nav>

      {/* Hero Section Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="z-10 mt-28 md:mt-40 relative"
      >
        {/* Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-wide">
          HACK ODISHA
        </h1>

        {/* Date */}
        <p className="text-lg sm:text-xl text-gray-700 mt-2 font-medium">
          06–07<sup>th</sup>, September 2025
        </p>

        {/* 5.0 Badge */}
        <div className="absolute right-[-3rem] sm:right-[-4rem] top-1/2 transform -translate-y-1/2 bg-gray-100 border border-gray-300 px-3 py-1 rounded-md text-xl font-semibold shadow-md">
          5.0
        </div>

        {/* Laptop Mascot */}
        <img
          src="/laptop.png"
          alt="Laptop mascot"
          className="absolute left-[-3rem] sm:left-[-4rem] bottom-10 w-24 sm:w-32 md:w-36"
        />

        {/* Apply Button + Hand */}
        <div className="mt-12 relative inline-block">
          <img
            src="/hand.png"
            alt="Hand icon"
            className="absolute -top-20 left-1/2 -translate-x-1/2 w-16 sm:w-20"
          />
          <button className="bg-yellow-400 hover:bg-yellow-500 transition text-gray-900 font-semibold px-8 py-3 rounded-full shadow-lg flex items-center justify-center">
            <img
              src="/devfolio.png"
              alt="Devfolio icon"
              className="w-5 h-5 mr-2"
            />
            Apply with Devfolio
          </button>
        </div>

        {/* “I’m a Developer” Badge */}
        <div className="absolute left-[-2rem] sm:left-[-3rem] bottom-[-4rem] rotate-[-10deg]">
          <span className="bg-purple-100 text-purple-700 font-semibold text-sm px-4 py-1 rounded-full border border-purple-300 shadow-sm">
            I’M A DEVELOPER
          </span>
        </div>
      </motion.div>

      {/* Robot Mascot */}
      <img
        src="/laptop2.png"
        alt="Robot mascot"
        className="absolute bottom-8 right-8 w-16 sm:w-20"
      />
    </section>
  );
}