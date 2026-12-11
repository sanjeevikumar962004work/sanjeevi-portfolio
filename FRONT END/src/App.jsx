import Preloader from './COMPONENTS/Preloader';
import Navbar from './COMPONENTS/Navbar';
import Hero from './COMPONENTS/Hero';
import About from './COMPONENTS/About';
import Skills from './COMPONENTS/Skills';
import Projects from './COMPONENTS/Projects';
import FreelanceProjects from './COMPONENTS/FreelanceProjects';
import Feedbacks from './COMPONENTS/Feedbacks';
import Contact from './COMPONENTS/Contact';
import Footer from './COMPONENTS/Footer';

function App() {
  return (
    <div className="app-container">
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <FreelanceProjects />
      <Feedbacks />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
