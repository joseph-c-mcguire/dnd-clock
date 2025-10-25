# DnD Morality Clock

A multi-color clock interface with a secret morality tracking table for Dungeons & Dragons games.

## Features

- **Multi-Color Clock**: A visual clock that changes color based on the party's morality alignment
- **Secret DM Table**: A separate interface for tracking morality points
- **Multi-Screen Support**: Run the clock on one screen (visible to players) and the table on another (DM only)
- **Real-time Synchronization**: Changes on the table instantly update the clock color
- **TypeScript Implementation**: Fully typed and type-safe code

## Color Scale

The clock changes color based on the total morality score:

- **Gold** (50+): Very Good
- **Blue** (25-49): Good
- **Sky Blue** (10-24): Slightly Good
- **Light Blue** (1-9): Neutral Good
- **Gray** (0): True Neutral
- **Dark Orange** (-1 to -9): Neutral Evil
- **Orange Red** (-10 to -24): Slightly Evil
- **Red** (-25 to -49): Evil
- **Dark Red** (-50 or below): Very Evil

## Installation

1. Clone the repository:
```bash
git clone https://github.com/joseph-c-mcguire/dnd-clock.git
cd dnd-clock
```

2. Install dependencies:
```bash
npm install
```

3. Build the project:
```bash
npm run build
```

## Usage

1. Open `clock.html` in one browser window (this is what players see)
2. Open `table.html` in another browser window (this is the DM's control panel)
3. Adjust morality values in the table - the clock will update in real-time
4. Use positive numbers for good actions and negative numbers for evil actions

### Multi-Screen Setup

For the best experience:
1. Open `clock.html` on your main display (visible to players)
2. Open `table.html` on a secondary monitor or device (DM only)
3. Both windows will stay synchronized via localStorage

## Development

- **Build**: `npm run build`
- **Watch mode**: `npm run watch` (auto-recompile on changes)

## How It Works

The application uses localStorage to synchronize state between the two windows. When you update values in the morality table, it:
1. Calculates the total morality score
2. Saves it to localStorage
3. Triggers a storage event that the clock listens for
4. Updates the clock's color based on the new score

## Technical Stack

- TypeScript
- Vanilla JavaScript (no frameworks)
- HTML5 & CSS3
- localStorage API for cross-window communication