import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { alertReason, CENTER, type Device } from '../devices';

interface Props {
  devices: Device[];
  selected: string;
  onSelect: (name: string) => void;
}

export default function DeviceMap({ devices, selected, onSelect }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markers = useRef(new Map<string, L.CircleMarker>());

  // cria o mapa uma única vez
  useEffect(() => {
    map.current = L.map(container.current!).setView(CENTER, 15);
    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      { attribution: 'Tiles &copy; Esri' },
    ).addTo(map.current);

    return () => {
      map.current?.remove();
      markers.current.clear();
    };
  }, []);

  // atualiza os marcadores quando os dados mudam
  useEffect(() => {
    devices.forEach((d) => {
      let marker = markers.current.get(d.name);
      if (!marker) {
        marker = L.circleMarker([d.lat, d.lng], { radius: 10, fillOpacity: 0.9 })
          .bindTooltip(d.name)
          .on('click', () => onSelect(d.name))
          .addTo(map.current!);
        markers.current.set(d.name, marker);
      }
      marker.setLatLng([d.lat, d.lng]);
      marker.setStyle({ color: alertReason(d) ? '#ef4444' : '#16a34a' });
    });
  }, [devices, onSelect]);

  // centraliza no dispositivo escolhido
  useEffect(() => {
    const marker = markers.current.get(selected);
    if (marker) map.current?.panTo(marker.getLatLng());
  }, [selected]);

  return (
    <div
      id="mapa"
      ref={container}
      role="region"
      aria-label="Device map. The device list shows the status of each one."
    />
  );
}
