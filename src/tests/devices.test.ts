import { describe, expect, it } from 'vitest';
import { alertReason, simulate, type Device } from '../devices';

const device: Device = {
  name: 'Device 01', lat: 43.65, lng: -79.38,
  temperature: 30, battery: 80, history: [],
};

describe('alert rules', () => {
  it('has no alert when values are normal', () => {
    expect(alertReason(device)).toBe('');
  });

  it('alerts when the battery is below 20%', () => {
    expect(alertReason({ ...device, battery: 19 })).toBe('low battery');
  });

  it('alerts when the temperature is above 38 degrees', () => {
    expect(alertReason({ ...device, temperature: 39 })).toBe('high temperature');
  });

  it('shows both reasons together', () => {
    expect(alertReason({ ...device, temperature: 39, battery: 5 }))
      .toBe('high temperature and low battery');
  });
});

describe('simulation', () => {
  it('keeps only the last 30 readings', () => {
    const result = simulate({ ...device, history: Array(30).fill(30) });
    expect(result.history).toHaveLength(30);
  });
});
