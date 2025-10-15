export interface Planet {
  name: string;
  mass: string; // e.g., "5.97 x 10^24 kg"
  diameter: string; // e.g., "12,756 km"
  density: string; // e.g., "5514 kg/m³"
  gravity: string; // e.g., "9.8 m/s²"
  lengthOfDay: string; // e.g., "24.0 hours"
  distanceFromSun: string; // e.g., "149.6 x 10^6 km"
  meanTemperature: string; // e.g., "15°C"
  numberOfMoons: number;
  image: string; // URL to a placeholder image
}
