import { TEMPERATURE_LIMIT, type Device } from '../devices';

const WIDTH = 800;
const HEIGHT = 160;
const y = (t: number) => HEIGHT - ((t - 20) / 25) * HEIGHT; // escala de 20 a 45 °C

// em React fica mais simples desenhar com SVG do que com canvas
export default function TemperatureChart({ device }: { device: Device }) {
  const points = device.history.map((t, i) => `${i * (WIDTH / 29)},${y(t)}`).join(' ');

  return (
    <section className="cartao">
      <h2>Temperature: {device.name}</h2>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        width="100%"
        role="img"
        aria-label={`Temperature chart for ${device.name}. Current: ${device.temperature.toFixed(1)} degrees Celsius. Alert limit: ${TEMPERATURE_LIMIT} degrees.`}
      >
        <line x1="0" x2={WIDTH} y1={y(TEMPERATURE_LIMIT)} y2={y(TEMPERATURE_LIMIT)} stroke="#ef4444" strokeDasharray="6 6" />
        <polyline points={points} fill="none" stroke="#38bdf8" strokeWidth="3" />
      </svg>
      <p className="suave">
        Now: {device.temperature.toFixed(1)} °C · Battery: {device.battery.toFixed(0)}%
      </p>
    </section>
  );
}
