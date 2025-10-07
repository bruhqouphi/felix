import { GraduationCap, Ruler, Building2, Target } from 'lucide-react';

export default function About() {
  const skills = [
    {
      icon: <Ruler className="w-8 h-8" />,
      title: 'Land Surveying',
      description: 'Precision measurements and topographic analysis for development projects'
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: 'Construction Planning',
      description: 'Strategic project planning and site coordination for optimal execution'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Project Management',
      description: 'Efficient resource allocation and timeline management for successful delivery'
    }
  ];

  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <GraduationCap className="w-6 h-6 text-emerald-500" />
            <span className="text-emerald-600 font-semibold uppercase tracking-wider text-sm">About Me</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Passionate About Built Environment
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            As a dedicated land and building projects student, I combine technical expertise with creative problem-solving
            to deliver innovative solutions for complex construction challenges. My portfolio showcases a commitment to
            sustainable development and precision in every aspect of project delivery.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-50 p-8 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200"
            >
              <div className="text-emerald-500 mb-4">{skill.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{skill.title}</h3>
              <p className="text-slate-600 leading-relaxed">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
