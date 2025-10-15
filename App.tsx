import React from 'react';
import PlanetTable from './components/PlanetTable';
import { PLANET_DATA } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
            Planets of Our Solar System
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
            An overview of the planets orbiting our sun, with key data points presented in a structured and beautiful format.
          </p>
        </header>
        <PlanetTable planets={PLANET_DATA} />
      </main>
       <footer className="text-center py-6 mt-8 text-slate-500 text-sm">
        <p>Data presented for educational purposes. All values are approximate.</p>
      </footer>
    </div>
  );
};

export default App;
