# Smart Field Monitoring Dashboard (React + TypeScript)

## What it does

This dashboard monitors the location, battery level and temperature of devices, and warns you when there is a problem.

All data is simulated: the app is a demonstration and is not connected to real devices.

<img width="1892" height="1302" alt="image" src="https://github.com/user-attachments/assets/d030bb9e-aa18-48cc-adaa-2805fbd770fb" />


## Features
- Interactive map with device locations
- Simulated data updated every 2 seconds
- Alerts that explain the reason
- Temperature chart in SVG
- Pause button and filters
-  Automated tests (Vitest and Testing Library) that run before each deployment
-  <img width="1552" height="1166" alt="image" src="https://github.com/user-attachments/assets/4bcd339e-81d7-4825-8b3c-28d0e1b85a86" />

-  Works offline with a service worker (map tiles require a connection)

<img width="1601" height="1308" alt="image" src="https://github.com/user-attachments/assets/3cde90de-9a9c-4496-b7b2-38ee721c4b2c" />


## Built with
React, TypeScript, Vite, Leaflet and GitHub Actions

## Project history
This is a React rewrite of my [HTML, CSS and JavaScript version](https://github.com/alessandra60/dashboard-monitoramento).
## Keyboard shortcuts

| Key | Action |
|---|---|
| `Tab` | Move to the next button, link or map |
| `Shift` + `Tab` | Move to the previous one |
| `Enter` or `Space` | Activate a button (filter, device, pause) |
| Arrow keys | Move the map (when the map has focus) |
| `+` / `-` | Zoom the map (when the map has focus) |

## Testing with a screen reader

### Windows Narrator

| Key | Action |
|---|---|
| `Windows` + `Ctrl` + `Enter` | Turn Narrator on or off |
| `Caps Lock` + `Space` | Turn scan mode on or off |
| `↓` / `↑` (scan mode) | Read the next or previous item |
| `H` (scan mode) | Jump to the next heading |
| `B` (scan mode) | Jump to the next button |
| `Ctrl` | Stop reading |

### NVDA (free)

| Key | Action |
|---|---|
| `Ctrl` + `Alt` + `N` | Start NVDA (with the desktop shortcut installed) |
| `Insert` + `↓` | Read from the current position |
| `H` / `B` | Jump to the next heading or button |
| `Ctrl` | Stop reading |
| `Insert` + `Q` | Quit NVDA |

### What you should hear
- Filter and device buttons announce whether they are pressed
- Each device announces its status and the reason for an alert
- The temperature chart has a text description
- Alert messages are announced when they change


