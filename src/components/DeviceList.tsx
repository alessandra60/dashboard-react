import { alertReason, type Device, type Filter } from '../devices';

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'normal', label: 'Normal' },
  { value: 'alert', label: 'Alerts' },
];

interface Props {
  devices: Device[];
  filter: Filter;
  selected: string;
  paused: boolean;
  onFilter: (filter: Filter) => void;
  onSelect: (name: string) => void;
  onTogglePause: () => void;
}

export default function DeviceList(props: Props) {
  const { devices, filter, selected, paused, onFilter, onSelect, onTogglePause } = props;
  const visible = devices.filter(
    (d) => filter === 'all' || (filter === 'alert') === Boolean(alertReason(d)),
  );

  return (
    <aside aria-label="Devices and filters">
      <h1>Field Monitoring</h1>
      <p className="suave">Simulated data</p>

      <div className="filtros" role="group" aria-label="Filter devices">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            className={filter === value ? 'ativo' : ''}
            aria-pressed={filter === value}
            onClick={() => onFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {visible.map((d) => {
        const reason = alertReason(d);
        return (
          <button
            key={d.name}
            className={`dispositivo ${selected === d.name ? 'selecionado' : ''}`}
            aria-pressed={selected === d.name}
            onClick={() => onSelect(d.name)}
          >
            <span>{d.name}</span>
            <span className={reason ? 'status-alerta' : 'status-ok'}>
              {reason ? `Alert: ${reason}` : 'Normal'}
            </span>
          </button>
        );
      })}

      <button id="pausar" onClick={onTogglePause}>
        {paused ? 'Resume updates' : 'Pause updates'}
      </button>
    </aside>
  );
}
