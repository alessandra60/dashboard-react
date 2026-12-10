interface Props {
  total: number;
  alerts: number;
}

export default function Stats({ total, alerts }: Props) {
  return (
    <section className="cartoes">
      <div className="cartao">
        <span className="suave">Devices</span>
        <strong>{total}</strong>
      </div>
      <div className="cartao">
        <span className="suave">Normal</span>
        <strong className="status-ok">{total - alerts}</strong>
      </div>
      <div className="cartao">
        <span className="suave">Alerts</span>
        <strong className="status-alerta">{alerts}</strong>
      </div>
    </section>
  );
}
