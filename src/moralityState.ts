// Shared state management for morality tracking
export interface MoralityState {
    total: number;
    entries: { [key: string]: number };
    lastUpdate: number;
}

const STORAGE_KEY = 'dnd-morality-state';

export class MoralityStateManager {
    private static instance: MoralityStateManager;

    private constructor() {}

    static getInstance(): MoralityStateManager {
        if (!MoralityStateManager.instance) {
            MoralityStateManager.instance = new MoralityStateManager();
        }
        return MoralityStateManager.instance;
    }

    getState(): MoralityState {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (e) {
            console.error('Failed to load morality state:', e);
        }
        return { total: 0, entries: {}, lastUpdate: Date.now() };
    }

    setState(state: MoralityState): void {
        try {
            state.lastUpdate = Date.now();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            // Trigger storage event for cross-window communication
            window.dispatchEvent(new StorageEvent('storage', {
                key: STORAGE_KEY,
                newValue: JSON.stringify(state),
                storageArea: localStorage
            }));
        } catch (e) {
            console.error('Failed to save morality state:', e);
        }
    }

    subscribe(callback: (state: MoralityState) => void): () => void {
        const handler = (e: StorageEvent) => {
            if (e.key === STORAGE_KEY && e.newValue) {
                try {
                    callback(JSON.parse(e.newValue));
                } catch (err) {
                    console.error('Failed to parse morality state:', err);
                }
            }
        };

        window.addEventListener('storage', handler);
        return () => window.removeEventListener('storage', handler);
    }
}

export function getMoralityColor(total: number): string {
    // Very Evil: -50 or below - Dark Red
    if (total <= -50) return '#8B0000';
    // Evil: -25 to -49 - Red
    if (total <= -25) return '#DC143C';
    // Slightly Evil: -10 to -24 - Orange Red
    if (total <= -10) return '#FF4500';
    // Neutral Evil: -9 to -1 - Dark Orange
    if (total < 0) return '#FF8C00';
    // True Neutral: 0 - Gray
    if (total === 0) return '#808080';
    // Neutral Good: 1 to 9 - Light Blue
    if (total < 10) return '#87CEEB';
    // Slightly Good: 10 to 24 - Sky Blue
    if (total < 25) return '#4169E1';
    // Good: 25 to 49 - Blue
    if (total < 50) return '#0000CD';
    // Very Good: 50+ - Gold
    return '#FFD700';
}

export function getMoralityLabel(total: number): string {
    if (total <= -50) return 'Very Evil';
    if (total <= -25) return 'Evil';
    if (total <= -10) return 'Slightly Evil';
    if (total < 0) return 'Neutral Evil';
    if (total === 0) return 'True Neutral';
    if (total < 10) return 'Neutral Good';
    if (total < 25) return 'Slightly Good';
    if (total < 50) return 'Good';
    return 'Very Good';
}
