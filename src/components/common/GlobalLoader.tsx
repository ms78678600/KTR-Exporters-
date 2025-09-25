import { motion } from "framer-motion";
import planeLoader from "../../assets/animation/loading-plane.json";
import Lottie from "lottie-react";

const GlobalLoader = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="flex h-dvh overflow-hidden items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center max-w-md"
      >
        <motion.h1
          className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold mb-8 leading-none tracking-tight"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{
            background: "linear-gradient(90deg, #3b82f6, #8b5cf6, #ef4444)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundSize: "200% 200%",
            animation: "gradientX 3s ease infinite",
          }}
        >
          KTR
        </motion.h1>

        <motion.p
          className="text-gray-300 text-4xl sm:text-5xl font-semibold"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          EXPORTS
        </motion.p>

        <motion.div
          className="inline-block mt-8"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Lottie
            animationData={planeLoader}
            loop
            autoplay
            className="w-[300px] object-contain -translate-1/2 absolute top-1/2 left-1/2 sm:w-[400px] md:w-[500px] lg:w-[600px] xl:w-[700px]"
          />
        </motion.div>
      </motion.div>

      <style>
        {`
          @keyframes gradientX {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
        `}
      </style>
    </motion.main>
  );
};

export default GlobalLoader;
