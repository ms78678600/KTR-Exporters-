import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch((error) => {
        console.log("Video autoplay failed:", error);
      });
    }
  }, []);

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/src/assets/video/banner video 1.MP4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/40"></div>

      {/* Text & CTA Overlay */}
      <div className="absolute inset-0 flex items-center p-8">
        <div className="text-white max-w-4xl animate-fade-in-up w-full">
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold mb-8 leading-none tracking-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-red-500 bg-clip-text text-transparent animate-gradient-x">
              CREATE
            </span>
            <br />
            <span className="text-white animate-slide-in-left">YOUR</span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-red-500 bg-clip-text text-transparent animate-gradient-x">
             SIGNATURE
            </span>
          </h1>

          

          {/* CTA Buttons (do not change this block) */}
          <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
            <Link to="/products" className="bg-[#0a174e] text-white px-8 py-2 text-center rounded-md border-2 border-[#0a174e] text-lg md:text-xl transition hover:bg-[#0a174e]/90 focus:outline-none w-full md:w-auto shadow-lg">
              Shop Now
            </Link>
            <button className="bg-white/90 text-[#0a174e] px-8 py-2 rounded-md border-2 border-white text-lg md:text-xl transition hover:bg-white focus:outline-none w-full md:w-auto shadow-lg">
              <Link to="/customize-order">Customize Order</Link>
            </button>
          </div>
          {/* END CTA */}
        </div>
      </div>
    </section>
  );
};

export default Hero;
