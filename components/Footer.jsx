import { Waves } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
              <Waves size={24} />
            </div>

            <span className="text-xl font-bold tracking-tight text-slate-900">
              Aqua<span className="text-cyan-600">Invest</span>
            </span>
          </div>

          <p className="mt-3 max-w-md text-sm text-slate-500">
            Sustainable aquaculture investment platform connecting investors to
            verified fish farming projects.
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-cyan-600">
            Home
          </a>
          <a href="#invest" className="hover:text-cyan-600">
            Invest
          </a>
          <a href="#farms" className="hover:text-cyan-600">
            Our Farms
          </a>
          <a href="#how-it-works" className="hover:text-cyan-600">
            How It Works
          </a>
          <a href="#" className="hover:text-cyan-600">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}