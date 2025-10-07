import { Mail, Phone, Facebook, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-emerald-400 font-semibold uppercase tracking-wider text-sm">Contact Us</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Get In Touch
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Have questions about our project or interested in learning more? Feel free to reach out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-slate-800 rounded-xl p-8 space-y-6">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

            <a
              href="tel:0551054310"
              className="flex items-center gap-4 p-4 bg-slate-700 rounded-lg hover:bg-emerald-600 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-emerald-500 group-hover:bg-white rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white group-hover:text-emerald-500" />
              </div>
              <div>
                <p className="text-sm text-slate-400 group-hover:text-emerald-200">Mobile</p>
                <p className="font-semibold">0551054310</p>
              </div>
            </a>

            <a
              href="mailto:akwasifelix016@gmail.com"
              className="flex items-center gap-4 p-4 bg-slate-700 rounded-lg hover:bg-emerald-600 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-emerald-500 group-hover:bg-white rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-white group-hover:text-emerald-500" />
              </div>
              <div>
                <p className="text-sm text-slate-400 group-hover:text-emerald-200">Email</p>
                <p className="font-semibold">akwasifelix016@gmail.com</p>
              </div>
            </a>

            <a
              href="https://www.facebook.com/delmonto.enzymes"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-slate-700 rounded-lg hover:bg-emerald-600 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-emerald-500 group-hover:bg-white rounded-full flex items-center justify-center flex-shrink-0">
                <Facebook className="w-6 h-6 text-white group-hover:text-emerald-500" />
              </div>
              <div>
                <p className="text-sm text-slate-400 group-hover:text-emerald-200">Facebook</p>
                <p className="font-semibold">delmonto.enzymes</p>
              </div>
            </a>

            <div className="pt-6 border-t border-slate-700">
              <p className="text-sm text-slate-400 mb-4">Connect with us on social media</p>
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=100094299959211"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-all duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/felix-owusu-5a0262231"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          <div>
            <form className="bg-slate-800 rounded-xl p-8 space-y-6">
            <form
              className="bg-slate-800 rounded-xl p-8 space-y-6"
              onSubmit={e => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const name = (form.elements.namedItem('name') as HTMLInputElement)?.value || '';
                const email = (form.elements.namedItem('email') as HTMLInputElement)?.value || '';
                const message = (form.elements.namedItem('message') as HTMLTextAreaElement)?.value || '';
                const mailto = `mailto:akwasifelix016@gmail.com?subject=Message from ${encodeURIComponent(name)} (${encodeURIComponent(email)})&body=${encodeURIComponent(message)}`;
                window.location.href = mailto;
              }}
            >
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-white"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-white"
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className="w-full px-4 py-3 bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none text-white"
                  placeholder="Tell us your thoughts or questions..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-emerald-500 hover:bg-emerald-600 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Send Message
              </button>
            </form>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
