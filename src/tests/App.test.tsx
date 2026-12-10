// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

// o mapa precisa de um navegador de verdade, por isso é substituído nos testes
vi.mock('../components/DeviceMap', () => ({ default: () => null }));

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(Math, 'random').mockReturnValue(0.5); // dados sempre iguais
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('dashboard', () => {
  it('shows only devices in alert when filtering by Alerts', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Alerts' }));

    expect(screen.queryByRole('button', { name: /Device 03/ })).not.toBeNull();
    expect(screen.queryByRole('button', { name: /Device 01/ })).toBeNull();
  });

  it('stops updating when paused', () => {
    vi.useFakeTimers();
    render(<App />);
    const reading = () => screen.getByText(/Battery:/).textContent;

    const initial = reading();
    act(() => { vi.advanceTimersByTime(10000); });
    expect(reading()).not.toBe(initial);

    fireEvent.click(screen.getByRole('button', { name: 'Pause updates' }));
    const paused = reading();
    act(() => { vi.advanceTimersByTime(10000); });
    expect(reading()).toBe(paused);
  });

  it('has no accessibility violations detected by axe', async () => {
    const { container } = render(<App />);
    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } }, // jsdom não calcula cores
    });
    expect(results.violations).toEqual([]);
  });
});
