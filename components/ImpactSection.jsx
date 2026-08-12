import { ArrowRight, Waves, CalendarDays, ShieldCheck } from "lucide-react";

export default function ImpactSection() {
  return (
    <section className="bg-white px-5 pb-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-3xl bg-slate-950 p-8 text-white shadow-2xl lg:grid-cols-4 lg:p-10">
        <div className="lg:col-span-1">
          <h2 className="text-2xl font-bold">
            Building Wealth. Supporting Communities.
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-300">
            Your investment helps create jobs, improve food security, and
            support sustainable fish farming practices.
          </p>

          <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400">
            Join AquaInvest Today
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-3 lg:col-span-3">
          {[
            {
              icon: Waves,
              title: "Sustainable",
              text: "Eco-friendly practices that protect water resources.",
            },
            {
              icon: CalendarDays,
              title: "Transparent",
              text: "Real-time data and regular reports keep you informed.",
            },
            {
              icon: ShieldCheck,
              title: "Impactful",
              text: "Your returns support local farms and communities.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white/10 p-5 backdrop-blur"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 font-bold">{item.title}</h3>

                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}