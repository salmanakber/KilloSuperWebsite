import { motion } from "motion/react";
import { Download, Search, Pill, Wrench, Car, ShoppingBasket, Utensils, Settings, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden section-gradient">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-seagreen-light/10 to-transparent blur-[120px] rounded-full opacity-30" />
      <div className="absolute -bottom-24 -left-24 -z-10 w-[500px] h-[500px] bg-seagreen-dark/5 blur-[120px] rounded-full opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-seagreen-main/5 text-seagreen-dark text-xs font-semibold uppercase tracking-widest mb-8 border border-seagreen-main/10">
              <span className="w-1.5 h-1.5 rounded-full bg-seagreen-main animate-pulse" />
              New Beta now available
            </div>
            <h1 className="text-6xl lg:text-8xl leading-[1.05] mb-8 font-display font-semibold">
              Empower Your <span className="text-gradient">Lifestyle</span> For A Brighter Future.
            </h1>
            <p className="text-xl text-slate-500 mb-12 max-w-xl leading-relaxed font-light">
              Super Killo is the ultimate multi-service ecosystem. From healthcare to transportation, we bring the world's essential services to your pocket.
            </p>
            
            <div className="flex flex-wrap gap-6 items-center">
              <a href="#download" className="btn-primary flex items-center gap-3">
                <Download size={22} />
                Get Started Now
              </a>
              <div className="flex items-center gap-6 px-5 py-3 rounded-3xl bg-white/40 backdrop-blur-sm border border-slate-100 shadow-soft">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`} 
                      alt="User" 
                      className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div className="text-xs font-medium text-slate-400">
                  <span className="text-slate-900 font-semibold block text-base">200K+</span> 
                  Active Users
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Phone Mockup Glow */}
            <div className="absolute inset-0 bg-seagreen-main/20 blur-[120px] rounded-full -z-10 animate-pulse" />
            
            {/* Phone Mockup */}
            <div className="relative mx-auto w-[280px] h-[580px] bg-slate-900 rounded-[3rem] border-[6px] border-slate-800 shadow-premium overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20" />
              
              {/* App Content Simulation */}
              <div className="h-full bg-white p-5 pt-12">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-seagreen-main rounded-lg flex items-center justify-center text-white font-bold text-lg italic">K</div>
                    <span className="text-xs font-bold text-slate-900">Super Killo</span>
                  </div>
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-slate-300" />
                  </div>
                </div>

                <div className="relative mb-6">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Search size={12} />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Search for services..." 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2 pl-9 text-[10px] text-slate-600 focus:outline-none"
                    readOnly
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-gradient-to-br from-seagreen-main to-seagreen-dark rounded-2xl p-3 text-white shadow-lg shadow-seagreen-main/20">
                    <Pill size={16} className="mb-2" />
                    <p className="text-[10px] font-bold">Pharmacy</p>
                    <p className="text-[7px] opacity-80">Order Medicine</p>
                  </div>
                  <div className="bg-slate-900 rounded-2xl p-3 text-white shadow-lg">
                    <Wrench size={16} className="mb-2 text-seagreen-light" />
                    <p className="text-[10px] font-bold">Mechanic</p>
                    <p className="text-[7px] opacity-80">Book Repair</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-slate-900">Popular Services</p>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { icon: <Car size={14} />, label: 'Ride' },
                      { icon: <ShoppingBasket size={14} />, label: 'Grocery' },
                      { icon: <Utensils size={14} />, label: 'Food' },
                      { icon: <Settings size={14} />, label: 'Parts' }
                    ].map((item, i) => (
                      <div key={i} className="flex flex-col items-center gap-1">
                        <div className="w-10 h-10 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-slate-600">
                          {item.icon}
                        </div>
                        <span className="text-[7px] text-slate-500">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 bg-slate-50 rounded-2xl p-3 border border-slate-100">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-[10px] font-bold text-slate-900">Recent Order</p>
                    <span className="text-[8px] text-seagreen-main font-bold">Track</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                      <Pill size={14} className="text-seagreen-main" />
                    </div>
                    <div>
                      <p className="text-[9px] font-bold">Paracetamol 500mg</p>
                      <p className="text-[7px] text-slate-400">Arriving in 12 mins</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-seagreen-main/10 rounded-full flex items-center justify-center text-seagreen-main">
                  <Play size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Quick Demo</p>
                  <p className="text-[10px] text-slate-500">Watch how it works</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
