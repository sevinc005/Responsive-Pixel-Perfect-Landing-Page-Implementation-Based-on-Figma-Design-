import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Rates from "./components/Rates";
import Portfolio from "./components/Portfolio";
import Skills from "./components/Skills";
import Testimonials from "./components/Testimonials";
import About from "./components/About";
import Footer from "./components/Footer";


export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg text-black dark:text-white font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <Skills />
        <Testimonials />
        <About />
        <Footer />
      </main>
    </div>
  );
}