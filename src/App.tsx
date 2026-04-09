/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustSection from "./components/TrustSection";
import Features from "./components/Features";
import ServiceShowcase from "./components/ServiceShowcase";
import HowItWorks from "./components/HowItWorks";
import Download from "./components/Download";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-seagreen-main selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <Features />
        <ServiceShowcase />
        <HowItWorks />
        <Download />
      </main>
      <Footer />
    </div>
  );
}
