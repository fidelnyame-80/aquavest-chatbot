import { ArrowRight, Play, CheckCircle2 } from "lucide-react";
import heroImage from "@/src/assets/hero.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent z-10" />

      <img
        src={heroImage}
        alt="Aquaculture fish farm"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative z-20 mx-auto grid min-h-[720px] max-w-7xl items-center px-5 py-20 lg:grid-cols-2 lg:px-8">
        <div className="max-w-2xl">
          <span className="mb-5 inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">
            Sustainable Aquaculture Investment
          </span>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-slate-950 md:text-6xl">
            Invest in Sustainable{" "}
            <span className="text-cyan-600">Aquaculture.</span> Grow Wealth.
            Feed Nations.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-700">
            AquaInvest connects you to verified fish farming projects with
            transparent operations, real farm data, and competitive returns.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-cyan-700">
              Explore Opportunities
              <ArrowRight size={18} />
            </button>

            <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-slate-200 transition hover:ring-cyan-300">
              Watch How It Works
              <Play size={18} />
            </button>
          </div>
        </div>

        <div className="mt-12 flex justify-end lg:mt-0">
          <div className="w-full max-w-md rounded-3xl bg-slate-950/85 p-7 text-white shadow-2xl backdrop-blur-xl">
            <h3 className="text-xl font-bold">Why Invest With Us?</h3>

            <div className="mt-6 space-y-6">
              {[
                {
                  title: "Real Farms. Real Results.",
                  text: "Invest in operational farms with proven track records.",
                },
                {
                  title: "Transparent & Secure",
                  text: "Track your investment and farm performance in real time.",
                },
                {
                  title: "Sustainable Impact",
                  text: "Support responsible aquaculture and food security.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <CheckCircle2 className="mt-1 text-cyan-400" size={24} />
                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl bg-cyan-600/20 p-4">
              <div>
                <p className="text-lg font-bold">5,000+</p>
                <p className="text-xs text-slate-300">Investors</p>
              </div>
              <div>
                <p className="text-lg font-bold">12</p>
                <p className="text-xs text-slate-300">Active Farms</p>
              </div>
              <div>
                <p className="text-lg font-bold">98%</p>
                <p className="text-xs text-slate-300">Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}