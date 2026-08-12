import { Users, BarChart3, Wallet, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Users,
    title: "Create Account",
    text: "Sign up and complete your investor profile.",
  },
  {
    icon: BarChart3,
    title: "Choose a Project",
    text: "Browse verified aquaculture projects and select your preferred farm.",
  },
  {
    icon: Wallet,
    title: "Invest Securely",
    text: "Fund your investment through our protected payment system.",
  },
  {
    icon: TrendingUp,
    title: "Track & Earn",
    text: "Monitor farm performance and earn returns at maturity.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-950">
            How It Works
          </h2>
          <p className="mt-2 text-slate-600">
            Simple steps to start investing.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.title} className="relative text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-cyan-600 shadow-lg ring-1 ring-slate-100">
                  <Icon size={32} />
                </div>

                <div className="mx-auto -mt-3 flex h-7 w-7 items-center justify-center rounded-full bg-cyan-600 text-xs font-bold text-white">
                  {index + 1}
                </div>

                <h3 className="mt-5 font-bold text-slate-950">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {step.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}