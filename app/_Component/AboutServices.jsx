"use client";

export default function AboutServices() {
  const services = [
    {
      title: "Plumbing",
      desc: "Expert plumbers for leak repairs, pipe installation, and bathroom fittings with quick response time.",
      icon: "🚰",
    },
    {
      title: "Electrical",
      desc: "Certified electricians for wiring, fan installation, switch repairs, and all electrical issues.",
      icon: "⚡",
    },
    {
      title: "Home Cleaning",
      desc: "Deep cleaning services for your home, kitchen, and bathroom using safe and effective products.",
      icon: "🧹",
    },
    {
      title: "Appliance Repair",
      desc: "Repair services for AC, refrigerator, washing machine, and other home appliances.",
      icon: "🔧",
    },
  ];

  return (
    <section className="about-services">
      <h2>Our Services</h2>
      <p className="subtitle">
        We provide a wide range of home services to make your life easier and more comfortable.
      </p>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}