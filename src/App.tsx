import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

// Particle structure for the "drift wishes" confetti
interface DriftBubble {
  id: number
  x: number // starting horizontal percentage offset (-50px to 50px)
  size: number // size in pixels
  color: string
  duration: number
}

// Predefined list of beautiful birthday wishes
const birthdayWishes = [
  "May the waves of life carry you to shores of success, good health, and infinite peace. Happy Birthday! 🌊",
  "Like the infinite sea, may your year ahead be full of boundless opportunities, discovery, and quiet calm. Have an amazing day! ✨",
  "Wishing you a horizon full of bright possibilities, warm sunshine, and gentle tides. Have a fantastic birthday! ☀️",
  "May this special day bring you endless laughter, beautiful moments, and all the dreams your heart desires. Cheers to you! 🥂",
  "May your journey be filled with gentle winds, clear skies, and a calm rhythm in the midst of any storm. Have a wonderful birthday! ⛵"
]

// Glassmorphism Floating Blessing Card component
function BlessingCard({ title, icon, description, bobY, duration }: { title: string; icon: string; description: string; bobY: number[]; duration: number }) {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 w-44 sm:w-48 text-center shadow-[0_8px_32px_rgba(0,0,0,0.1)] flex flex-col items-center justify-center select-none"
      animate={{ y: bobY }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      whileHover={{ scale: 1.05, borderColor: "rgba(255, 255, 255, 0.4)" }}
    >
      <span className="text-3xl mb-3">{icon}</span>
      <h3 className="font-sans font-semibold text-[16px] text-white mb-1">{title}</h3>
      <p className="font-sans text-[12px] text-white/80 leading-normal">{description}</p>
    </motion.div>
  )
}

