export default function Projects() {
  const projectImages = [
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/IMG_20250831_195334_621.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/VideoCapture_20250531-081828.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/VideoCapture_20250531-081832.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/1a815b7503f0f32792ecf621015cbe864c98468f/IMG_20250531_084558_192.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/IMG_20250531_084657_861.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/IMG_20250613_175909_360.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/IMG_20250613_175936_941.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/IMG_20250613_175943_204.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/IMG_20250613_175944_513.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/IMG_20250826_141435_331.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/IMG_20250826_191016_465.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/IMG_20250826_191020_482.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/IMG_20250831_195334_075.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/VideoCapture_20250531-082015.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/VideoCapture_20250531-082017.jpg',
    'https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/VideoCapture_20250531-082020.jpg'
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-semibold uppercase tracking-wider text-sm">Project Gallery</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 mb-6">
            Project Showcase
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Visual documentation of work progress and site development
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {projectImages.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <img
                src={image}
                alt={`Project image ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
