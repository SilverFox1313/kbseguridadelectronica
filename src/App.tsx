import { AboutUs } from "./components/AboutUs";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Services } from "./components/Services";

export function App() {
  return (
    <>
      <div>
        <Navbar />
        <Hero />
      </div>
      <Services />
      <AboutUs />
      <Footer />
    </>
  );
}

export default App;
