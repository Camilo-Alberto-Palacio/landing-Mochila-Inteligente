import Header from '../components/Header';
import Link from 'next/link';
import Features from '../components/Features';
import Footer from '../components/Footer';
import AppMockup from '../components/AppMockup';
import Trust from '../components/Trust';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div className="container mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            Recupera tus mañanas. La <span className="text-primary">única app</span> que organiza la mochila por ti.
          </h1>
          <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
            Sube una foto del horario de clases y nuestra inteligencia artificial se encarga del resto. Empieza gratis y descubre por qué los padres nos aman.
          </p>
          <div className="flex justify-center items-center space-x-4">
            <Link href="https://mochila-inteligente.vercel.app/" target="_blank" className="bg-primary hover:bg-accent text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105">
              Abrir App Web
            </Link>
            <Link href="#" className="bg-foreground/80 hover:bg-foreground text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105">
              Descargar App
            </Link>
          </div>
        </div>
        
        <AppMockup />

        <Features />

        <Trust />
      </main>
      <Footer />
    </div>
  );
}
