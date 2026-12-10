export interface Device {
  name: string;
  lat: number;
  lng: number;
  temperature: number;
  battery: number;
  history: number[];
}

export type Filter = 'all' | 'normal' | 'alert';

export const CENTER: [number, number] = [43.6532, -79.3832]; // Toronto
export const TEMPERATURE_LIMIT = 38;
export const BATTERY_LIMIT = 20;

export function createDevices(): Device[] {
  return [1, 2, 3, 4, 5, 6].map((n) => ({
    name: `Device 0${n}`,
    lat: CENTER[0] + (Math.random() - 0.5) * 0.012,
    lng: CENTER[1] + (Math.random() - 0.5) * 0.012,
    temperature: 28 + Math.random() * 6,
    battery: n === 3 ? 18 : 60 + Math.random() * 40,
    history: [],
  }));
}

export function alertReason(d: Device): string {
  const reasons: string[] = [];
  if (d.temperature > TEMPERATURE_LIMIT) reasons.push('high temperature');
  if (d.battery < BATTERY_LIMIT) reasons.push('low battery');
  return reasons.join(' and ');
}

export function simulate(d: Device): Device {
  const temperature = Math.min(42, Math.max(24, d.temperature + (Math.random() - 0.5) * 3));
  return {
    ...d,
    lat: d.lat + (Math.random() - 0.5) * 0.0004,
    lng: d.lng + (Math.random() - 0.5) * 0.0004,
    temperature,
    battery: d.battery <= 5 ? 100 : d.battery - 0.2,
    history: [...d.history, temperature].slice(-30),
  };
}
