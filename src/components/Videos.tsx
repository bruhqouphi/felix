export default function Videos() {
  return (
    <section id="videos" className="py-20 px-6 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-emerald-400 font-semibold uppercase tracking-wider text-sm">Project Video</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Site Documentation
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Video walkthrough of the project site
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800 rounded-xl overflow-hidden shadow-2xl">
            <video
              controls
              className="w-full aspect-video"
              src="https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/VID_20250531_081130_334.mp4.mp4"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