// Navbar Component: Navigation pill fixed to the top with a top-glint CTA button
export function Navbar({ onMakeWish }: { onMakeWish: () => void }) {
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-50 pointer-events-none">
      <nav className="pointer-events-auto bg-white/70 backdrop-blur-md rounded-full border border-black/10 py-3 px-6 flex justify-between items-center shadow-sm">
        {/* Logo */}
        <a href="#" className="font-instrument text-[28px] tracking-tight text-[#1a1a1a] font-normal leading-none select-none hover:opacity-80 transition-opacity">
          dot.
        </a>

        {/* Links: Hidden on mobile, flex on desktop */}
        <div className="hidden md:flex items-center gap-10">
          {["Wishes", "Blessings", "Gallery", "Drift"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-sans text-[14px] text-[#1a1a1a] font-normal tracking-wide transition-opacity duration-300 hover:opacity-60"
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA Button ("Make a Wish") */}
        <button
          onClick={onMakeWish}
          className="group relative overflow-hidden bg-[#0871E7] rounded-full text-white font-sans text-[14px] font-medium py-2 px-5 cursor-pointer shadow-[inset_0_-4px_4px_rgba(255,255,255,0.39)] outline outline-1 outline-[#0871E7] outline-offset-[-1px] transition-transform duration-200 active:scale-95"
        >
          {/* Subtle top glint effect */}
          <div className="absolute w-[80%] h-4 left-[10%] top-[1px] bg-gradient-to-b from-[#DEF0FC] to-transparent rounded-[12px] transition-transform duration-300 origin-center scale-x-100 group-hover:scale-x-105 pointer-events-none" />
          <span className="relative z-10">Make a Wish</span>
        </button>
      </nav>
    </div>
  )
}

// Hero Component: Fullscreen HTML5 video background, headlines, and overlayed interactive components
export function Hero() {
  const [currentWish, setCurrentWish] = useState("")
  const [wishIndex, setWishIndex] = useState(0)
  const [isBottleOpen, setIsBottleOpen] = useState(false)
  const [bubbles, setBubbles] = useState<DriftBubble[]>([])

  // Color palette for the rising bubble particles
  const bubbleColors = ["#FFF", "#DEF0FC", "#0871E7", "#FFE6A7", "#FFB3C1", "#C084FC"]

  // Trigger floating bubble/star animation
  const spawnBubbles = () => {
    const newBubbles: DriftBubble[] = Array.from({ length: 18 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 160, // offset left and right
      size: Math.random() * 12 + 6, // 6px to 18px
      color: bubbleColors[Math.floor(Math.random() * bubbleColors.length)],
      duration: Math.random() * 1.5 + 1.2 // 1.2s to 2.7s
    }))
    setBubbles((prev) => [...prev, ...newBubbles])

    // Cleanup old bubbles after animation finishes
    setTimeout(() => {
      setBubbles((prev) => prev.slice(18))
    }, 3000)
  }

  const handleOpenBottle = () => {
    setIsBottleOpen(true)
    setCurrentWish(birthdayWishes[wishIndex])
    setWishIndex((prev) => (prev + 1) % birthdayWishes.length)
    spawnBubbles()
  }

  const handleNextWish = () => {
    setCurrentWish(birthdayWishes[wishIndex])
    setWishIndex((prev) => (prev + 1) % birthdayWishes.length)
    spawnBubbles()
  }

  return (
    <div className="relative w-full min-h-screen bg-[#F3F4ED] pt-28 pb-16 flex flex-col items-center justify-center overflow-hidden">
      {/* Video Background - retain exact waves coming video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260427_054418_a6d194f0-ac86-4df9-abe5-ded73e596d7c.mp4"
      />
      {/* Overlaid tint div */}
      <div className="absolute inset-0 bg-white/10 z-10 pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-20 pointer-events-none text-center px-4 max-w-5xl flex flex-col items-center justify-center">
        {/* Main Headline */}
        <motion.h1
          className="font-instrument text-[42px] md:text-[62px] lg:text-[78px] leading-[0.95] md:leading-[0.85] tracking-tight text-[#1a1a1a] mb-6 font-normal select-none"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          Happy Birthday! <br /> Waves of joy.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          className="font-sans text-[16px] md:text-[18px] text-[#1a1a1a]/85 leading-relaxed font-normal max-w-xl mx-auto mb-10 select-none"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          May your special day bring endless joy, success, and daily calm. Celebrate this beautiful rhythm of life.
        </motion.p>

        {/* Interactive Message in a Bottle / Wish Display (glassmorphic scroll style) */}
        <div id="wishes" className="pointer-events-auto relative mb-12 min-h-[140px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isBottleOpen ? (
              <motion.button
                key="bottle"
                onClick={handleOpenBottle}
                className="bg-white/10 backdrop-blur-xl border border-white/30 text-white font-sans text-[15px] font-semibold py-4 px-8 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.15)] flex items-center gap-3 cursor-pointer hover:bg-white/20 transition-all active:scale-95 duration-200"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                whileHover={{ y: -3 }}
              >
                <span>🍾</span> Open Message in a Bottle
              </motion.button>
            ) : (
              <motion.div
                key="scroll"
                className="bg-white/15 backdrop-blur-xl border border-white/20 p-6 sm:p-8 rounded-3xl max-w-md w-full shadow-[0_12px_40px_rgba(0,0,0,0.15)] text-center relative flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
              >
                <div className="text-3xl mb-3 select-none">📜</div>
                <p className="font-sans text-[15px] sm:text-[16px] text-white font-medium leading-relaxed mb-5">
                  "{currentWish}"
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={handleNextWish}
                    className="bg-[#0871E7] hover:bg-[#0760c4] text-white font-sans text-[13px] font-medium py-2 px-5 rounded-full cursor-pointer transition-colors shadow-sm"
                  >
                    Drift Another Wish
                  </button>
                  <button
                    onClick={() => setIsBottleOpen(false)}
                    className="bg-white/20 hover:bg-white/35 text-white font-sans text-[13px] font-medium py-2 px-5 rounded-full cursor-pointer transition-colors"
                  >
                    Close Bottle
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Drifting bubble particles */}
          <div className="absolute inset-0 pointer-events-none overflow-visible flex items-center justify-center">
            <AnimatePresence>
              {bubbles.map((bubble) => (
                <motion.div
                  key={bubble.id}
                  className="absolute rounded-full shadow-[0_2px_10px_rgba(255,255,255,0.4)]"
                  style={{
                    width: bubble.size,
                    height: bubble.size,
                    backgroundColor: bubble.color,
                  }}
                  initial={{ opacity: 1, y: 30, x: bubble.x }}
                  animate={{
                    opacity: 0,
                    y: -250,
                    x: bubble.x + (Math.random() - 0.5) * 50
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: bubble.duration, ease: "easeOut" }}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Floating Blessings Section */}
        <div id="blessings" className="pointer-events-auto flex flex-wrap justify-center gap-6 mt-6 max-w-4xl">
          <BlessingCard
            title="Joy"
            icon="🌟"
            description="Endless laughter, bright days, and memories to hold forever."
            bobY={[0, -12, 0]}
            duration={4}
          />
          <BlessingCard
            title="Success"
            icon="🍀"
            description="Reaching new heights, unlocking milestones, and path clearings."
            bobY={[0, -8, 0]}
            duration={4.5}
          />
          <BlessingCard
            title="Health"
            icon="🩺"
            description="Strength, vitality, peace of mind, and continuous wellness."
            bobY={[0, -15, 0]}
            duration={5}
          />
          <BlessingCard
            title="Serenity"
            icon="🌊"
            description="A quiet mind, calm reflection, and gentle waves in life's noise."
            bobY={[0, -10, 0]}
            duration={3.8}
          />
        </div>
      </div>
    </div>
  )
}

// Main App Component
export default function App() {
  const handleMakeWish = () => {
    // Scroll to the wishes bottle section smoothly
    const wishesEl = document.getElementById("wishes")
    if (wishesEl) {
      wishesEl.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }

  return (
    <div className="w-full min-h-screen relative bg-[#F3F4ED]">
      <Navbar onMakeWish={handleMakeWish} />
      <Hero />
    </div>
  )
}
