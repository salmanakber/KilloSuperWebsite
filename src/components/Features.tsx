import { motion } from "motion/react";
import { Pill, Wrench, Car, ShoppingBasket, Utensils, Send } from "lucide-react";

const features = [
  {
    icon: Pill,
    title: "Pharmacy Marketplace",
    description: "Get your medicines delivered at your doorstep from trusted local pharmacies.",
    color: "bg-blue-500"
  },
  {
    icon: Wrench,
    title: "Mechanic & Autoparts",
    description: "Find expert mechanics and genuine autoparts for your vehicle maintenance.",
    color: "bg-orange-500"
  },
  {
    icon: Car,
    title: "Riding Services",
    description: "Safe, reliable, and affordable rides whenever you need them.",
    color: "bg-seagreen-main"
  },
  {
    icon: ShoppingBasket,
    title: "Grocery Delivery",
    description: "Fresh groceries from your favorite local stores delivered in minutes.",
    color: "bg-green-500"
  },
  {
    icon: Utensils,
    title: "Food Marketplace",
    description: "Order delicious meals from the best restaurants in your city.",
    color: "bg-red-500"
  },
  {
    icon: Send,
    title: "Money Transfer",
    description: "Send and receive money securely with our integrated payment system.",
    color: "bg-purple-500"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-32 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-4xl lg:text-6xl mb-8 font-semibold">All Your Needs, <span className="text-gradient">One App.</span></h2>
          <p className="text-slate-500 text-xl font-light leading-relaxed">
            Super Killo brings together essential services into a single, seamless experience designed to make your life easier.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-thin group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-seagreen-main/5 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
              
              <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-current/10 group-hover:rotate-6 transition-all duration-500`}>
                <feature.icon size={30} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-slate-900">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed text-lg font-light">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
