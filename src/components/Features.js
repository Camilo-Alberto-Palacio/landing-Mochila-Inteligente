import { FaCamera, FaListAlt, FaUsers, FaBell } from 'react-icons/fa';

const features = [
  {
    icon: <FaCamera className="w-12 h-12 text-primary" />,
    title: 'Configuración Mágica en 1 Minuto',
    description: 'Sube una foto del horario escolar y nuestra IA lo digitaliza por ti. O si prefieres, ingrésalo manualmente.',
  },
  {
    icon: <FaListAlt className="w-12 h-12 text-primary" />,
    title: 'Cero Olvidos, Cero Estrés',
    description: 'Cada día, la app te genera la lista exacta de útiles que necesitas para mañana, evitando cualquier olvido.',
  },
  {
    icon: <FaUsers className="w-12 h-12 text-primary" />,
    title: 'Toda tu Familia, Organizada',
    description: 'Perfecto para familias. Crea perfiles para cada uno de tus hijos con sus propios horarios y configuraciones.',
  },
  {
    icon: <FaBell className="w-12 h-12 text-primary" />,
    title: 'Tu Asistente Personal de Mochilas',
    description: 'Recibe recordatorios en tu Android o pide a la app que te lea la lista de útiles en voz alta.',
  },
];

export default function Features() {
  return (
    <section className="bg-card py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-foreground">Una app pensada para la vida real</h2>
          <p className="text-lg text-foreground/80 mt-4 max-w-2xl mx-auto">Descubre las funciones que te devolverán la tranquilidad por las mañanas.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-secondary p-8 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-foreground/80">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
