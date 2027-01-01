import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Hero from './sections/Hero';
import AboutUs from './sections/AboutUs';
import Services from './sections/Services';
import SolarCalculator from './sections/SolarCalculator';
import LeadForm from './sections/LeadForm';
import Projects from './sections/Projects';
import FAQ from './sections/FAQ';
import Testimonials from './sections/Testimonials';
import News from './sections/News';
import PostPage from './pages/PostPage';
import { posts } from './content/posts';

function App() {
  const post = posts.find((p) => window.location.pathname.replace(/\/$/, '') === `/novidades/${p.slug}`);

  // Ao chegar por um link como /#contato, rola até a seção depois que a página monta.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView();
    go();
    // A fonte muda a altura dos textos: acerta a posição quando ela termina de carregar.
    document.fonts.ready.then(go);
  }, []);

  return (
    <div>
      <Header />
      <main>
        {post ? <PostPage post={post} /> : (
          <>
            <Hero />
            <AboutUs />
            <Services />
            <News />
            <SolarCalculator />
            <Projects />
            <Testimonials />
            <FAQ />
            <LeadForm />
          </>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
