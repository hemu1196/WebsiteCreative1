import { useState, useEffect } from 'react'
import { motion } from 'motion/react'

// TypingMessages Component: Cycles through messages and styles text inside the phone overlay
export function TypingMessages() {
  const messages = ["Are you here?", "Yes, I am.", "Speak soon."]
  const [messageIndex, setMessageIndex] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let timer: number
    const currentFullText = messages[messageIndex]

    if (isDeleting) {
      // Deleting speed: 50ms
      if (currentText.length > 0) {
        timer = window.setTimeout(() => {
          setCurrentText((prev) => prev.slice(0, -1))
        }, 50)
      } else {
        // Finished deleting, move to next message
        setIsDeleting(false)
        setMessageIndex((prev) => (prev + 1) % messages.length)
      }
    } else {
      // Typing speed: 100ms
      if (currentText.length < currentFullText.length) {
        timer = window.setTimeout(() => {
          setCurrentText((prev) => prev + currentFullText[currentText.length])
        }, 100)
      } else {
        // Pause before deleting: 2000ms
        timer = window.setTimeout(() => {
          setIsDeleting(true)
        }, 2000)
      }
    }

    return () => window.clearTimeout(timer)
  }, [currentText, isDeleting, messageIndex])

  return (
    <div className="absolute left-[48.5%] md:left-[47.5%] lg:left-[48.5%] -translate-x-1/2 bottom-[32%] z-30 w-[110px] sm:w-[130px] flex justify-start text-left pointer-events-none">
      <p className="font-nokia text-[#2A3616] text-[10px] sm:text-[14px] leading-tight break-words min-h-[1.5em] w-full select-none">
        {currentText}
        <motion.span
          className="inline-block w-1.5 h-3 bg-[#2A3616] ml-1 align-middle"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        />
      </p>
    </div>
  )
}

// Navbar Component: Navigation pill fixed to the top with a top-glint CTA button
export function Navbar() {
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-50 pointer-events-none">
      <nav className="pointer-events-auto bg-white/70 backdrop-blur-md rounded-full border border-black/10 py-3 px-6 flex justify-between items-center shadow-sm">
        {/* Logo */}
        <a href="#" className="font-instrument text-[28px] tracking-tight text-[#1a1a1a] font-normal leading-none select-none hover:opacity-80 transition-opacity">
          dot.
        </a>

        {/* Links: Hidden on mobile, flex on desktop */}
        <div className="hidden md:flex items-center gap-10">
          {["Philosophy", "Trust", "Access", "Tribe"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-sans text-[14px] text-[#1a1a1a] font-normal tracking-wide transition-opacity duration-300 hover:opacity-60"
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA Button ("Link up") */}
        <button className="group relative overflow-hidden bg-[#0871E7] rounded-full text-white font-sans text-[14px] font-medium py-2 px-5 cursor-pointer shadow-[inset_0_-4px_4px_rgba(255,255,255,0.39)] outline outline-1 outline-[#0871E7] outline-offset-[-1px] transition-transform duration-200 active:scale-95">
          {/* Subtle top glint effect */}
          <div className="absolute w-[80%] h-4 left-[10%] top-[1px] bg-gradient-to-b from-[#DEF0FC] to-transparent rounded-[12px] transition-transform duration-300 origin-center scale-x-100 group-hover:scale-x-105 pointer-events-none" />
          <span className="relative z-10">Link up</span>
        </button>
      </nav>
    </div>
  )
}

// Hero Component: Fullscreen HTML5 video background, headlines, and overlayed message screen
export function Hero() {
  return (
    <div className="relative w-full min-h-screen bg-[#F3F4ED] pt-24 md:pt-32 flex flex-col items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260427_054418_a6d194f0-ac86-4df9-abe5-ded73e596d7c.mp4"
      />
      {/* Overlaid tint div */}
      <div className="absolute inset-0 bg-white/5 z-10 pointer-events-none" />

      {/* Hero Text and Interactive Overlay */}
      <div className="relative z-20 pointer-events-none text-center px-4 max-w-4xl flex flex-col items-center justify-center">
        {/* Main Headline */}
        <motion.h1
          className="font-instrument text-[38px] md:text-[56px] lg:text-[72px] leading-[0.9] md:leading-[0.85] tracking-tight text-[#1a1a1a] mb-6 font-normal"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          Short notes. <br /> Daily calm.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          className="font-sans text-[16px] md:text-[18px] text-[#1a1a1a]/70 leading-relaxed font-normal max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          Linked with a single anonymous peer. One message every day. A quiet rhythm in the digital noise.
        </motion.p>

        {/* TypingMessages component overlaps on the phone screen inside the video background */}
        <TypingMessages />
      </div>
    </div>
  )
}

// Main App component
export default function App() {
  return (
    <div className="w-full min-h-screen relative bg-[#F3F4ED]">
      <Navbar />
      <Hero />
    </div>
  )
}
