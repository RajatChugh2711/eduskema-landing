import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Approach from './components/Approach/Approach';
import QualityEducation from './components/QualityEducation/QualityEducation';
import Newsletter from './components/Newsletter/Newsletter';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Approach />
        <QualityEducation />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
