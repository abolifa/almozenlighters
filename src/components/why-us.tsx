import { motion } from "framer-motion";
import { ShieldCheck, Truck, Award, Cog } from "lucide-react";
import { useTranslation } from "react-i18next";

const WhyUs = () => {
  const { t } = useTranslation();

  const items = [
    {
      icon: ShieldCheck,
      title: t("why_us.items.quality_title"),
      desc: t("why_us.items.quality_desc"),
    },
    {
      icon: Truck,
      title: t("why_us.items.shipping_title"),
      desc: t("why_us.items.shipping_desc"),
    },
    {
      icon: Cog,
      title: t("why_us.items.specialty_title"),
      desc: t("why_us.items.specialty_desc"),
    },
    {
      icon: Award,
      title: t("why_us.items.experience_title"),
      desc: t("why_us.items.experience_desc"),
    },
  ];

  return (
    <section
      id="why"
      className="relative w-full py-28 bg-linear-to-b from-white to-[#f7f7f7] text-[#1a1a1a] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.2]"
        style={{ backgroundImage: "url('/images/white-rock.jpg')" }}
      />

      {[...Array(12)].map((_, i) => (
        <motion.img
          key={i}
          src="/images/spark.png"
          className="pointer-events-none absolute w-12 opacity-40"
          initial={{ opacity: 0, y: 20, x: 0, scale: 0.7 }}
          whileInView={{
            opacity: [0.2, 0.6, 0],
            y: [-20 - i * 8, -120 - i * 12],
            x: [-30 + i * 4, -10 + i * 2],
            rotate: [0, 20, -15, 0],
            scale: [0.7, 1, 0.5],
          }}
          transition={{
            duration: 7 + i * 0.8,
            repeat: Infinity,
            delay: i * 0.4,
          }}
          style={{
            top: `${20 + i * 6}%`,
            left: `${10 + i * 5}%`,
          }}
        />
      ))}

      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            {t("why_us.title")}
          </h2>

          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-16">
            {t("why_us.subtitle")}
          </p>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-4">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.2 }}
                className="text-center p-6 bg-white rounded-3xl shadow-lg border border-gray-100 hover:shadow-amber-200/50 transition-all"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-amber-100 text-amber-600 shadow-inner">
                    <Icon size={32} />
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.35 }}
        transition={{ duration: 2 }}
        className="absolute bottom-0 left-0 right-0 h-40 bg-amber-400 blur-[80px]"
      />
    </section>
  );
};

export default WhyUs;
