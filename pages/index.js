import Hero from '../components/sections/Hero';
import Featured from '../components/sections/Featured';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import Skills from '../components/sections/Skills';
import Education from '../components/sections/Education';
import Recognition from '../components/sections/Recognition';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <Projects />
      <Experience />
      <Skills />
      <Education />
      <Recognition />
      <Contact />
    </>
  );
}
