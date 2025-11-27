import Navbar from "./Componets/Header/Navbar";
import Section from "./section/Sections";
import Footer from "./Componets/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      {/* Add padding top to offset fixed Navbar height */}
      <main className="pt-16 md:pt-20">
        <Section />
        <Footer />
      </main>
    </>
  );
}

export default App;
