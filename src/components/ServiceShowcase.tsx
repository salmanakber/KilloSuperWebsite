import { motion } from "motion/react";
import { Pill, Search, MapPin, Wrench, Settings, ShoppingCart, Star } from "lucide-react";

export default function ServiceShowcase() {
  return (
    <section className="py-32 bg-slate-900 text-white overflow-hidden relative">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-seagreen-main/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-seagreen-dark/30 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-7xl mb-8 leading-tight font-semibold">
              Specialized Solutions for <span className="text-seagreen-light">Every Need.</span>
            </h2>
            <p className="text-slate-400 text-xl leading-relaxed font-light">
              We've built dedicated interfaces for each service to ensure you get the best experience, whether you're ordering medicine or booking a mechanic.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-32 items-center">
          {/* Pharmacy Showcase */}
          <div className="flex flex-col gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="w-16 h-16 bg-seagreen-main/10 rounded-2xl flex items-center justify-center text-seagreen-light border border-seagreen-main/20">
                <Pill size={30} strokeWidth={1.5} />
              </div>
              <h3 className="text-4xl font-semibold">Pharmacy Marketplace</h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed">
                Upload prescriptions, search for medicines, and get instant delivery from licensed pharmacies. Our interface is designed for speed and safety.
              </p>
              <ul className="space-y-5">
                {['Instant Prescription Upload', 'Verified Local Pharmacies', '24/7 Emergency Delivery'].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-300 font-light">
                    <div className="w-5 h-5 bg-seagreen-main/20 rounded-full flex items-center justify-center border border-seagreen-main/30">
                      <Zap size={10} className="text-seagreen-light" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Pharmacy Phone Sketch */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative mx-auto lg:mx-0 w-[260px] h-[540px] bg-slate-800 rounded-[2.5rem] border-[6px] border-slate-700 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-700 rounded-b-xl z-20" />
              <div className="h-full bg-slate-900 p-5 pt-10">
                <div className="relative mb-6">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                  <input 
                    type="text" 
                    placeholder="Search medicines..." 
                    className="w-full bg-slate-800 border-none rounded-xl py-2 pl-10 text-[10px] text-white focus:ring-1 focus:ring-seagreen-main"
                    readOnly
                  />
                </div>
                <p className="text-[10px] font-bold text-slate-400 mb-3 uppercase tracking-wider">Categories</p>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {['Vitamins', 'Pain Relief', 'Skincare', 'First Aid'].map((cat, i) => (
                    <div key={i} className="bg-slate-800 p-3 rounded-xl border border-white/5 flex flex-col items-center gap-2">
                      <div className="w-8 h-8 bg-seagreen-main/10 rounded-lg flex items-center justify-center text-seagreen-main">
                        <Pill size={16} />
                      </div>
                      <span className="text-[8px] font-medium">{cat}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-gradient-to-br from-seagreen-main to-seagreen-dark rounded-xl p-4 text-center">
                  <p className="text-[10px] font-bold mb-2">Have a prescription?</p>
                  <button className="bg-white text-seagreen-dark text-[8px] font-bold px-4 py-2 rounded-lg w-full">UPLOAD NOW</button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Mechanic Showcase */}
          <div className="flex flex-col gap-16 lg:mt-32">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 border border-blue-500/20">
                <Wrench size={30} strokeWidth={1.5} />
              </div>
              <h3 className="text-4xl font-semibold">Mechanic & Autoparts</h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed">
                Connect with top-rated mechanics nearby or order genuine spare parts for any vehicle. Real-time tracking for on-site repairs.
              </p>
              <ul className="space-y-5">
                {['On-site Vehicle Repair', 'Genuine Parts Catalog', 'Verified Mechanic Ratings'].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-300 font-light">
                    <div className="w-5 h-5 bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-500/30">
                      <Zap size={10} className="text-blue-400" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Mechanic Phone Sketch */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative mx-auto lg:mx-0 w-[260px] h-[540px] bg-slate-800 rounded-[2.5rem] border-[6px] border-slate-700 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-700 rounded-b-xl z-20" />
              <div className="h-full bg-slate-900 p-5 pt-10">
                <div className="bg-slate-800 rounded-xl p-3 mb-6 flex items-center gap-3 border border-white/5">
                  <MapPin size={14} className="text-blue-400" />
                  <div>
                    <p className="text-[8px] text-slate-500">Your Location</p>
                    <p className="text-[10px] font-bold">24th Street, New York</p>
                  </div>
                </div>
                
                <p className="text-[10px] font-bold text-slate-400 mb-3 uppercase tracking-wider">Nearby Mechanics</p>
                <div className="space-y-3 mb-6">
                  {[
                    { name: 'AutoPro Services', rating: 4.8, dist: '0.5 miles' },
                    { name: 'QuickFix Garage', rating: 4.5, dist: '1.2 miles' }
                  ].map((mech, i) => (
                    <div key={i} className="bg-slate-800 p-3 rounded-xl border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400">
                          <Wrench size={14} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold">{mech.name}</p>
                          <div className="flex items-center gap-1">
                            <Star size={8} fill="currentColor" className="text-yellow-500" />
                            <span className="text-[8px] text-slate-400">{mech.rating} • {mech.dist}</span>
                          </div>
                        </div>
                      </div>
                      <button className="text-[8px] bg-blue-500 px-3 py-1 rounded-md font-bold">BOOK</button>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-800 p-3 rounded-xl border border-white/5 flex flex-col items-center gap-2">
                    <Settings size={16} className="text-slate-400" />
                    <span className="text-[8px] font-medium">Autoparts</span>
                  </div>
                  <div className="bg-slate-800 p-3 rounded-xl border border-white/5 flex flex-col items-center gap-2">
                    <ShoppingCart size={16} className="text-slate-400" />
                    <span className="text-[8px] font-medium">Order History</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Zap({ size, className }: { size: number, className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
