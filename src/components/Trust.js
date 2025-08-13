export default function Trust() {
  return (
    <section className="bg-secondary py-24">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Creator Section */}
          <div className="text-center md:text-left">
            <div style={{width: 128, height: 128}} className="bg-gray-300 rounded-full mx-auto md:mx-0 mb-6">
              {/* Placeholder for image. You can replace this div with an <Image> component from Next.js */}
            </div>
            <h3 className="text-3xl font-bold text-foreground">Creado por un Padre, para Padres</h3>
            <p className="text-foreground/80 mt-4 text-lg">
              "Soy un desarrollador y padre en Colombia. Creé Mochila Inteligente por una razón simple: estaba cansado del caos de las mañanas. Esta app es mi solución para traer un poco más de calma a mi hogar, y espero que también lo haga en el tuyo."
            </p>
            <p className="font-bold text-primary mt-4">- Tu Nombre Aquí</p>
          </div>

          {/* Testimonials Section */}
          <div className="space-y-8">
            <div className="bg-card p-8 rounded-lg shadow-lg relative">
              <div className="absolute top-0 left-8 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-8 border-b-card transform -translate-y-full"></div>
              <p className="text-foreground/80 italic text-xl">"Me devolvió 15 minutos de paz cada noche. ¡Totalmente recomendada!"</p>
              <p className="text-right font-bold text-primary mt-4">- Carolina G., Mamá de dos.</p>
            </div>
            <div className="bg-card p-8 rounded-lg shadow-lg relative">
              <div className="absolute top-0 left-8 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-8 border-b-card transform -translate-y-full"></div>
              <p className="text-foreground/80 italic text-xl">"¡La función de la foto es magia! Adiós a digitar horarios."</p>
              <p className="text-right font-bold text-primary mt-4">- David R., Padre primerizo.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
