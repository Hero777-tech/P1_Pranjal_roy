'use client';

const ServicesSection = () => {
  const services = [
    { icon: 'ri-palette-line', title: 'Creative Design', description: 'Innovative and visually appealing designs tailored to your brand.' },
    { icon: 'ri-image-line', title: 'Graphic Design', description: 'Logos, brochures, and marketing materials that make an impact.' },
    { icon: 'ri-code-line', title: 'Web Design', description: 'User-centric and responsive websites built for performance.' },
  ];

  return (
    <section id="services" className="py-20 bg-gray-900">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">What I Do</h2>
          <p className="text-gray-400 mt-2">I provide high-quality design services for your business.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-800 p-8 rounded-lg text-center transform hover:-translate-y-2 transition-transform duration-300 shadow-lg">
              <div className="inline-block p-4 bg-gray-700 rounded-full mb-4">
                <i className={`${service.icon} text-4xl text-orange-500`}></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
              <p className="text-gray-400 mb-4">{service.description}</p>
              <span className="text-orange-500 font-semibold">From ₹799</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;