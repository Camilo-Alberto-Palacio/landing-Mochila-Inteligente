import Link from 'next/link';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-foreground text-card">
      <div className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold mb-4">Una inversión única para años de mañanas tranquilas.</h2>
        <p className="text-lg text-card/80 mb-8 max-w-2xl mx-auto">
          Las suscripciones mensuales son agotadoras. Por eso te ofrecemos algo mejor: por menos de lo que cuesta una salida a cine, obtén acceso de por vida a todas las funciones Premium de Mochila Inteligente. Paga una vez, olvídate del estrés para siempre.
        </p>
        <div className="flex justify-center items-center space-x-4 mb-16">
          <Link href="https://mochila-inteligente.vercel.app/" target="_blank" className="bg-primary hover:bg-accent text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105">
            Obtener Acceso de por Vida
          </Link>
          <Link href="#" className="text-card/80 hover:text-card font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105">
            O continuar con la versión gratuita limitada
          </Link>
        </div>
      </div>
      <div className="bg-black/20 py-6">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <p className="text-card/60">&copy; 2025 Mochila Inteligente. Todos los derechos reservados.</p>
          <div className="flex space-x-6">
            <Link href="#" className="text-card/60 hover:text-card"><FaTwitter className="w-6 h-6" /></Link>
            <Link href="#" className="text-card/60 hover:text-card"><FaGithub className="w-6 h-6" /></Link>
            <Link href="#" className="text-card/60 hover:text-card"><FaLinkedin className="w-6 h-6" /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
