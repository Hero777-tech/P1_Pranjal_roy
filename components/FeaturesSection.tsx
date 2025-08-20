'use client';

const FeaturesSection = () => {
  const features = [
    { icon: 'ri-focus-3-line', title: 'Pixel Perfect', description: 'Crafting every detail with precision to ensure flawless design.' },
    { icon: 'ri-award-line', title: 'High Quality', description: 'Delivering top-tier designs that exceed industry standards.' },
    { icon: 'ri-lightbulb-line', title: 'Awesome Ideas', description: 'Bringing innovative and creative concepts to every project.' },
  ];

  return (
    <section id="features" className="py-20 bg-gray-800">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-8 bg-gray-900 rounded-lg transform hover:-translate-y-2 transition-transform duration-300">
              <i className={`${feature.icon} text-5xl text-orange-500 mb-4`}></i>
              <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;