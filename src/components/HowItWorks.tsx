import { motion } from "motion/react";
import { Smartphone, ShieldCheck, Zap } from "lucide-react";

const steps = [
  {
    icon: Smartphone,
    title: "Download & Register",
    description: "Get the app from App Store or Play Store and create your account in seconds."
  },
  {
    icon: Zap,
    title: "Choose a Service",
    description: "Select from our wide range of services – from food to finance."
  },
  {
    icon: ShieldCheck,
    title: "Enjoy Seamless Service",
    description: "Track your order or ride in real-time and enjoy secure transactions."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-seagreen-main/5 blur-3xl rounded-full -z-10" />
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-seagreen-main/20 to-transparent rounded-[2.5rem] -z-10 translate-x-4 translate-y-4" />
              <img 
                src="https://picsum.photos/seed/app-usage/800/1000" 
                alt="Using the app" 
                className="rounded-[2.5rem] shadow-premium w-full max-w-md mx-auto object-cover aspect-[4/5] border border-white/20"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl lg:text-6xl mb-16 font-semibold">How <span className="text-gradient">Super Killo</span> Works</h2>
            
            <div className="space-y-16">
              {steps.map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="flex gap-8 group"
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-white shadow-soft rounded-2xl flex items-center justify-center text-seagreen-main font-bold border border-slate-100 group-hover:border-seagreen-main/30 transition-colors">
                    <span className="text-xl">{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-3 text-slate-900 flex items-center gap-3">
                      <step.icon size={22} strokeWidth={1.5} className="text-seagreen-main" />
                      {step.title}
                    </h3>
                    <p className="text-slate-500 text-lg font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
