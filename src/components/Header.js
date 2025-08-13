import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-card shadow-lg">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-foreground">
          <Link href="/">Mochila Inteligente</Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="https://mochila-inteligente.vercel.app/" target="_blank" className="bg-primary hover:bg-accent text-white font-bold py-2 px-4 rounded">
            Abrir App Web
          </Link>
          <Link href="#" className="bg-secondary hover:bg-accent text-foreground font-bold py-2 px-4 rounded">
            Descargar en Google Play
          </Link>
        </div>
      </nav>
    </header>
  );
}
