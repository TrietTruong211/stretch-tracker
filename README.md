# Stretch Tracker

A simple web application to monitor sitting time and提醒 users to take breaks.

## Features

- **sit-timer**: Monitors active time since last stretch, displays elapsed hours:minutes on screen
- Visual countdown timer with alarm functionality
- Responsive design for desktop and mobile devices

## Installation

1. Clone this repository
2. Open `index.html` in a web browser
3. No build tools required - pure HTML, CSS, and JavaScript

## Usage

1. Click the "Start Timer" button to begin tracking sitting time
2. The timer displays elapsed time in hours and minutes format
3. When the timer reaches the preset interval (default 30 minutes), it will:
   - Play an alarm sound
   - Display a stretch reminder
4. Click "Reset" to reset the timer to 00:00

## Configuration

You can customize the stretch reminder interval by modifying the `STRETCH_INTERVAL_MINUTES` constant in `script.js`.

## License

MIT License