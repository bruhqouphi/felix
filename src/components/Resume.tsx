import { GraduationCap, Briefcase, Award, FileText } from 'lucide-react';

export default function Resume() {
  const education = [
    {
      degree: 'Bachelor of Science in Land & Building Projects',
      institution: 'University Name',
      period: '2022 - Present',
      description: 'Specializing in construction management, land surveying, and sustainable development practices.'
    },
    {
      degree: 'Diploma in Construction Technology',
      institution: 'Technical College',
      period: '2020 - 2022',
      description: 'Foundation in building construction, site management, and technical drawing.'
    }
  ];

  const experience = [
    {
      role: 'Intern - Site Engineer',
      company: 'Construction Company Ltd.',
      period: 'Summer 2024',
      responsibilities: [
        'Assisted in site supervision and quality control',
        'Conducted topographic surveys and measurements',
        'Prepared technical reports and documentation'
      ]
    },
    {
      role: 'Research Assistant',
      company: 'University Research Lab',
      period: '2023 - 2024',
      responsibilities: [
        'Researched sustainable building materials',
        'Analyzed construction cost optimization',
        'Collaborated on academic publications'
      ]
    }
  ];

  const certifications = [
    'AutoCAD Certified Professional',
    'Health & Safety in Construction',
    'Building Information Modeling (BIM) Level 2',
    'Project Management Fundamentals'
  ];

  const skills = {
    technical: ['AutoCAD', 'Revit', 'SketchUp', 'Microsoft Project', 'Civil 3D', 'GIS Software'],
    professional: ['Project Planning', 'Site Management', 'Cost Estimation', 'Quality Control', 'Team Leadership', 'Report Writing']
  };

  return (
    <section id="resume" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <FileText className="w-6 h-6 text-emerald-500" />
            <span className="text-emerald-600 font-semibold uppercase tracking-wider text-sm">Resume</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Professional Background
          </h2>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            <FileText className="w-5 h-5" />
            Download Full CV
          </a>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-8 h-8 text-emerald-500" />
              <h3 className="text-2xl font-bold text-slate-900">Education</h3>
            </div>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="border-l-4 border-emerald-500 pl-6 pb-6 relative"
                >
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-emerald-500 rounded-full"></div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{edu.degree}</h4>
                  <p className="text-emerald-600 font-semibold mb-1">{edu.institution}</p>
                  <p className="text-sm text-slate-500 mb-3">{edu.period}</p>
                  <p className="text-slate-600">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-8 h-8 text-emerald-500" />
              <h3 className="text-2xl font-bold text-slate-900">Experience</h3>
            </div>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div
                  key={index}
                  className="border-l-4 border-emerald-500 pl-6 pb-6 relative"
                >
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-emerald-500 rounded-full"></div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{exp.role}</h4>
                  <p className="text-emerald-600 font-semibold mb-1">{exp.company}</p>
                  <p className="text-sm text-slate-500 mb-3">{exp.period}</p>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="text-slate-600 flex items-start gap-2">
                        <span className="text-emerald-500 mt-1">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-slate-50 p-8 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-emerald-500" />
              <h3 className="text-2xl font-bold text-slate-900">Certifications</h3>
            </div>
            <ul className="space-y-3">
              {certifications.map((cert, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-emerald-500 text-xl">✓</span>
                  <span className="text-slate-700">{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-50 p-8 rounded-xl border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Skills</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-slate-900 mb-3">Technical Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.technical.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-3">Professional Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.professional.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-slate-200 text-slate-700 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
