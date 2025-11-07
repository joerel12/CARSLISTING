// src/components/LuxuryHero.jsx
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";


const slides = [
  {
    id: 1,
    title: "Premium Cars For Your Lifestyle",
    subtitle: "Drive the future of luxury and performance",
    cta: "Explore Cars",
    image: "https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&w=1600"
  },
  {
    id: 2,
    title: "Arrive In Style",
    subtitle: "Handpicked premium vehicles for every journey",
    cta: "View Fleet",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: 3,
    title: "Unmatched Comfort & Performance",
    subtitle: "Book a drive that you'll remember",
    cta: "Book Now",
    image: "https://images.unsplash.com/photo-1542367597-6c2b0f3b3b1b?auto=format&fit=crop&w=1600&q=80"
  },
];

export default function LuxuryHero({ onPrimaryCta }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    start();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  function start() {
    stop();
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5000);
  }
  function stop() {
    if (timerRef.current) clearInterval(timerRef.current);
  }

  function goPrev() {
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }
  function goNext() {
    setIndex((i) => (i + 1) % slides.length);
  }
  function onDot(i) {
    setIndex(i);
  }

  // touch handlers for swipe
  function onTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchMove(e) {
    touchEndX.current = e.touches[0].clientX;
  }
  function onTouchEnd() {
    const dx = touchEndX.current - touchStartX.current;
    if (Math.abs(dx) > 50) {
      if (dx > 0) goPrev();
      else goNext();
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  }

  return (
    <section className="relative w-full select-none">
      <div
        className="h-[520px] md:h-[640px] w-full overflow-hidden relative rounded-b-3xl"
        onMouseEnter={stop}
        onMouseLeave={start}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-transform duration-700 ease-out ${
              i === index ? "translate-x-0 z-10" : i < index ? "-translate-x-full z-0" : "translate-x-full z-0"
            }`}
            aria-hidden={i !== index}
          >
            <img
              src={s.image}
              alt={s.title}
              className="object-cover w-full h-full brightness-75"
              style={{ filter: "contrast(1.02)" }}
            />
            {/* overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black/60"></div>

            {/* content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight drop-shadow-lg">{s.title}</h2>
              <p className="mt-3 max-w-2xl text-sm md:text-lg text-gray-200">{s.subtitle}</p>

              <div className="mt-6">
                <button
                  onClick={() => onPrimaryCta?.(s)}
                  className="bg-gradient-to-r from-yellow-500 to-yellow-400 text-black px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-[1.02] transition"
                >
                  {s.cta}
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Prev / Next buttons */}
        {/* Previous button */}
<button
  aria-label="Previous slide"
  onClick={goPrev}
  className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/50 
             text-yellow-400 hover:text-yellow-200 hover:bg-black/70 
             p-4 md:p-5 rounded-full shadow-xl z-20 
             hover:scale-110 transition-transform"
>
  <ArrowLeft className="w-7 h-7 md:w-9 md:h-9" />
</button>

{/* Next button */}
<button
  aria-label="Next slide"
  onClick={goNext}
  className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/50 
             text-yellow-400 hover:text-yellow-200 hover:bg-black/70 
             p-4 md:p-5 rounded-full shadow-xl z-20 
             hover:scale-110 transition-transform"
>
  <ArrowRight className="w-7 h-7 md:w-9 md:h-9" />
</button>


        {/* Dots */}
        <div className="absolute left-0 right-0 bottom-6 flex justify-center gap-2 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => onDot(i)}
              className={`w-3 h-3 rounded-full transition ${
                i === index ? "bg-yellow-400 scale-110" : "bg-white/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
