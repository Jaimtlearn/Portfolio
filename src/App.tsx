import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Gallery } from './components/Gallery';
import { Hobbies } from './components/Hobbies';
import { Contact } from './components/Contact';

function App() {
  return (
    <main className="bg-slate-950 min-h-screen text-slate-100 selection:bg-devops-primary/30">
      <Navbar />
      <Hero />
      <Experience />
      <Skills />
      <Hobbies />
      <Gallery />
      <Contact />

      <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-900 mt-20">
        <p>© {new Date().getFullYear()} DevOps Portfolio. Built with React & Tailwind.</p>
      </footer>
    </main>
  );
}

export default App;
