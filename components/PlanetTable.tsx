import React from 'react';
import type { Planet } from '../types';

interface PlanetTableProps {
  planets: Planet[];
}

const PlanetTable: React.FC<PlanetTableProps> = ({ planets }) => {
  const headers = [
    'Planet',
    'Mass (10^24kg)',
    'Diameter (km)',
    'Density (kg/m³)',
    'Gravity (m/s²)',
    'Length of Day (hours)',
    'Distance from Sun (10^6km)',
    'Mean Temperature (°C)',
    'Number of Moons',
  ];

  return (
    <div className="relative overflow-x-auto shadow-2xl rounded-xl border border-slate-700">
      <table className="w-full text-sm text-left rtl:text-right text-slate-300">
        <caption className="p-5 text-lg font-semibold text-left text-white bg-slate-800 rounded-t-xl">
          Solar System Planetary Data
          <p className="mt-1 text-sm font-normal text-slate-400">
            A comprehensive list of the planets in our solar system and their key characteristics.
          </p>
        </caption>
        <thead className="text-xs text-slate-200 uppercase bg-slate-700/50 sticky top-0">
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className="px-6 py-4 whitespace-nowrap">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {planets.map((planet) => (
            <tr key={planet.name} className="bg-slate-800 border-b border-slate-700 hover:bg-slate-700/50 transition-colors duration-200">
              <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap flex items-center gap-4">
                <img src={planet.image} alt={`Image of ${planet.name}`} className="w-12 h-12 rounded-full object-cover shadow-lg" />
                {planet.name}
              </th>
              <td className="px-6 py-4">{planet.mass.split(' ')[0]}</td>
              <td className="px-6 py-4">{planet.diameter.split(' ')[0]}</td>
              <td className="px-6 py-4">{planet.density.split(' ')[0]}</td>
              <td className="px-6 py-4">{planet.gravity.split(' ')[0]}</td>
              <td className="px-6 py-4">{planet.lengthOfDay.split(' ')[0]}</td>
              <td className="px-6 py-4">{planet.distanceFromSun.split(' ')[0]}</td>
              <td className="px-6 py-4">{planet.meanTemperature}</td>
              <td className="px-6 py-4">{planet.numberOfMoons}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PlanetTable;
