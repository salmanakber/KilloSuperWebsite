import { motion } from "motion/react";
import { Apple, Play } from "lucide-react";

export default function Download() {
  return (
    <section id="download" className="py-32 bg-seagreen-dark relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-seagreen-light/5 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl lg:text-7xl text-white mb-10 font-semibold tracking-tight">Ready to get started?</h2>
          <p className="text-seagreen-light/80 text-xl mb-16 max-w-2xl mx-auto font-light leading-relaxed">
            Download Super Killo today and experience the future of multi-service marketplaces. Available on all major platforms.
          </p>

          <div className="flex flex-wrap justify-center gap-8">
            <a href="#" className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold flex items-center gap-4 hover:bg-seagreen-light transition-all duration-500 shadow-premium hover:-translate-y-1">
              <Apple size={32} fill="currentColor" />
              <div className="text-left">
                <p className="text-[10px] uppercase opacity-60 leading-none font-bold tracking-widest mb-1">Download on the</p>
                <p className="text-2xl font-display">App Store</p>
              </div>
            </a>
            <a href="#" className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-4 hover:bg-slate-800 transition-all duration-500 shadow-premium hover:-translate-y-1 border border-white/10">
              <Play size={32} fill="currentColor" />
              <div className="text-left">
                <p className="text-[10px] uppercase opacity-60 leading-none font-bold tracking-widest mb-1">Get it on</p>
                <p className="text-2xl font-display">Google Play</p>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
