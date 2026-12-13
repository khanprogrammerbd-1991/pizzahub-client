import { Flame, Pizza, Truck } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Explore Local Pizzerias",
    description:
      "Filter artisan menus by crust style, dietary preference, or price—and customize your size and toppings.",
    icon: Pizza,
  },
  {
    step: "02",
    title: "Baked Fresh on Order",
    description:
      "Your chosen vendor stretches fresh dough and bakes your pizza at 800°F the moment your order is confirmed.",
    icon: Flame,
  },
  {
    step: "03",
    title: "Hot Doorstep Delivery",
    description:
      "Track every stage live from kitchen prep to out-for-delivery right inside your customer dashboard.",
    icon: Truck,
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="bg-base-200/70 border-y border-base-300 py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-secondary">
            Simple &amp; Fast
          </span>
          <h2 id="how-it-works-heading" className="text-3xl font-extrabold mt-1">
            From Oven to Table in 3 Easy Steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.step}
                className="card bg-base-100 border border-base-300 p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-black text-base-content/15">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-base-content/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}