import { ArrowRight, MapPin, TrendingUp, Clock, CheckCircle2 } from "lucide-react";

const projects = [
  {
    title: "Lake Volta Tilapia Farm",
    location: "Akosombo, Eastern Region",
    description:
      "Large-scale cage farming project with established market off-take agreements.",
    image: "/Images/farm-1.jpg",
    raised: "₵2,350,000",
    target: "₵3,550,000",
    progress: "67%",
    roi: "18.5%",
    duration: "6 Months",
    minimum: "₵500",
    featured: true,
  },
  {
    title: "Northern Catfish Hatchery",
    location: "Tamale, Northern Region",
    description:
      "Modern hatchery supplying high-quality fingerlings to farms across the region.",
    image: "/Images/farm-2.jpg",
    raised: "₵1,120,000",
    target: "₵2,000,000",
    progress: "56%",
    roi: "16.0%",
    duration: "5 Months",
    minimum: "₵500",
  },
  {
    title: "Recirculating Fish Farm",
    location: "Tema, Greater Accra",
    description:
      "Technology-driven system for high-density fish production with low environmental impact.",
    image: "/Images/farm-3.jpg",
    raised: "₵3,600,000",
    target: "₵5,000,000",
    progress: "72%",
    roi: "19.2%",
    duration: "7 Months",
    minimum: "₵1,000",
  },
];

export default function InvestmentOpportunities() {
  return (
    <section id="invest" className="bg-slate-50 px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950">
              Investment Opportunities
            </h2>
            <p className="mt-2 text-slate-600">
              Choose from carefully vetted aquaculture projects.
            </p>
          </div>

          <button className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-cyan-600 hover:text-cyan-600">
            View All Projects
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="relative h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />

                {project.featured && (
                  <span className="absolute left-4 top-4 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                    Featured
                  </span>
                )}
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-slate-950">
                  {project.title}
                </h3>

                <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin size={16} />
                  {project.location}
                </p>

                <p className="mt-4 text-sm leading-6 text-slate-600">
                  {project.description}
                </p>

                <div className="mt-5">
                  <div className="mb-2 flex justify-between text-sm font-semibold text-slate-800">
                    <span>{project.raised}</span>
                    <span>{project.target}</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-cyan-500"
                      style={{ width: project.progress }}
                    />
                  </div>

                  <p className="mt-2 text-right text-xs font-semibold text-cyan-600">
                    {project.progress} Funded
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="flex items-center gap-1 font-bold text-slate-950">
                      <TrendingUp size={16} className="text-cyan-600" />
                      {project.roi}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">Expected ROI</p>
                  </div>

                  <div>
                    <p className="flex items-center gap-1 font-bold text-slate-950">
                      <Clock size={16} className="text-cyan-600" />
                      {project.duration}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">Period</p>
                  </div>

                  <div>
                    <p className="flex items-center gap-1 font-bold text-slate-950">
                      <CheckCircle2 size={16} className="text-cyan-600" />
                      Minimum
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {project.minimum}
                    </p>
                  </div>
                </div>

                <button className="mt-6 w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700">
                  View Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}