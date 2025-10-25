import { MoralityStateManager, getMoralityColor, getMoralityLabel } from './moralityState.js';

class Clock {
    private hourHand: HTMLElement;
    private minuteHand: HTMLElement;
    private secondHand: HTMLElement;
    private clockElement: HTMLElement;
    private moralityIndicator: HTMLElement;
    private stateManager: MoralityStateManager;

    constructor() {
        this.hourHand = document.getElementById('hourHand')!;
        this.minuteHand = document.getElementById('minuteHand')!;
        this.secondHand = document.getElementById('secondHand')!;
        this.clockElement = document.getElementById('clock')!;
        this.moralityIndicator = document.getElementById('moralityIndicator')!;
        this.stateManager = MoralityStateManager.getInstance();

        this.updateClock();
        setInterval(() => this.updateClock(), 1000);

        // Update morality display on load
        this.updateMorality();

        // Subscribe to morality changes
        this.stateManager.subscribe((state) => {
            this.updateMorality();
        });
    }

    private updateClock(): void {
        const now = new Date();
        const hours = now.getHours() % 12;
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        const hourDeg = (hours * 30) + (minutes * 0.5);
        const minuteDeg = minutes * 6;
        const secondDeg = seconds * 6;

        this.hourHand.style.transform = `rotate(${hourDeg}deg)`;
        this.minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
        this.secondHand.style.transform = `rotate(${secondDeg}deg)`;
    }

    private updateMorality(): void {
        const state = this.stateManager.getState();
        const color = getMoralityColor(state.total);
        const label = getMoralityLabel(state.total);

        this.clockElement.style.background = color;
        this.moralityIndicator.textContent = `${label} (${state.total})`;
    }
}

// Initialize clock when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new Clock());
} else {
    new Clock();
}
