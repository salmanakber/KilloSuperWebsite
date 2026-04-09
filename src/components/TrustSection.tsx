import { motion } from "motion/react";

const stats = [
  { label: "Active Users", value: "200K+" },
  { label: "Services Provided", value: "1.2M+" },
  { label: "Partner Stores", value: "5,000+" },
  { label: "Cities Covered", value: "150+" }
];

export default function TrustSection() {
  return (
    <section className="py-16 bg-white/50 border-y border-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center relative group"
            >
              <div className="absolute inset-0 bg-seagreen-main/5 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-3xl -z-10" />
              <p className="text-4xl lg:text-5xl font-display font-semibold text-seagreen-dark mb-2 tracking-tighter">{stat.value}</p>
              <p className="text-slate-400 font-semibold uppercase tracking-[0.2em] text-[10px]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
