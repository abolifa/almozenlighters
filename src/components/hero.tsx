import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

const Hero = () => {
  const { t } = useTranslation();
  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden bg-black text-white"
    >
      {/* BACKGROUND IMAGE */}
      <div
        className="
    absolute inset-0 
    bg-cover bg-center bg-no-repeat 
    scale-105 
    brightness-[0.55]
  "
        style={{
          backgroundImage: "url('/images/bg.jpeg')",
        }}
      ></div>
      <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/50 to-black/90" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(35)].map((_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 0],
              y: [-20, -200],
              x: Math.random() * 100 - 50,
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
            }}
            className="absolute bottom-0 left-1/2 w-1 h-1 bg-orange-400 rounded-full blur-[2px]"
          />
        ))}
      </div>
      <div className="relative z-10 h-full flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="p-10 md:p-16 flex flex-col items-center justify-center text-center"
        >
          <motion.img
            src="/meta/logo-icon-fire.png"
            alt={t("hero.title")}
            className="w-32 h-auto mx-auto mb-2 drop-shadow-[0_0_15px_rgba(255,140,0,0.7)]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          />
          <motion.h1
            className="text-2xl md:text-4xl font-black leading-[1.2]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.2 }}
          >
            {t("hero.title")}
            <br />
            <span className="text-orange-400 text-xl md:text-2xl font-light">
              {t("hero.subtitle")}
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1.1 }}
            className="mt-3 text-lg md:text-xl text-gray-200"
          >
            {t("hero.description")}
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1.1 }}
          >
            <a
              href="#about"
              className="px-12 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-lg shadow-lg shadow-orange-500/30 transition-all"
            >
              {t("hero.button_more")}
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white"
      >
        <ChevronDown className="w-10 h-10" />
      </motion.div>
    </section>
  );
};

export default Hero;
