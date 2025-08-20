'use client';

interface Skill {
  name: string;
  percentage: number;
}

const SkillBar = ({ name, percentage }: Skill) => (
  <div className="mb-6">
    <div className="flex justify-between mb-1">
      <span className="text-base font-medium text-white">{name}</span>
      <span className="text-sm font-medium text-white">{percentage}%</span>
    </div>
    <div className="w-full bg-gray-700 rounded-full h-2.5">
      <div 
        className="bg-orange-500 h-2.5 rounded-full transition-all duration-1000" 
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  </div>
);

const SkillsSection = () => {
  const skills: Skill[] = [
    { name: 'Illustrator', percentage: 90 },
    { name: 'Photoshop', percentage: 70 },
    { name: 'Figma', percentage: 40 },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-800">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Design is Life</h2>
          <p className="text-gray-400 mt-2">My professional skills and expertise in different design tools.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-center">
           <div>
            <h3 className="text-3xl font-bold mb-4">My Creative Skills</h3>
            <p className="text-gray-300">I specialize in creating beautiful and functional websites and digital products. My skills range from UI/UX design to graphic design and illustration. I love to bring ideas to life in the browser.</p>
           </div>
           <div>
            {skills.map(skill => (
                <SkillBar key={skill.name} name={skill.name} percentage={skill.percentage} />
            ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;