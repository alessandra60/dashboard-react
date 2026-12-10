import { useState } from 'react';
import DeviceList from './components/DeviceList';
import DeviceMap from './components/DeviceMap';
import Stats from './components/Stats';
import TemperatureChart from './components/TemperatureChart';
import { alertReason, type Filter } from './devices';
import { useDevices } from './useDevices';
import { useOnline } from './useOnline';

export default function App() {
  const { devices, paused, togglePause } = useDevices();
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState('Device 01');
  const online = useOnline();

  const alerts = devices.filter((d) => alertReason(d));
  const current = devices.find((d) => d.name === selected) ?? devices[0];

  return (
    <div className="app">
      <DeviceList
        devices={devices}
        filter={filter}
        selected={selected}
        paused={paused}
        onFilter={setFilter}
        onSelect={setSelected}
        onTogglePause={togglePause}
      />
      <main>
        {!online && (
          <div id="aviso-offline" role="status">
            You are offline. Saved data is still available, but the background map may not load.
          </div>
        )}
        {alerts.length > 0 && (
          <div id="aviso-alerta" role="alert">
            {`⚠ Warning: ${alerts.map((d) => `${d.name} (${alertReason(d)})`).join(', ')}`}
          </div>
        )}
        <Stats total={devices.length} alerts={alerts.length} />
        <DeviceMap devices={devices} selected={selected} onSelect={setSelected} />
        <TemperatureChart device={current} />
      </main>
    </div>
  );
}
