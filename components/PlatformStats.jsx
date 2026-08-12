import { Wallet, TrendingUp, BarChart3, ShieldCheck } from "lucide-react";

const stats = [
  {
    icon: Wallet,
    label: "Total Invested",
    value: "₵24.8M+",
  },
  {
    icon: TrendingUp,
    label: "Total Returns Paid",
    value: "₵6.3M+",
  },
  {
    icon: BarChart3,
    label: "Average ROI",
    value: "18.7%",
  },
  {
    icon: ShieldCheck,
    label: "Projects On Track",
    value: "96.2%",
  },
];

export default function PlatformStats() {
  return (
    <section className="relative z-30 -mt-10 px-5 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl bg-white p-6 shadow-xl ring-1 ring-slate-100">
        <div className="grid gap-6 md:grid-cols-5">
          <div>
            <h2 className="text-lg font-bold text-slate-950">
              Platform Performance
            </h2>
            <p className="mt-1 text-sm text-slate-500">Updated in real-time</p>
          </div>

          <div className="grid gap-5 md:col-span-4 md:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-4 border-slate-100 md:border-l md:pl-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-50 text-cyan-600">
                    <Icon size={22} />
                  </div>

                  <div>
                    <p className="text-lg font-bold text-slate-950">
                      {stat.value}
                    </p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}