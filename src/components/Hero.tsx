import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center bg-gradient-to-br from-emerald-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20"></div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="mb-6">
          <span className="text-emerald-400 font-semibold uppercase tracking-wider text-sm md:text-base">Team Project Showcase</span>
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 tracking-tight leading-tight">
          Waste to Wealth
        </h1>
        <p className="text-xl md:text-2xl text-slate-200 mb-12 leading-relaxed max-w-4xl mx-auto">
          Production of Briquette and Plastic Upcycling Training for Basic Schools in the KMA
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#overview"
            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Learn More
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-slate-900 text-white font-semibold rounded-lg transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>

      <a
        href="#overview"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ArrowDown className="text-white w-8 h-8" />
      </a>
    </section>
  );
}
