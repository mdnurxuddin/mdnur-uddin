import SmoothScroll from './components/layout/SmoothScroll';
import CustomCursor from './components/ui/CustomCursor';
import Navbar from './components/ui/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Education from './components/sections/Education';
import Projects from './components/sections/Projects';
import SocialMediaDesigns from './components/sections/SocialMediaDesigns';
import Achievements from './components/sections/Achievements';
import Agency from './components/sections/Agency';
import Contact from './components/sections/Contact';

function App() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main className="bg-navy-900 min-h-screen text-white selection:bg-sapphire selection:text-white relative overflow-x-hidden">
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-900 to-sapphire/20 opacity-20" />
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sapphire/20 rounded-full blur-[120px] opacity-30 mix-blend-screen animate-blob" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px] opacity-30 mix-blend-screen animate-blob animation-delay-2000" />
        </div>
        <div className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Education />
          <Projects />
          <SocialMediaDesigns />
          <Achievements />
          <Agency />
          <Contact />
        </div>
      </main>
    </SmoothScroll>
  );
}

export default App;
