"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useTranslation } from "react-i18next";

const linePath = "M400 0 C450 300 200 700 450 1100 C700 1500 300 1900 450 2300";

const Products = () => {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement | null>(null);

  const products = [
    {
      key: "matches",
      top: 250,
      side: "left",
      image: "/images/mathes.png",
      color: "#d97706",
    },
    {
      key: "lighters",
      top: 900,
      side: "right",
      image: "/images/lighters.png",
      color: "#e25822",
    },
    {
      key: "coal",
      top: 1550,
      side: "left",
      image: "/images/charkles.png",
      color: "#3f3f46",
    },
  ];

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  return (
    <section
      ref={ref}
      id="products"
      className="relative w-full min-h-[2600px] bg-[#fafafa] overflow-hidden"
    >
      <motion.svg
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[2600px]"
        viewBox="0 0 800 2600"
        preserveAspectRatio="xMidYMin slice"
      >
        <motion.path
          d={linePath}
          stroke="#d97706"
          strokeWidth={10}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength }}
          fill="none"
        />
      </motion.svg>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1 h-1 bg-orange-400 rounded-full blur-[2px]"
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
            style={{
              left: `${50 + Math.random() * 20}%`,
              bottom: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {products.map((item) => (
          <motion.div
            key={item.key}
            className={`absolute max-w-md ${
              item.side === "left" ? "left-[6%]" : "right-[6%]"
            }`}
            style={{ top: item.top }}
            initial={{ opacity: 0, x: item.side === "left" ? -120 : 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ amount: 0.4, once: false }}
          >
            <div className="flex flex-col items-center gap-4">
              <motion.img
                src={item.image}
                alt={t(`products_section.${item.key}_title`)}
                className="max-h-48 object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.25)]"
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />

              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, ease: "easeOut", delay: 0.2 }}
              >
                <h3
                  className="text-2xl font-extrabold mb-2"
                  style={{ color: item.color }}
                >
                  {t(`products_section.${item.key}_title`)}
                </h3>

                <p className="text-sm md:text-base text-[#444] leading-relaxed">
                  {t(`products_section.${item.key}_desc`)}
                </p>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Products;
