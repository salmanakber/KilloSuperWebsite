import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white pt-32 pb-12 border-t border-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 bg-gradient-to-br from-seagreen-main to-seagreen-dark rounded-xl flex items-center justify-center text-white font-bold text-xl italic">
                K
              </div>
              <span className="text-xl font-display font-semibold text-slate-900 tracking-tight">Super Killo</span>
            </div>
            <p className="text-slate-400 mb-10 leading-relaxed font-light text-lg">
              The ultimate multi-service ecosystem designed to simplify your life. One app, endless possibilities.
            </p>
            <div className="flex gap-5">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-seagreen-main hover:text-white hover:shadow-lg hover:shadow-seagreen-main/20 transition-all duration-300">
                  <Icon size={20} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-8 uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-5 text-slate-400 font-light">
              <li><a href="#" className="hover:text-seagreen-main transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-seagreen-main transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-seagreen-main transition-colors">Press</a></li>
              <li><a href="#" className="hover:text-seagreen-main transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-8 uppercase tracking-widest text-xs">Services</h4>
            <ul className="space-y-5 text-slate-400 font-light">
              <li><a href="#" className="hover:text-seagreen-main transition-colors">Pharmacy</a></li>
              <li><a href="#" className="hover:text-seagreen-main transition-colors">Mechanic</a></li>
              <li><a href="#" className="hover:text-seagreen-main transition-colors">Riding</a></li>
              <li><a href="#" className="hover:text-seagreen-main transition-colors">Grocery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-8 uppercase tracking-widest text-xs">Legal</h4>
            <ul className="space-y-5 text-slate-400 font-light">
              <li><a href="#" className="hover:text-seagreen-main transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-seagreen-main transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-seagreen-main transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-100/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-sm font-light">
            © {new Date().getFullYear()} Super Killo. All rights reserved.
          </p>
          <div className="flex gap-10">
            <a href="#" className="text-slate-400 text-xs font-semibold uppercase tracking-widest hover:text-seagreen-main transition-colors">Privacy</a>
            <a href="#" className="text-slate-400 text-xs font-semibold uppercase tracking-widest hover:text-seagreen-main transition-colors">Terms</a>
            <a href="#" className="text-slate-400 text-xs font-semibold uppercase tracking-widest hover:text-seagreen-main transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
