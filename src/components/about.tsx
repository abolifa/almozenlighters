import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();
  return (
    <section
      id="about"
      className="relative w-full py-28 bg-[#fafafa] text-[#1a1a1a] overflow-hidden"
    >
      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center md:text-start"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
              {t("about.title")}
            </h2>
            <h3 className="text-amber-600 text-2xl md:text-3xl font-semibold mb-6">
              {t("about.subtitle")}
            </h3>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              {t("about.description_1")}
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mt-6">
              {t("about.description_2")}
            </p>
            <a
              href="#products"
              className="mt-10 inline-block px-10 py-4 rounded-full bg-amber-500 hover:bg-amber-600 text-white font-semibold shadow-lg transition-all"
            >
              {t("about.button_products")}
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-amber-300/20">
              <img
                src="/images/about.webp"
                alt={t("about.title")}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-10 left-0 right-0 h-24 bg-gray-800 blur-[80px] opacity-40"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
