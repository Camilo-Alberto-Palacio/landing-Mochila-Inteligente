
import { FaBook, FaCheck, FaArrowRight, FaCamera, FaMagic } from 'react-icons/fa';

export default function AppMockup() {
  return (
    <div className="bg-background py-12">
      <div className="container mx-auto px-6 text-center">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">

          {/* Step 1: Schedule */}
          <div className="bg-card p-6 rounded-xl shadow-lg w-full max-w-xs">
            <div className="flex items-center justify-center mb-4">
              <FaCamera className="w-8 h-8 text-primary"/>
              <h3 className="text-xl font-bold text-foreground ml-3">1. Sube el Horario</h3>
            </div>
            <div className="bg-secondary p-4 rounded-lg text-left text-sm">
              <p><span className="font-bold">Lunes:</span> Mat, Cien, Hist</p>
              <p><span className="font-bold">Martes:</span> Arte, Dep, Mat</p>
              <p><span className="font-bold">Miércoles:</span> Hist, Cien</p>
              <p><span className="font-bold">Jueves:</span> Geo, Arte</p>
              <p><span className="font-bold">Viernes:</span> Mat, Dep</p>
            </div>
          </div>

          {/* Arrow */}
          <div className="text-primary transform rotate-90 md:rotate-0">
            <FaArrowRight className="w-12 h-12"/>
            <FaMagic className="w-8 h-8 -mt-4 -ml-2 text-accent"/>
          </div>

          {/* Step 2: App Result */}
          <div className="bg-card p-6 rounded-xl shadow-lg w-full max-w-xs">
            <div className="flex items-center justify-center mb-4">
                <img src="/file.svg" alt="App Icon" className="w-8 h-8"/>
                <h3 className="text-xl font-bold text-foreground ml-3">2. ¡Listo!</h3>
            </div>
            <div className="bg-secondary p-4 rounded-lg space-y-3">
                <div className="bg-card p-3 rounded-md flex items-center justify-between shadow-sm">
                    <p className="font-bold text-foreground">Matemáticas</p>
                    <div className="w-6 h-6 bg-primary rounded-full text-white flex items-center justify-center"><FaCheck/></div>
                </div>
                <div className="bg-card p-3 rounded-md flex items-center justify-between shadow-sm">
                    <p className="font-bold text-foreground">Deportes</p>
                    <div className="w-6 h-6 bg-primary rounded-full text-white flex items-center justify-center"><FaCheck/></div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
