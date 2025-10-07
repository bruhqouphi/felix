import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ProjectOverview from './components/ProjectOverview';
import Projects from './components/Projects';
import Product from './components/Product';
import Videos from './components/Videos';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
  <Navigation />
  <Hero />
  <ProjectOverview />
  <Projects />
  <Product />
  <Videos />
  <Contact />
  <Footer />
    </div>
  );
}

export default App;
