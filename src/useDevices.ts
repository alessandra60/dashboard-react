import { useEffect, useState } from 'react';
import { createDevices, simulate, type Device } from './devices';

const STORAGE_KEY = 'field-dashboard-react';

function load(): Device[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved) as Device[];
  } catch (error) {
    console.warn('Could not read saved data', error);
  }
  return createDevices();
}

// Hook próprio: guarda os dados e cuida da atualização automática
export function useDevices() {
  const [devices, setDevices] = useState<Device[]>(load);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setDevices((list) => list.map(simulate)), 2000);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(devices));
    } catch (error) {
      console.warn('Could not save data', error);
    }
  }, [devices]);

  return { devices, paused, togglePause: () => setPaused((p) => !p) };
}
