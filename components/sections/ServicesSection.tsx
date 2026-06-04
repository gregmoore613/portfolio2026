import { SectionTag } from "@/components/ui/SectionTag";

const services = [
  {
    number: "01",
    title: "One-Pager Site",
    duration: "2 - 3 Weeks",
    description:
      "A streamlined single-page site that tells your complete story and guides visitors straight to contact.",
    tags: ["Sales Page", "Personal Brand", "Product Launch", "Event Landing Page"],
  },
  {
    number: "02",
    title: "Full Website",
    duration: "3 - 6 Weeks",
    description:
      "Multi-page custom build with strategic structure, portfolio, process, services, and story connected end to end.",
    tags: ["Consultancy", "Agency", "Service Business", "Creative Studio"],
  },
  {
    number: "03",
    title: "Website Growth",
    duration: "4 - 6 Weeks",
    description:
      "Everything in Full Website, plus tools and automations that keep it working for you as you scale.",
    tags: ["Scaling Teams", "Automated Systems", "High-Volume Studios", "Productized Services"],
  },
];

export function ServicesSection() {
  return (
    <section className="section-padding container-grid border-t border-border">
      <div className="mb-12">
        <SectionTag>Services</SectionTag>
        <h2 className="mt-6 text-3xl font-semibold uppercase md:text-4xl">
          Three options. One goal.
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {services.map((service) => (
          <article key={service.number} className="border-t border-border pt-8">
            <p className="text-sm uppercase tracking-wide text-primary">{service.number}</p>
            <h3 className="mt-4 text-2xl font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm uppercase tracking-wide text-dim-text">
              {service.duration}
            </p>
            <p className="mt-6 text-dim-text">{service.description}</p>
            <ul className="mt-6 space-y-1 text-sm uppercase tracking-wide text-mid-grey">
              {service.tags.map((tag) => (
                <li key={tag}>{tag},</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
