import React from "react";

export default function Product() {
  return (
    <section id="product" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-semibold uppercase tracking-wider text-sm">Product Journey</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 mb-6">
            From Raw Materials to Impact
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explore the transformation process of coconut waste and plastics into sustainable products, highlighting each stage from sourcing to exhibition and training.
          </p>
        </div>

        <div className="space-y-16">
          {/* Raw Materials */}
          <div className="flex flex-col md:flex-row items-center gap-10">
            <img src="https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/WhatsApp%20Image%202025-10-06%20at%2002.23.54_eb59a3d1.jpg" alt="Raw materials" className="w-full md:w-1/2 rounded-xl shadow-lg" />
            <div>
              <h3 className="text-2xl font-bold text-emerald-700 mb-4">Raw Materials</h3>
              <p className="text-slate-700 text-lg mb-2">We begin with coconut husks and shells, collected from local vendors and markets. These agricultural byproducts, once considered waste, are the foundation of our eco-friendly briquette production.</p>
              <p className="text-slate-600">Careful selection and sun-drying ensure the raw materials are clean and ready for processing, setting the stage for sustainable transformation.</p>
            </div>
          </div>

          {/* Finished Product */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-10">
            <img src="https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/WhatsApp%20Image%202025-10-06%20at%2023.13.34_9a28e997.jpg" alt="Finished product" className="w-full md:w-1/2 rounded-xl shadow-lg" />
            <div>
              <h3 className="text-2xl font-bold text-emerald-700 mb-4">Finished Product</h3>
              <p className="text-slate-700 text-lg mb-2">Through innovative processing, coconut waste is converted into high-quality briquettes. These smokeless, long-burning briquettes offer a sustainable alternative to traditional charcoal, reducing deforestation and pollution.</p>
              <p className="text-slate-600">Our finished products are tested for durability and efficiency, ensuring they meet the highest standards for clean energy.</p>
            </div>
          </div>

          {/* Testing and Quality Control */}
          <div className="flex flex-col md:flex-row items-center gap-10">
            <img src="https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/WhatsApp%20Image%202025-10-06%20at%2002.23.54_0cdb613a.jpg" alt="Testing and quality control" className="w-full md:w-1/2 rounded-xl shadow-lg" />
            <div>
              <h3 className="text-2xl font-bold text-emerald-700 mb-4">Testing & Quality Control</h3>
              <p className="text-slate-700 text-lg mb-2">Each batch undergoes rigorous testing to ensure optimal burn time, heat output, and safety. Our team monitors moisture content and structural integrity, guaranteeing a reliable product for consumers.</p>
              <p className="text-slate-600">Quality control is at the heart of our process, reflecting our commitment to excellence and sustainability.</p>
            </div>
          </div>

          {/* Final Packaging */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-10">
            <img src="https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/WhatsApp%20Image%202025-10-06%20at%2002.23.53_d0585e7e.jpg" alt="Final packaging" className="w-full md:w-1/2 rounded-xl shadow-lg" />
            <div>
              <h3 className="text-2xl font-bold text-emerald-700 mb-4">Final Packaging</h3>
              <p className="text-slate-700 text-lg mb-2">Our briquettes are packaged in eco-friendly materials, designed for convenience and minimal environmental impact. Each package is labeled with usage instructions and sustainability information.</p>
              <p className="text-slate-600">Attractive, informative packaging helps educate consumers and promotes responsible energy choices.</p>
            </div>
          </div>

          {/* Exhibition */}
          <div className="flex flex-col md:flex-row items-center gap-10">
            <img src="https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/WhatsApp%20Image%202025-10-06%20at%2002.30.23_6e1a2590.jpg" alt="Exhibition" className="w-full md:w-1/2 rounded-xl shadow-lg" />
            <div>
              <h3 className="text-2xl font-bold text-emerald-700 mb-4">Exhibition</h3>
              <p className="text-slate-700 text-lg mb-2">Our products are showcased at local exhibitions, engaging the community and stakeholders. These events highlight the benefits of coconut briquettes and encourage adoption of sustainable practices.</p>
              <p className="text-slate-600">Exhibitions foster dialogue, feedback, and partnerships, driving the project’s impact beyond production.</p>
            </div>
          </div>

          {/* Plastic Upcycling Training */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-10">
            <img src="https://raw.githubusercontent.com/bruhqouphi/portfolio-assets-/main/WhatsApp%20Image%202025-10-06%20at%2023.19.19_d59420cc.jpg" alt="Plastic upcycling training" className="w-full md:w-1/2 rounded-xl shadow-lg" />
            <div>
              <h3 className="text-2xl font-bold text-emerald-700 mb-4">Plastic Upcycling Training</h3>
              <p className="text-slate-700 text-lg mb-2">We empower students and community members through hands-on plastic upcycling workshops. Participants learn to repurpose plastic waste into useful products, fostering creativity and environmental stewardship.</p>
              <p className="text-slate-600">Training sessions inspire innovation and build capacity for a circular economy, making sustainability accessible to all.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
